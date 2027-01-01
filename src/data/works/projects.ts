import type { Work } from '../../types/work'
import { graphicDesignWorks } from './graphics'

/**
 * All portfolio works, in display order.
 *
 * Images: place files in /public/images/works/<slug>/ and reference them with
 * a `WorkImage` (src, alt, width, height). Until an image is set, a clearly
 * labelled placeholder is shown in its place.
 *
 * Content rules: only verified information is used. Fields that are not yet
 * provided (problem statement, role, process, screenshots) are left
 * undefined and render as "pending" notices on the detail page.
 */
export const works: readonly Work[] = [
  // ---------------------------------------------------------------------------
  // Frontend Development
  // Source: README of github.com/Alexx2378/final_sysArch
  // ---------------------------------------------------------------------------
  {
    kind: 'case-study',
    slug: 'ccs-sit-in-monitoring-system',
    title: 'CCS Sit-in Monitoring System',
    categories: ['frontend'],
    year: 2026,
    context: 'College of Computer Studies, University of Cebu',
    summary:
      'A sit-in monitoring system with student and admin dashboards, reservation handling, announcements, and real-time session tracking.',
    overview:
      'A web-based system for monitoring student sit-in sessions at the College of Computer Studies. Students register, request reservations, and track their remaining sessions, while administrators manage active sit-ins, reservations, and announcements from a dedicated dashboard.',
    highlights: [
      'Login with CCS branding, live clock, active session counters, remember-me, and form validation',
      'Registration with a progress bar, required student fields, and password visibility toggle',
      'Admin dashboard with a real-time active sit-in table, search, and session management',
      'Student dashboard with session history, active sessions, reservation requests, and remaining-session tracking',
      'Admin-managed announcements displayed on the student dashboard',
      'Reservation inbox with approve and reject actions that start sit-in sessions',
      'Toast notifications, animated counters, and a fully responsive layout',
    ],
    tools: ['React 18', 'JavaScript', 'CSS', 'PHP 8', 'MySQL', 'PDO'],
    links: [
      {
        label: 'GitHub repository',
        href: 'https://github.com/Alexx2378/final_sysArch',
        type: 'repository',
      },
      {
        label: 'Earlier PHP version',
        href: 'https://github.com/Alexx2378/CSS_Sit_in_Monitoring_System',
        type: 'repository',
      },
    ],
  },

  // LuminaGrid — Collaborative Capstone Project
  {
    kind: 'case-study',
    slug: 'luminagrid',
    title: 'LuminaGrid',
    fullTitle:
      'LuminaGrid: An IoT-Based Smart Streetlight Monitoring and Fault Detection System via GSM Network for Local Government Units in Cebu City.',
    categories: ['frontend', 'ui-ux'],
    domainLabels: ['IoT'],
    context: 'Collaborative Capstone Project',
    summary:
      'An IoT-based smart streetlight monitoring and fault detection system designed to help local government units monitor streetlight conditions, electrical performance, fault alerts, and maintenance operations through a centralized web dashboard.',
    overview:
      'LuminaGrid is a collaborative capstone project developed for local government units in Cebu City. The system connects ESP32-based streetlight nodes over a GSM network to a centralized web dashboard, helping operators monitor streetlight conditions, electrical performance, fault alerts, and maintenance operations.',
    role: 'Frontend Developer & UI/UX Designer (Collaborative Capstone Project)',
    contributions: [
      'Frontend development of the centralized web monitoring dashboard',
      'Dashboard interface design and structured visual hierarchy',
      'UI/UX improvements for clear fault alerts, map visibility, and navigation flows',
      'Visual consistency across streetlight monitoring, energy analytics, and maintenance views',
      'User interaction refinement and responsive layout behavior',
    ],
    cover: {
      src: '/images/projects/luminagrid/luminagrid_cover.png',
      alt: 'LuminaGrid centralized smart streetlight monitoring and fault detection web dashboard',
      width: 1919,
      height: 972,
      caption: 'LuminaGrid centralized web dashboard interface',
    },
    highlights: [
      'Centralized web dashboard for real-time streetlight monitoring and operational overview',
      'Interactive Leaflet.js map displaying streetlight locations and live status indicators',
      'Automated fault detection and real-time alert tracking via ESP32 and GSM Network',
      'Electrical performance monitoring and energy analytics views',
      'Maintenance management workflows supporting local government unit operations',
      'Role-based interfaces backed by Firebase Authentication and Firebase Realtime Database',
    ],
    tools: [
      'HTML',
      'CSS',
      'JavaScript',
      'Firebase Realtime Database',
      'Firebase Authentication',
      'Leaflet.js',
      'ESP32',
      'GSM Network',
    ],
    links: [],
    gallery: [
      {
        src: '/images/projects/luminagrid/luminagrid_cover.png',
        alt: 'LuminaGrid web dashboard overview showing streetlight status, analytics, and monitoring tools',
        width: 1919,
        height: 972,
        caption: 'Main monitoring dashboard interface',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // UI/UX Design — PLACEHOLDERS (replace with actual case studies)
  // ---------------------------------------------------------------------------
  {
    kind: 'case-study',
    slug: 'ui-ux-case-study-placeholder-1',
    title: 'UI/UX Case Study',
    categories: ['ui-ux'],
    isPlaceholder: true,
    summary:
      'Placeholder for a Figma case study. Add the project brief, design process, and final screens.',
    stages: ['Research', 'Wireframes', 'Prototype', 'Final UI'],
    tools: ['Figma'],
    links: [],
  },
  {
    kind: 'case-study',
    slug: 'ui-ux-case-study-placeholder-2',
    title: 'Interface Redesign',
    categories: ['ui-ux'],
    isPlaceholder: true,
    summary:
      'Placeholder for a website or mobile interface redesign. Add before-and-after screens and the reasoning behind each decision.',
    stages: ['Audit', 'Wireframes', 'Prototype'],
    tools: ['Figma'],
    links: [],
  },

  // ---------------------------------------------------------------------------
  // Graphic Design — Auto-inventoried from `public/images/graphic-design/`
  // ---------------------------------------------------------------------------
  ...graphicDesignWorks,
]
