import type { DivisionSlug } from '~/data/divisions'

export interface Show {
  /** Part of the address, /shows#journey-2026. Never change it later. */
  id: string
  title: string
  /** The Chinese title, if the show had one. */
  chinese?: string
  /** What kind of evening it was, such as Annual Concert. */
  series?: string
  /** 2026-05-03, or 2026-05 while the day is not known. The shows sort themselves. */
  date: string
  /** Shown instead of the date when only this much is certain. */
  when?: string
  /** Start in Illinois time, 19:00. */
  start?: string
  /** The time in words, 7 PM. */
  time?: string
  venue: string
  city?: string
  /** One sentence with something concrete in it. */
  line: string
  divisions: DivisionSlug[]
  /** `main` has its own place on the page. `small` is one line in the list. */
  kind: 'main' | 'small'
  /** Name of the poster in scripts/media.config.mjs. */
  poster?: string
  /** Names of photographs in scripts/media.config.mjs. */
  photos?: string[]
  /** Recording on YouTube, the part after watch?v= */
  video?: string
  free?: boolean
  /** Where to get tickets. Only for shows that are still to come. */
  tickets?: string
}

/**
 * Every show that a poster, a program or a public calendar confirms. To announce one, add it at the top. It moves from
 * "Next" to "Past" by itself when the site is built after its day.
 */
export const shows: readonly Show[] = [
  {
    id: 'journey-2026',
    title: 'Journey',
    chinese: '行',
    series: 'Annual Concert 2026',
    date: '2026-05-03',
    start: '19:00',
    time: '7 PM',
    venue: 'Illini Union, Room ABC',
    city: 'Urbana',
    line: 'Twenty pieces, from a piano concerto played by its composer to an a cappella “Brightest Star in the Night Sky”.',
    divisions: ['modern-chinese-orchestra', 'choir', 'live-bands'],
    kind: 'main',
    poster: 'poster-journey-2026',
    photos: ['journey-choir-audience', 'journey-pipa-guzheng', 'journey-orchestra-silhouettes', 'journey-choir-row'],
    free: true,
  },
  {
    id: 'escape-from-reality-2026',
    title: 'Escape From Reality: Reborn',
    chinese: '逃离现实',
    series: 'Band night, fifth edition',
    date: '2026-03-28',
    start: '19:00',
    time: '7 PM',
    venue: 'Tenkyu',
    city: 'Champaign',
    line: 'Eight bands turned a Japanese restaurant downtown into a club, with C-pop, J-pop, rock, R&B and metal.',
    divisions: ['live-bands'],
    kind: 'main',
    poster: 'poster-efr-2026',
    photos: ['live-bands-lasers', 'live-bands-crowd', 'live-bands-saxophone', 'live-bands-keys'],
    video: 'NOgJhnmgDtY',
  },
  {
    id: 'fall-concert-2025',
    title: 'Fall Concert with VGMC',
    series: 'Joint concert',
    date: '2025-11-08',
    start: '19:00',
    time: '7 PM',
    venue: 'Harding Band Building, Room 141',
    city: 'Champaign',
    line: 'Ten pieces from games and anime, from Persona 5 to Genshin Impact.',
    divisions: ['symphonic', 'modern-chinese-orchestra', 'choir'],
    kind: 'main',
    poster: 'poster-fall-concert-2025',
  },
  {
    id: 'fragments-of-sound-2025',
    title: 'Fragments of Sound',
    series: 'RSO Spotlight',
    date: '2025-10-30',
    start: '19:00',
    time: '7–10 PM',
    venue: 'Courtyard Café, Illini Union',
    city: 'Urbana',
    line: 'Seven bands, from R&B and jazz to pop and rock.',
    divisions: ['live-bands'],
    kind: 'main',
    poster: 'poster-fragments-of-sound-2025',
  },
  {
    id: 'wind-2025',
    title: 'Wind',
    chinese: '风',
    series: 'Roadshow',
    date: '2025-05-03',
    start: '17:00',
    time: '5–8 PM',
    venue: 'Illini Union',
    city: 'Urbana',
    line: 'Eight bands, three hours of live music, free for everybody.',
    divisions: ['live-bands'],
    kind: 'main',
    poster: 'poster-wind-2025',
    free: true,
  },
  {
    id: 'spring-concert-2025',
    title: 'Annual Spring Concert',
    series: 'Annual Concert 2025',
    date: '2025-04-25',
    start: '19:00',
    time: '7–9 PM',
    venue: 'Foellinger Auditorium',
    city: 'Urbana',
    line: 'Choir, Chinese orchestra, symphony, fusion ensemble and bands on one stage, with “Jasmine 茉莉花” on the program.',
    divisions: ['symphonic', 'modern-chinese-orchestra', 'choir', 'live-bands'],
    kind: 'main',
    poster: 'poster-spring-concert-2025',
    photos: ['spring25-hall', 'spring25-guzheng-row', 'spring25-choir', 'spring25-conductor'],
    video: 'KyEuvSIJXzE',
    free: true,
  },
  {
    id: 'escape-from-reality-2024',
    title: 'Escape From Reality: Lost & Found',
    chinese: '失物招领',
    series: 'Band night',
    date: '2024-10-19',
    start: '18:30',
    time: 'Doors 6:30 PM',
    venue: 'Canopy Club',
    city: 'Urbana',
    line: 'Twelve bands and special guests. The poster asked: are your ideals still alive?',
    divisions: ['live-bands'],
    kind: 'main',
    poster: 'poster-efr-2024',
    photos: ['live-bands-hall', 'live-bands-starburst', 'live-bands-duo', 'live-bands-family'],
  },
  {
    id: 'wild-2024',
    title: 'Wild',
    chinese: '野',
    series: 'Roadshow',
    date: '2024-05',
    when: 'Spring 2024',
    venue: 'Anniversary Plaza, Illini Union',
    city: 'Urbana',
    line: 'Twelve bands in the open air on the Main Quad.',
    divisions: ['live-bands'],
    kind: 'main',
    poster: 'poster-wild-2024',
    free: true,
  },
  {
    id: 'fantasy-2024',
    title: 'Fantasy',
    chinese: '幻',
    series: 'Annual Concert 2024',
    date: '2024-04-19',
    start: '19:45',
    time: '7:45 PM',
    venue: 'Lincoln Hall Theater',
    city: 'Urbana',
    line: 'From “The Lord of the Rings” to “Dance of the Yao People”, with “Hail to the Orange” to finish.',
    divisions: ['symphonic', 'modern-chinese-orchestra', 'choir'],
    kind: 'main',
    poster: 'poster-fantasy-2024',
    photos: ['fantasy-finale', 'symphonic-conductor-arms', 'chinese-orchestra-duo', 'choir-spotlights'],
    video: 'ZEiW6PyJFDo',
  },

  // Smaller appearances. One line each.
  { id: 'spotlight-november-2026', title: 'RSO Spotlight', date: '2026-11-05', start: '19:00', venue: 'Courtyard Café, Illini Union', city: 'Urbana', line: '', divisions: [], kind: 'small' },
  { id: 'spotlight-october-2026', title: 'RSO Spotlight', date: '2026-10-15', start: '19:00', venue: 'Courtyard Café, Illini Union', city: 'Urbana', line: '', divisions: [], kind: 'small' },
  { id: 'push4art-2026', title: 'Push4Art', date: '2026-04-15', venue: 'Krannert Center for the Performing Arts', city: 'Urbana', line: '', divisions: [], kind: 'small' },
  { id: 'musical-monday-2025', title: 'Musical Monday', date: '2025-03-03', start: '19:00', venue: 'Illini Union', city: 'Urbana', line: '', divisions: ['live-bands'], kind: 'small' },
  { id: 'musical-monday-2023', title: 'Musical Monday', date: '2023-10-30', start: '19:00', venue: 'Courtyard Café, Illini Union', city: 'Urbana', line: '', divisions: [], kind: 'small' },
  { id: 'chen-yi-2023', title: 'An Evening with the Music of Chen Yi', date: '2023-03-24', venue: 'Smith Memorial Hall', city: 'Urbana', line: '', divisions: ['modern-chinese-orchestra'], kind: 'small' },
  { id: 'music-of-china-2023', title: 'Music of China', date: '2023-03-04', venue: 'Asian American Cultural Center', city: 'Urbana', line: '', divisions: ['modern-chinese-orchestra'], kind: 'small' },
  { id: 'canopy-club-2022', title: 'Escape From Reality', date: '2022-11-13', start: '18:00', venue: 'Canopy Club', city: 'Urbana', line: '', divisions: ['live-bands'], kind: 'small' },
  { id: 'musical-monday-2022', title: 'Musical Monday', date: '2022-10-31', start: '19:00', venue: 'Courtyard Café, Illini Union', city: 'Urbana', line: '', divisions: [], kind: 'small' },
  { id: 'half-summer-2022', title: 'Half Summer Music Festival', date: '2022-05-01', start: '18:00', venue: 'Courtyard Café, Illini Union', city: 'Urbana', line: '', divisions: ['live-bands'], kind: 'small' },
  { id: 'music-of-china-2021', title: 'Music of China', date: '2021-11-16', venue: 'Faith United Methodist Church', city: 'Champaign', line: '', divisions: ['modern-chinese-orchestra'], kind: 'small' },
]
