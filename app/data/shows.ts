import type { DivisionSlug } from '~/data/divisions'
import type { Text } from '~/utils/language'

export interface Show {
  /** Part of the address, /shows#journey-2026. Never change it later. */
  id: string
  /** Shows without a Chinese title keep the one they had. */
  title: Text
  /** What kind of evening it was, such as Annual Concert. */
  series?: Text
  /** 2026-05-03, or 2024-05 if the day is not known. The shows sort themselves. */
  date: string
  /** Shown instead of the date when only this much is certain, because sources disagree. */
  when?: Text
  /** Start in Illinois time, 19:00. */
  start?: string
  venue: string
  city: 'Champaign' | 'Urbana'
  /** One sentence with something concrete in it. */
  line?: Text
  divisions: DivisionSlug[]
  /** `main` has its own place on the page. `small` is one line in the list. */
  kind: 'main' | 'small'
  /** Name of the poster in scripts/media.config.mjs. */
  poster?: string
  /** A photograph that takes its place if there was no poster. An upright one looks best. */
  cover?: string
  /** Names of photographs in scripts/media.config.mjs. */
  photos?: string[]
  /** Recording on YouTube, the part after watch?v= */
  video?: string
  free?: boolean
  /** We played there, but somebody else organized it. */
  guest?: boolean
}

/**
 * Every show that a poster, a program or a public calendar confirms. Add a show after it has been played.
 * Upcoming ones are announced on the events page, see `events` in app/data/site.ts.
 */
export const shows: readonly Show[] = [
  {
    id: 'spotlight-november-2026',
    title: { en: 'JFO × RSO Spotlight', zh: 'JFO × RSO Spotlight' },
    date: '2026-11-05',
    start: '19:00',
    venue: 'Courtyard Café, Illini Union',
    city: 'Urbana',
    line: {
      en: 'Fusion jazz, chamber music and Chinese melodies, from the “Sugar Plum Fairy” to “A Trip to Suzhou”.',
      zh: '融合爵士、室内乐和民乐：从《糖梅仙子之舞》到《姑苏行》。',
    },
    divisions: ['symphonic', 'modern-chinese-orchestra', 'live-bands'],
    kind: 'main',
    poster: 'poster-spotlight-november-2026',
    free: true,
  },
  {
    id: 'spotlight-october-2026',
    title: { en: 'JFO Live Bands × RSO Spotlight', zh: 'JFO Live Bands × RSO Spotlight' },
    date: '2026-10-15',
    start: '18:30',
    venue: 'Courtyard Café, Illini Union',
    city: 'Urbana',
    line: { en: 'Eight bands in one evening, from fusion jazz and J-rock to metalcore.', zh: '一个晚上，八支乐队，从融合爵士、日系摇滚一直到金属核。' },
    divisions: ['live-bands'],
    kind: 'main',
    poster: 'poster-spotlight-october-2026',
    free: true,
  },
  {
    id: 'mid-autumn-2026',
    title: { en: 'Mid-Autumn Festival', zh: '中秋节' },
    series: { en: 'Open air', zh: '户外演出' },
    date: '2026-09-27',
    venue: 'Siebel Center for Design',
    city: 'Champaign',
    line: {
      en: 'Some twenty musicians in the afternoon sun, with pipa, ruan and guzheng next to clarinet, trumpet and double bass.',
      zh: '二十来位乐手坐在午后的阳光里，琵琶、阮和古筝的旁边，是单簧管、小号和低音提琴。',
    },
    divisions: ['modern-chinese-orchestra'],
    kind: 'main',
    cover: 'mid-autumn-siebel',
    photos: ['mid-autumn-conductor', 'mid-autumn-clarinets'],
    guest: true,
  },
  {
    id: 'mosaic-2026',
    title: { en: 'The Mosaic', zh: 'The Mosaic' },
    series: { en: 'Welcoming Week Concert', zh: 'Welcoming Week 音乐会' },
    date: '2026-09-18',
    start: '18:00',
    venue: 'Neil Street Plaza',
    city: 'Champaign',
    line: {
      en: 'On a September night, our bands played the City of Champaign’s open-air concert in the middle of downtown.',
      zh: '九月的一个夜晚，我们的乐队登上香槟市中心的露天舞台，为香槟市的 Welcoming Week 演出。',
    },
    divisions: ['live-bands'],
    kind: 'main',
    cover: 'mosaic-singer',
    photos: ['mosaic-stage', 'mosaic-street', 'mosaic-guitars'],
    free: true,
    guest: true,
  },
  {
    id: 'journey-2026',
    title: { en: 'Journey', zh: '行' },
    series: { en: 'Annual Concert 2026', zh: '2026 年度音乐会' },
    date: '2026-05-03',
    start: '19:00',
    venue: 'Illini Union, Room ABC',
    city: 'Urbana',
    line: {
      en: 'Twenty pieces, from a piano concerto played by its composer to an a cappella “Brightest Star in the Night Sky”.',
      zh: '二十首作品，从作曲者亲自演奏的钢琴协奏曲，到无伴奏合唱《夜空中最亮的星》。',
    },
    divisions: ['modern-chinese-orchestra', 'choir', 'live-bands'],
    kind: 'main',
    poster: 'poster-journey-2026',
    photos: ['journey-choir-audience', 'journey-pipa-guzheng', 'journey-orchestra-silhouettes', 'journey-choir-row'],
    free: true,
  },
  {
    id: 'escape-from-reality-2026',
    title: { en: 'Escape From Reality: Reborn', zh: '逃离现实：Reborn' },
    series: { en: 'Band night, fifth edition', zh: '第五届乐队之夜' },
    date: '2026-03-28',
    start: '19:00',
    venue: 'Tenkyu',
    city: 'Champaign',
    line: {
      en: 'Eight bands turned a Japanese restaurant downtown into a club, with C-pop, J-pop, rock, R&B and metal.',
      zh: '八支乐队把市中心的一家日料店变成了现场俱乐部：华语流行、日系、摇滚、R&B 和金属。',
    },
    divisions: ['live-bands'],
    kind: 'main',
    poster: 'poster-efr-2026',
    photos: ['live-bands-lasers', 'live-bands-crowd', 'live-bands-saxophone', 'live-bands-keys'],
    video: 'NOgJhnmgDtY',
  },
  {
    id: 'fall-concert-2025',
    title: { en: 'Fall Concert with VGMC', zh: 'JFO 与 VGMC 秋季音乐会' },
    series: { en: 'Joint concert', zh: '联合音乐会' },
    date: '2025-11-08',
    start: '19:00',
    venue: 'Harding Band Building, Room 141',
    city: 'Champaign',
    line: {
      en: 'Ten pieces, among them music from Persona 5 and Genshin Impact.',
      zh: '十首作品，其中有《女神异闻录 5》和《原神》的音乐。',
    },
    divisions: ['symphonic', 'modern-chinese-orchestra', 'choir'],
    kind: 'main',
    poster: 'poster-fall-concert-2025',
  },
  {
    id: 'fragments-of-sound-2025',
    title: { en: 'Fragments of Sound', zh: 'Fragments of Sound' },
    series: { en: 'RSO Spotlight', zh: 'RSO Spotlight' },
    date: '2025-10-30',
    start: '19:00',
    venue: 'Courtyard Café, Illini Union',
    city: 'Urbana',
    line: { en: 'Seven bands, from R&B and jazz to pop and rock.', zh: '七支乐队，从 R&B、爵士到流行和摇滚。' },
    divisions: ['live-bands'],
    kind: 'main',
    poster: 'poster-fragments-of-sound-2025',
  },
  {
    id: 'wind-2025',
    title: { en: 'Wind', zh: '风' },
    series: { en: 'Roadshow', zh: '路演' },
    date: '2025-05-03',
    start: '17:00',
    venue: 'Illini Union',
    city: 'Urbana',
    line: { en: 'Eight bands, three hours of live music, free for everybody.', zh: '八支乐队，三小时现场音乐，对所有人免费。' },
    divisions: ['live-bands'],
    kind: 'main',
    poster: 'poster-wind-2025',
    free: true,
  },
  {
    id: 'spring-concert-2025',
    title: { en: 'Annual Spring Concert', zh: '春季年度音乐会' },
    series: { en: 'Annual Concert 2025', zh: '2025 年度音乐会' },
    date: '2025-04-25',
    start: '19:00',
    venue: 'Foellinger Auditorium',
    city: 'Urbana',
    line: {
      en: 'Choir, Chinese orchestra, symphony, fusion ensemble and bands on one stage, with “Jasmine 茉莉花” on the program.',
      zh: '合唱、民乐、交响乐、融合乐团和乐队同台，节目单上还有一首《茉莉花》。',
    },
    divisions: ['symphonic', 'modern-chinese-orchestra', 'choir', 'live-bands'],
    kind: 'main',
    poster: 'poster-spring-concert-2025',
    photos: ['spring25-hall', 'spring25-guzheng-row', 'spring25-choir', 'spring25-conductor'],
    video: 'KyEuvSIJXzE',
    free: true,
  },
  {
    id: 'escape-from-reality-2024',
    title: { en: 'Escape From Reality: Lost & Found', zh: '逃离现实：失物招领' },
    series: { en: 'Band night, fourth edition', zh: '第四届乐队之夜' },
    date: '2024-10-19',
    start: '18:30',
    venue: 'Canopy Club',
    city: 'Urbana',
    line: {
      en: 'Twelve bands and special guests, with pop, rock, metal, R&B, J-pop and country.',
      zh: '十二支乐队，还有特邀嘉宾：流行、摇滚、金属、R&B、日本流行和乡村音乐。',
    },
    divisions: ['live-bands'],
    kind: 'main',
    poster: 'poster-efr-2024',
    photos: ['live-bands-hall', 'live-bands-starburst', 'live-bands-duo', 'live-bands-family'],
  },
  {
    id: 'wild-2024',
    title: { en: 'Wild', zh: '野' },
    series: { en: 'Roadshow', zh: '路演' },
    date: '2024-05',
    when: { en: 'Spring 2024', zh: '2024 年春' },
    venue: 'Anniversary Plaza, Illini Union',
    city: 'Urbana',
    line: { en: 'Twelve bands in the open air on the Main Quad.', zh: '十二支乐队，在 Main Quad 的露天舞台上。' },
    divisions: ['live-bands'],
    kind: 'main',
    poster: 'poster-wild-2024',
    free: true,
  },
  {
    id: 'fantasy-2024',
    title: { en: 'Fantasy', zh: '幻' },
    series: { en: 'Annual Concert 2024', zh: '2024 年度音乐会' },
    date: '2024-04-19',
    start: '19:45',
    venue: 'Lincoln Hall Theater',
    city: 'Urbana',
    line: {
      en: 'From “The Lord of the Rings” to “Dance of the Yao People”, with “Hail to the Orange” to finish.',
      zh: '从《指环王》到《瑶族舞曲》，最后以《Hail to the Orange》收尾。',
    },
    divisions: ['symphonic', 'modern-chinese-orchestra', 'choir'],
    kind: 'main',
    poster: 'poster-fantasy-2024',
    photos: ['fantasy-finale', 'symphonic-conductor-arms', 'chinese-orchestra-duo', 'choir-spotlights'],
    video: 'ZEiW6PyJFDo',
  },

  // Smaller appearances. One line each.
  { id: 'push4art-2026', title: { en: 'Push4Art', zh: 'Push4Art' }, date: '2026-04-15', venue: 'Krannert Center for the Performing Arts', city: 'Urbana', divisions: [], kind: 'small' },
  { id: 'musical-monday-2025', title: { en: 'Musical Monday', zh: 'Musical Monday' }, date: '2025-03-03', venue: 'Illini Union', city: 'Urbana', divisions: ['live-bands'], kind: 'small' },
  { id: 'musical-monday-2023', title: { en: 'Musical Monday', zh: 'Musical Monday' }, date: '2023-10-30', venue: 'Courtyard Café, Illini Union', city: 'Urbana', divisions: [], kind: 'small' },
  { id: 'chen-yi-2023', title: { en: 'An Evening with the Music of Chen Yi', zh: '陈怡作品之夜' }, date: '2023-03-24', venue: 'Smith Memorial Hall', city: 'Urbana', divisions: ['modern-chinese-orchestra'], kind: 'small' },
  { id: 'music-of-china-2023', title: { en: 'Music of China', zh: 'Music of China' }, date: '2023-03-04', venue: 'Asian American Cultural Center', city: 'Urbana', divisions: ['modern-chinese-orchestra'], kind: 'small' },
  { id: 'canopy-club-2022', title: { en: 'Escape From Reality', zh: '逃离现实' }, date: '2022-11-13', venue: 'Canopy Club', city: 'Urbana', divisions: ['live-bands'], kind: 'small' },
  { id: 'musical-monday-2022', title: { en: 'Musical Monday', zh: 'Musical Monday' }, date: '2022-10-31', venue: 'Courtyard Café, Illini Union', city: 'Urbana', divisions: [], kind: 'small' },
  { id: 'half-summer-2022', title: { en: 'Half Summer Music Festival', zh: 'Half Summer Music Festival' }, date: '2022-05-01', venue: 'Courtyard Café, Illini Union', city: 'Urbana', divisions: ['live-bands'], kind: 'small' },
  { id: 'music-of-china-2021', title: { en: 'Music of China', zh: 'Music of China' }, date: '2021-11-16', venue: 'Faith United Methodist Church', city: 'Champaign', divisions: ['modern-chinese-orchestra'], kind: 'small' },
]
