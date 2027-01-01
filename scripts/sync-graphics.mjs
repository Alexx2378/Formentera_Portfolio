/**
 * Recursively scans `public/images/graphic-design/` and generates the strictly
 * folder-based Graphic Design manifest at `src/data/works/graphics.ts`.
 *
 * Run via: `npm run sync:graphics`
 *
 * Rules:
 * - Physical folder hierarchy defines the collection tree. No hardcoded folder
 *   lists and no filename-based grouping.
 * - Empty folders and unsupported files are excluded automatically.
 * - Cover selection priority (deterministic):
 *     1. Distinct "MP" token in filename (case-insensitive)
 *     2. "Main Poster" phrase in filename (case-insensitive)
 *     3. First image in natural alphabetical filename order
 *     4. If a folder has no direct images, the cover of its first non-empty child collection
 * - Original folder names and filenames are never modified on disk; URLs are
 *   segment-encoded so spaces, apostrophes, ampersands, and parentheses resolve cleanly.
 */

import fs from 'node:fs'
import path from 'node:path'

const GRAPHICS_ROOT = path.resolve('public/images/graphic-design')
const OUTPUT_FILE = path.resolve('src/data/works/graphics.ts')
const SUPPORTED_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif'])

/** Natural alphabetical sort by trimmed filename stem so base files sort before numbered variants. */
function compareNaturalNames(aName, bName) {
  const aStem = path.basename(aName, path.extname(aName)).replace(/\s+/g, ' ').trim()
  const bStem = path.basename(bName, path.extname(bName)).replace(/\s+/g, ' ').trim()
  return aStem.localeCompare(bStem, undefined, { numeric: true, sensitivity: 'base' })
}

/** Priority 1: Distinct "MP" label (not part of words like "campus" or "template"). */
function hasDistinctMpLabel(filename) {
  const stem = path.basename(filename, path.extname(filename))
  return /(?:^|[\s._-])mp(?:$|[\s._-])/i.test(stem)
}

/** Priority 2: "Main Poster" phrase (case-insensitive). */
function hasMainPosterPhrase(filename) {
  const stem = path.basename(filename, path.extname(filename))
  return /(?:^|[\s._-])main[\s._-]+poster(?:$|[\s._-])/i.test(stem)
}

/** Reads pixel dimensions from PNG, GIF, JPEG, or WebP headers without external deps. */
function readImageDimensions(filePath) {
  const buf = fs.readFileSync(filePath)

  if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
  }

  if (buf.length >= 10 && buf.subarray(0, 3).toString('ascii') === 'GIF') {
    return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) }
  }

  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2
    while (offset < buf.length - 8) {
      if (buf[offset] !== 0xff) break
      const marker = buf[offset + 1]
      const length = buf.readUInt16BE(offset + 2)
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) }
      }
      offset += 2 + length
    }
  }

  if (
    buf.length >= 30 &&
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    const chunk = buf.subarray(12, 16).toString('ascii')
    if (chunk === 'VP8X') {
      return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) }
    }
    if (chunk === 'VP8 ' && buf.length >= 30) {
      return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff }
    }
    if (chunk === 'VP8L' && buf.length >= 25) {
      const bits = buf.readUInt32LE(21)
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 }
    }
  }

  return { width: 1080, height: 1080 }
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b)
}

function formatAspectRatio(width, height) {
  const divisor = gcd(width, height)
  return `${width / divisor} / ${height / divisor}`
}

function slugify(input) {
  return input
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const KNOWN_ACRONYMS = new Set(['ccs', 'dp', 'mp', 'ui', 'ux', 'fe', 'ip', 'oct', 'ai'])

/**
 * Optional display-title overrides keyed by exact physical folder name.
 * Physical folder names and filenames on disk remain untouched.
 */
const FOLDER_TITLE_OVERRIDES = {
  'PHILNITSIP & FE 2026 OCT 25': 'FE Philnits and IP Passer - UC Main',
}

/**
 * Optional custom cover filename overrides keyed by exact physical folder name.
 * Takes priority over automatic MP, Main Poster, and alphabetical cover selection.
 */
const FOLDER_COVER_OVERRIDES = {
  'witty org pubmats': 'school opening.png',
}

/**
 * Improves capitalization and replaces underscores with spaces for display
 * while preserving the original meaning and intentional casing.
 */
function formatFolderTitle(folderName) {
  if (FOLDER_TITLE_OVERRIDES[folderName]) {
    return FOLDER_TITLE_OVERRIDES[folderName]
  }

  const normalized = folderName.replace(/_/g, ' ').replace(/\s+/g, ' ').trim()

  return normalized
    .split(' ')
    .map((word) => {
      if (word === '&' || /^\d+$/.test(word)) return word
      // Preserve intentional mixed-case or all-uppercase identifiers (e.g. NexCipher, PHILNITSIP).
      if (/[A-Z]/.test(word) && (word === word.toUpperCase() || /[a-z][A-Z]/.test(word))) {
        return word
      }
      const lower = word.toLowerCase()
      if (KNOWN_ACRONYMS.has(lower)) return lower.toUpperCase()
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    })
    .join(' ')
}

function formatArtworkTitle(filename) {
  const stem = path.basename(filename, path.extname(filename))
  const normalized = stem.replace(/_/g, ' ').replace(/\s+/g, ' ').trim()

  return normalized
    .split(' ')
    .map((word) => {
      if (word === '&' || word === '-' || /^\d+$/.test(word) || /^\(\d+\)$/.test(word)) {
        return word
      }
      if (/[A-Z]/.test(word) && /[a-z]/.test(word)) {
        return word
      }
      const lower = word.toLowerCase()
      if (KNOWN_ACRONYMS.has(lower)) return lower.toUpperCase()
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    })
    .join(' ')
}

/**
 * Encodes a relative POSIX path for static URL resolution.
 * Uses `encodeURI` (preserving `&`, `'`, `(`, `)`) rather than `encodeURIComponent`
 * because Vite's static server decodes via `decodeURI`, where `%26` would fail to
 * match folders containing `&`. Still escapes `#` and `?` so they never split the URL.
 */
function encodePublicPath(relativePosix) {
  return (
    '/images/graphic-design/' +
    relativePosix
      .split('/')
      .map((segment) => encodeURI(segment).replace(/#/g, '%23').replace(/\?/g, '%3F'))
      .join('/')
  )
}

function createArtwork(filePath, collectionTitle, isMainPoster) {
  const relPosix = path.relative(GRAPHICS_ROOT, filePath).split(path.sep).join('/')
  const filename = path.basename(filePath)
  const { width, height } = readImageDimensions(filePath)
  const title = formatArtworkTitle(filename)

  return {
    kind: 'artwork',
    slug: `graphic-${slugify(relPosix.replace(path.extname(relPosix), ''))}`,
    title,
    filename,
    categories: ['graphic-design'],
    medium: collectionTitle,
    collection: collectionTitle,
    ...(isMainPoster ? { isMainPoster: true } : {}),
    aspectRatio: formatAspectRatio(width, height),
    image: {
      src: encodePublicPath(relPosix),
      alt: `${title} - ${collectionTitle}`,
      width,
      height,
    },
  }
}

/**
 * Recursively builds a GraphicCollection node for a physical folder.
 * Returns null if the folder contains no supported images and no non-empty subfolders.
 */
function buildFolderCollection(folderPath, parentSegments, allArtworks) {
  const entries = fs.readdirSync(folderPath, { withFileTypes: true })
  const folderName = path.basename(folderPath)
  const title = formatFolderTitle(folderName)
  const segment = slugify(folderName)
  const pathSegments = [...parentSegments, segment]
  const slugPath = pathSegments.join('/')

  const directFiles = entries
    .filter((entry) => entry.isFile() && SUPPORTED_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => path.join(folderPath, entry.name))
    .sort((a, b) => compareNaturalNames(path.basename(a), path.basename(b)))

  const childFolders = entries
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => compareNaturalNames(a.name, b.name))

  const subcollections = []
  for (const child of childFolders) {
    const childCollection = buildFolderCollection(
      path.join(folderPath, child.name),
      pathSegments,
      allArtworks,
    )
    if (childCollection) {
      subcollections.push(childCollection)
    }
  }

  // Exclude empty folders.
  if (directFiles.length === 0 && subcollections.length === 0) {
    return null
  }

  // Deterministic cover selection priority:
  // 0. Explicit custom cover override (FOLDER_COVER_OVERRIDES)
  // 1. Distinct "MP" token
  // 2. "Main Poster" phrase
  // 3. First image in natural alphabetical order
  // 4. First non-empty child collection's cover (when folder has no direct images)
  let cover = null
  let coverRule = 'first-alphabetical'
  let items = []

  if (directFiles.length > 0) {
    const overrideFilename = FOLDER_COVER_OVERRIDES[folderName]
    const overrideMatch = overrideFilename
      ? directFiles.find((f) => path.basename(f).toLowerCase() === overrideFilename.toLowerCase())
      : undefined
    const mpCandidates = directFiles.filter((f) => hasDistinctMpLabel(path.basename(f)))
    const mainPosterCandidates = directFiles.filter((f) => hasMainPosterPhrase(path.basename(f)))

    let coverPath = directFiles[0]
    if (overrideMatch) {
      coverPath = overrideMatch
      coverRule = 'custom-override'
    } else if (mpCandidates.length > 0) {
      coverPath = mpCandidates[0]
      coverRule = 'mp'
      if (mpCandidates.length > 1) {
        console.warn(
          `[sync:graphics] Multiple MP candidates in "${folderName}": ${mpCandidates
            .map((p) => path.basename(p))
            .join(', ')}. Using "${path.basename(coverPath)}".`,
        )
      }
    } else if (mainPosterCandidates.length > 0) {
      coverPath = mainPosterCandidates[0]
      coverRule = 'main-poster'
      if (mainPosterCandidates.length > 1) {
        console.warn(
          `[sync:graphics] Multiple Main Poster candidates in "${folderName}": ${mainPosterCandidates
            .map((p) => path.basename(p))
            .join(', ')}. Using "${path.basename(coverPath)}".`,
        )
      }
    }

    const orderedFiles = [coverPath, ...directFiles.filter((f) => f !== coverPath)]
    items = orderedFiles.map((filePath, index) => {
      const isMainPoster = index === 0 && (coverRule === 'mp' || coverRule === 'main-poster')
      return createArtwork(filePath, title, isMainPoster)
    })

    cover = items[0]
    allArtworks.push(...items)
  } else {
    cover = subcollections[0].cover
    coverRule = 'child-collection'
  }

  const totalArtworks =
    items.length + subcollections.reduce((sum, child) => sum + child.totalArtworks, 0)

  return {
    kind: 'graphic-collection',
    slug: segment,
    slugPath,
    pathSegments,
    folderName,
    title,
    coverRule,
    hasMainPoster: coverRule === 'mp' || coverRule === 'main-poster',
    cover,
    items,
    subcollections,
    totalArtworks,
  }
}

function printSummary(collections, indent = '') {
  for (const col of collections) {
    const childInfo =
      col.subcollections.length > 0
        ? `, ${col.subcollections.length} subcollection${col.subcollections.length === 1 ? '' : 's'}`
        : ''
    console.log(
      `${indent}• "${col.title}" [/${col.slugPath}] — ${col.totalArtworks} artwork${col.totalArtworks === 1 ? '' : 's'}${childInfo} | cover: ${col.cover.filename} (${col.coverRule})`,
    )
    if (col.subcollections.length > 0) {
      printSummary(col.subcollections, `${indent}  `)
    }
  }
}

function buildManifest() {
  if (!fs.existsSync(GRAPHICS_ROOT)) {
    throw new Error(`Graphic design root folder not found: ${GRAPHICS_ROOT}`)
  }

  const allArtworks = []
  const topFolders = fs
    .readdirSync(GRAPHICS_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => compareNaturalNames(a.name, b.name))

  const collections = []
  for (const folder of topFolders) {
    const col = buildFolderCollection(path.join(GRAPHICS_ROOT, folder.name), [], allArtworks)
    if (col) {
      collections.push(col)
    }
  }

  const content = `/**
 * Auto-generated folder-based Graphic Design manifest from \`public/images/graphic-design/\`.
 * Re-run \`npm run sync:graphics\` after adding new folders or artwork.
 */

import type { ArtworkWork, GraphicCollection } from '../../types/work'

/** Top-level non-empty graphic design collections (recursive tree mirroring disk folders). */
export const graphicCollections: readonly GraphicCollection[] = ${JSON.stringify(collections, null, 2)}

/** Flat list of all individual graphic design artworks across all folders. */
export const graphicDesignWorks: readonly ArtworkWork[] = ${JSON.stringify(allArtworks, null, 2)}

/**
 * Resolves a nested collection path (e.g. 'events/nexcipher') and returns the
 * ordered breadcrumb trail from top-level folder down to the target collection.
 */
export function getGraphicCollectionTrail(
  slugPath: string | undefined,
): readonly GraphicCollection[] {
  if (!slugPath) return []
  const segments = slugPath.split('/').filter(Boolean)
  if (segments.length === 0) return []

  const trail: GraphicCollection[] = []
  let currentLevel: readonly GraphicCollection[] = graphicCollections

  for (const segment of segments) {
    const match = currentLevel.find((collection) => collection.slug === segment)
    if (!match) return []
    trail.push(match)
    currentLevel = match.subcollections
  }

  return trail
}

export function getGraphicCollectionByPath(
  slugPath: string | undefined,
): GraphicCollection | undefined {
  const trail = getGraphicCollectionTrail(slugPath)
  return trail[trail.length - 1]
}
`

  fs.writeFileSync(OUTPUT_FILE, content, 'utf8')
  console.log(
    `Synced ${allArtworks.length} artworks across ${collections.length} top-level collections to ${path.relative(process.cwd(), OUTPUT_FILE)}`,
  )
  printSummary(collections)
}

buildManifest()
