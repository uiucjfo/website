export type DivisionSlug = 'symphonic' | 'modern-chinese-orchestra' | 'choir' | 'live-bands'

export interface Piece {
  title: string
  /** The title in its own language. */
  original?: string
  /** Language of that title, if it is not Chinese. */
  lang?: 'ja'
  /** Year in which JFO played it. */
  year: number
}

export interface Division {
  slug: DivisionSlug
  name: string
  /** For the menu and buttons. */
  short: string
  chinese: string
  /** One sentence, on the home page. */
  summary: string
  /** Title of its page in search results, and the text below it. */
  title: string
  description: string
  about: string[]
  /** What is played or sung there. */
  playsTitle: string
  plays: string[]
  /** Shorter list for the home page. */
  voices?: string[]
  /** From the printed programs. */
  pieces: Piece[]
  /** Photographs that open as 3D scenes, see scripts/media.config.mjs. */
  wide: string
  close: string
  gallery: string[]
  join: string
}

export const divisions: readonly Division[] = [
  {
    slug: 'symphonic',
    name: 'Symphonic Division',
    short: 'Symphonic',
    chinese: '交响乐团',
    summary: 'Exploring the richness of the symphonic world, from classical masterpieces to contemporary works.',
    title: 'Symphonic Division, student orchestra at UIUC',
    description: 'The Symphonic Division of the Jasmine Field Orchestra plays Elgar, film scores and game music at UIUC. See what it plays, watch it on stage and find out how to join.',
    about: [
      'Strings, winds and brass, with piano and percussion. The programs put Edward Elgar next to Howard Shore, Joe Hisaishi and the music of The Legend of Zelda.',
      'At the Annual Concert the orchestra shares the stage with the other divisions. In 2024 it ended the evening with “Hail to the Orange”.',
    ],
    playsTitle: 'What we play',
    plays: ['Violin', 'Double bass', 'Flute', 'Clarinet', 'Saxophone', 'Trumpet', 'Piano', 'Percussion'],
    pieces: [
      { title: 'Zelda Theme', original: '塞尔达', year: 2025 },
      { title: 'On Spring', original: '春弦', year: 2025 },
      { title: 'The Lord of the Rings', original: '指环王', year: 2024 },
      { title: 'One Summer’s Day', original: '夏日的一天', year: 2024 },
      { title: 'One Night in Beijing', original: '北京一夜', year: 2024 },
      { title: 'Pirates of the Caribbean', original: '加勒比海盗', year: 2024 },
      { title: 'Pomp and Circumstance', original: '威风堂堂进行曲', year: 2024 },
      { title: 'Hail to the Orange', year: 2024 },
    ],
    wide: 'symphonic-wide',
    close: 'symphonic-close',
    gallery: ['symphonic-bows-up', 'symphonic-conductor-arms', 'symphonic-violin-warm', 'symphonic-clarinet', 'symphonic-tutti', 'symphonic-soloist', 'symphonic-conductor-baton'],
    join: 'You play an orchestral instrument? Write to us with your instrument and how long you have played. We tell you when the next audition or interest meeting is.',
  },
  {
    slug: 'modern-chinese-orchestra',
    name: 'Modern Chinese Orchestra',
    short: 'Chinese Orchestra',
    chinese: '民乐',
    summary: 'Bringing Chinese musical heritage to the modern stage through a full orchestral ensemble of traditional instruments and contemporary arrangements.',
    title: 'Modern Chinese Orchestra at UIUC: guzheng, erhu, pipa, dizi',
    description: 'A full Chinese orchestra at UIUC. The Modern Chinese Orchestra of JFO plays guzheng, erhu, pipa, ruan, yangqin, dizi and suona together with cello, clarinet and trumpet.',
    about: [
      'Guzheng, erhu, pipa, ruan, yangqin, dizi, sheng and suona, and right beside them cello, clarinet, saxophone and trumpet. That mix is why the orchestra calls itself modern.',
      'The programs run from “The Butterfly Lovers” and “Dance of the Yao People” to “Journey to the West” and the music of Chinese video games.',
    ],
    playsTitle: 'What we play',
    plays: ['Guzheng 古筝', 'Erhu 二胡', 'Pipa 琵琶', 'Ruan 阮', 'Yangqin 扬琴', 'Dizi 笛子', 'Sheng 笙', 'Suona 唢呐', 'Cello', 'Clarinet', 'Percussion'],
    pieces: [
      { title: 'Journey to the West', original: '通天大道宽又阔', year: 2026 },
      { title: 'Mountain Snow', original: '山雪', year: 2026 },
      { title: 'Chinese Paladin Suite', original: '仙剑奇侠传组曲', year: 2026 },
      { title: 'Jasmine', original: '茉莉花', year: 2025 },
      { title: 'Battle of Typhoon', original: '战台风', year: 2025 },
      { title: 'The Butterfly Lovers', original: '梁祝', year: 2024 },
      { title: 'Dance of the Yao People', original: '瑶族舞曲', year: 2024 },
    ],
    wide: 'chinese-orchestra-wide',
    close: 'chinese-orchestra-close',
    gallery: ['chinese-orchestra-duo', 'chinese-orchestra-erhu', 'chinese-orchestra-section', 'chinese-orchestra-flutes', 'chinese-orchestra-guzheng', 'chinese-orchestra-church', 'chinese-orchestra-conductor'],
    join: 'You play a Chinese instrument, or a Western one and are curious? Write to us with your instrument and how long you have played. We tell you when the next audition or interest meeting is.',
  },
  {
    slug: 'choir',
    name: 'Choir',
    short: 'Choir',
    chinese: '合唱团',
    summary: 'Uniting voices across genres, from traditional choral works and a cappella harmonies to pop vocal arrangements.',
    title: 'JFO Choir, student choir at UIUC',
    description: 'The JFO Choir at UIUC sings in four voices, in many languages, from choral works to a cappella pop. If you like to sing, there is a place for you.',
    about: [
      'Soprano, alto, tenor and bass, with a piano or with nothing at all. The choir sings in whatever language the song was written in.',
      'If you like to sing, you have a place here.',
    ],
    playsTitle: 'Who sings',
    plays: ['Soprano 女高音', 'Alto 女中音', 'Tenor 男高音', 'Bass 男低音', 'Piano'],
    voices: ['Soprano', 'alto', 'tenor', 'bass'],
    pieces: [
      { title: 'Brightest Star in the Night Sky', original: '夜空中最亮的星', year: 2026 },
      { title: 'Joy of Snow', original: '雪花的快乐', year: 2026 },
      { title: 'Rainbow', original: '彩虹', year: 2026 },
      { title: 'Nostalgia', original: '从前慢', year: 2025 },
      { title: 'Zum Gali Gali', year: 2025 },
      { title: 'A Million Dreams', year: 2025 },
      { title: 'Many Reasons for Me to Sing', original: '我歌唱的理由有很多', year: 2024 },
    ],
    wide: 'choir-wide',
    close: 'choir-close',
    gallery: ['choir-tenor-hand', 'choir-spotlights', 'choir-duo', 'choir-folder', 'spring25-choir', 'choir-silhouettes', 'choir-conductor'],
    join: 'You like to sing? Write to us, with your voice if you know it. We tell you when the next audition or interest meeting is.',
  },
  {
    slug: 'live-bands',
    name: 'Live Bands',
    short: 'Live Bands',
    chinese: '流行乐团',
    summary: 'Feeling the pulse of modern music with high-energy pop, rock and contemporary performances.',
    title: 'Live Bands: student rock and pop bands at UIUC',
    description: 'JFO is home to the student bands of UIUC that play C-pop, J-pop, rock, R&B and metal, and that run Escape From Reality, a band night of their own.',
    about: [
      'Pop, rock, blues, J-rock and whatever a band wants to try next. Bands form here, share a rehearsal room and equipment, and play on stages from the Courtyard Café to the Canopy Club.',
      'Once a year they put on a night of their own: Escape From Reality 逃离现实, with up to twelve bands. In spring they play for free around the Illini Union.',
    ],
    playsTitle: 'What we play',
    plays: ['Vocals', 'Guitar', 'Bass', 'Drums', 'Keys', 'Saxophone', 'Violin'],
    pieces: [
      { title: 'Horizon Bus', original: '清晨巴士', year: 2026 },
      { title: 'Rain with Cappuccino', original: '雨とカプチーノ', lang: 'ja', year: 2026 },
      { title: 'Kuroi Namida', original: '黒い涙', lang: 'ja', year: 2026 },
      { title: 'Mad About You', year: 2026 },
      { title: 'Gamble', original: '赌局', year: 2025 },
      { title: 'Songbirds', year: 2025 },
    ],
    wide: 'live-bands-wide',
    close: 'live-bands-close',
    gallery: ['live-bands-lasers', 'live-bands-guitar-silhouette', 'live-bands-saxophone', 'live-bands-smoke', 'live-bands-drummer', 'live-bands-starburst', 'live-bands-drumhead'],
    join: 'You have a band, or want one? Write to us with what you play and what you listen to. We tell you when the next audition or interest meeting is.',
  },
]

/** The bands of this season, in alphabetical order. */
export const bands: readonly { name: string, chinese?: string }[] = [
  { name: 'AC' },
  { name: 'Cicada’s Cry' },
  { name: 'Last Word' },
  { name: 'Nuage' },
  { name: 'Platform No. 9', chinese: '九号站台' },
  { name: 'Sadless' },
  { name: 'T-Fuse' },
  { name: '黎明前奏' },
  { name: '六神花露水' },
  { name: '拐杖糖' },
  { name: '雨砾' },
]

export const division = (slug: string) => divisions.find(one => one.slug === slug)
