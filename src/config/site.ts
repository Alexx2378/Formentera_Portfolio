/**
 * Centralized site content shared by the layout components.
 * Update values here instead of hardcoding them in multiple places.
 */

export interface NavigationItem {
  label: string
  path: string
}

export interface SiteConfig {
  name: string
  fullName: string
  brandMark: string
  role: string
  summary: string
  github: {
    username: string
    url: string
  }
  contact: {
    email: string
    phone: string
    phoneHref: string
    linkedin: {
      name: string
      /** Set to your actual LinkedIn profile URL when available. */
      url: string | null
    }
  }
  profileImage: {
    src: string
    originalSrc: string
    alt: string
    width: number
    height: number
  }
  /**
   * Public path to the résumé PDF (e.g. '/documents/alexandra-formentera-resume.pdf').
   * Leave as null until the document exists in /public; the download
   * button only renders when a path is provided.
   */
  resumeUrl: string | null
}

export const navigationItems: readonly NavigationItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Works', path: '/works' },
  { label: 'Certifications', path: '/certifications' },
  { label: 'Contact Me', path: '/contact' },
]

export const siteConfig: SiteConfig = {
  name: 'Alexandra Formentera',
  fullName: 'Alexandra S. Formentera',
  brandMark: 'af.',
  role: 'Aspiring Frontend Developer, UI/UX Designer & Graphic Designer',
  summary:
    'Fourth-year BS Information Technology student designing and building clear, accessible web interfaces and visual communication materials.',
  github: {
    username: 'Alexx2378',
    url: 'https://github.com/Alexx2378',
  },
  contact: {
    email: 'alexandraformentera.edu0131@gmail.com',
    phone: '+63 956 740 8022',
    phoneHref: 'tel:+639567408022',
    linkedin: {
      name: 'Alexandra S. Formentera',
      url: null,
    },
  },
  profileImage: {
    src: '/images/profile/profile-cutout.png',
    originalSrc: '/images/profile/profile.png',
    alt: 'Portrait photograph of Alexandra Formentera',
    width: 1080,
    height: 1080,
  },
  resumeUrl: null,
}
