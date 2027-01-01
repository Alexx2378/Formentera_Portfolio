/**
 * Centralized data for verified certifications and examination qualifications.
 *
 * Future PhilNITS official certificate integration:
 *   1. Place the official cover image and PDF inside `public/images/certificates/philnits/`.
 *   2. Add `certificateImage` and `pdf` to the `philnits-it-passport` entry below.
 *   The card will automatically display the real cover with lightbox preview and
 *   a functional PDF download button.
 */

export interface AchievementItem {
  id: string
  featured?: boolean
  title: string
  issuer: string
  institution?: string
  credentialType?: string
  status?: string
  date?: string
  description?: string
  examineeName?: string
  examineeNumber?: string
  verificationUrl?: string
  verificationLabel?: string
  verificationNote?: string
  /** Clean typographic visual shown while an official certificate image is pending. */
  qualificationVisual?: {
    code: string
    issuerShort: string
    subtitle: string
  }
  certificateImage?: {
    src: string
    alt: string
    width: number
    height: number
  }
  pdf?: {
    src: string
    downloadFilename: string
  }
}

export const certifications: readonly AchievementItem[] = [
  {
    id: 'philnits-it-passport',
    featured: true,
    title: 'Information Technology Passport (IP)',
    issuer: 'Philippine National IT Standards Foundation (PhilNITS)',
    credentialType: 'Technical Examination Qualification',
    status: 'Passed',
    date: 'October 25, 2026',
    examineeName: 'Alexandra Santillan Formentera',
    examineeNumber: 'IP4700234',
    description:
      'Successfully passed the PhilNITS Information Technology Passport examination, demonstrating foundational knowledge in information technology, business strategy, and IT management.',
    verificationUrl: 'https://philnits.org/passers-ip/',
    verificationLabel: 'View Official Passers List',
    verificationNote:
      "Verification note: My surname appears as 'Fornentera' instead of 'Formentera' in the official passers list. Please refer to the examinee number to locate my record.",
    qualificationVisual: {
      code: 'IP',
      issuerShort: 'PhilNITS',
      subtitle: 'IT Passport Examination',
    },
    // Ready for official certificate assets in `public/images/certificates/philnits/`:
    // certificateImage: { src: '/images/certificates/philnits/...', alt: '...', width: 1200, height: 800 },
    // pdf: { src: '/images/certificates/philnits/...pdf', downloadFilename: 'Alexandra-Formentera-PhilNITS-IT-Passport.pdf' },
  },
  {
    id: 'cisco-ccna-switching-routing-wireless',
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    institution: 'University of Cebu',
    credentialType: 'Course Certificate of Completion',
    date: '07 Jan 2026',
    certificateImage: {
      src: '/images/certificates/cover_ciscorouting.png',
      alt: 'CCNA: Switching, Routing, and Wireless Essentials certificate awarded to Alexandra Formentera by Cisco Networking Academy',
      width: 1240,
      height: 814,
    },
    pdf: {
      src: '/images/certificates/CCNA-_Switching-_Routing-_and_Wireless_Essentials_certificate_alexandraformentera-edu0131-gmail-com_add106e8-a21c-4ce2-a241-095a2e4aac23.pdf',
      downloadFilename: 'Alexandra-Formentera-CCNA-Switching-Routing-and-Wireless-Essentials.pdf',
    },
  },
  {
    id: 'cisco-ccna-intro-to-networks',
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    institution: 'University of Cebu',
    credentialType: 'Course Certificate of Completion',
    date: '23 May 2025',
    certificateImage: {
      src: '/images/certificates/cover_ciscointro.png',
      alt: 'CCNA: Introduction to Networks certificate awarded to Alexandra Formentera by Cisco Networking Academy',
      width: 1206,
      height: 800,
    },
    pdf: {
      src: '/images/certificates/_certificate_alexandraformentera-edu0131-gmail-com_b91bc9eb-d23b-4dda-8082-dbdb82a7cb93.pdf',
      downloadFilename: 'Alexandra-Formentera-CCNA-Introduction-to-Networks.pdf',
    },
  },
]
