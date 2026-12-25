import { divisions } from '~/data/divisions'

/** The pages in the header, in this order. */
export const mainPages = [
  { label: 'Divisions', to: '/divisions' },
  { label: 'Shows', to: '/shows' },
  { label: 'About', to: '/about' },
] as const

export const joinPage = { label: 'Join JFO', to: '/membership' } as const

/** Everything, for the footer. */
export const allPages = [
  { title: 'Divisions', links: divisions.map(({ name, slug }) => ({ label: name, to: `/divisions/${slug}` })) },
  {
    title: 'JFO',
    links: [
      { label: 'Shows', to: '/shows' },
      { label: 'About', to: '/about' },
      { label: 'Membership', to: '/membership' },
      { label: 'Charter', to: '/charter' },
    ],
  },
]
