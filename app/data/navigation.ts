import { divisions } from '~/data/divisions'

/** The pages in the header, in this order. Their names are in i18n/locales. */
export const mainPages = ['divisions', 'shows', 'about'] as const

/** The rest of the pages. */
export const morePages = ['shows', 'about', 'membership', 'charter'] as const

export const divisionLinks = divisions.map(({ slug, name }) => ({ to: `/divisions/${slug}`, name }))
