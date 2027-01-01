import type { WorkCategory } from '../../types/work'

/** Order here controls tab order and section order on the Works page. */
export const workCategories: readonly WorkCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    description:
      'Websites, web applications, dashboards, and systems built from interface to integration.',
    presentation: 'showcase',
  },
  {
    id: 'ui-ux',
    label: 'UI/UX Design',
    description:
      'Interface designs, wireframes, prototypes, and redesigns, documented from research to final screens.',
    presentation: 'case-study',
  },
  {
    id: 'graphic-design',
    label: 'Graphic Design',
    description:
      'Publication materials, event posters, social media graphics, and promotional designs.',
    presentation: 'gallery',
  },
]
