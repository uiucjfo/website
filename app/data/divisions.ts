import type { Text } from '~/utils/language'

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
  name: Text
  /** What it is called inside of a sentence, if that is not its name. */
  called?: Text
  /** One sentence, on the home page. */
  summary: Text
  /** Title of its page in search results, and the text below it. */
  title: Text
  description: Text
  about: Text[]
  /** What is played there, or who sings. */
  plays: Text[]
  /** From the printed programs. */
  pieces: Piece[]
  /** Photographs that open as 3D scenes, see scripts/media.config.mjs. Two on the home page, one on its own page. */
  wide: string
  close: string
  opening: string
  /** One musician, for the tall panels on the page of all divisions. */
  portrait: string
  gallery: string[]
  /** For somebody who thinks about joining: a question, and what to write to JFO. */
  question: Text
  join: Text
}

export const divisions: readonly Division[] = [
  {
    slug: 'symphonic',
    name: { en: 'Symphonic Division', zh: '交响乐团' },
    summary: {
      en: 'Exploring the richness of the symphonic world, from classical masterpieces to contemporary works.',
      zh: '从古典名作到当代作品，探索交响世界的丰富与辽阔。',
    },
    title: { en: 'Symphonic Division, student orchestra at UIUC', zh: '交响乐团：UIUC 学生管弦乐团' },
    description: {
      en: 'The Symphonic Division of the Jasmine Field Orchestra plays Elgar, film scores and game music at UIUC. See what it plays, watch it on stage and find out how to join.',
      zh: 'JFO 交响乐团在 UIUC 演奏埃尔加的作品、电影配乐和游戏音乐。来看看我们演过什么曲目、舞台上是什么样子，以及怎样加入。',
    },
    about: [
      {
        en: 'Strings, winds and brass, with piano and percussion. The programs put Edward Elgar next to Howard Shore, Joe Hisaishi and the music of The Legend of Zelda.',
        zh: '弦乐、木管、铜管，加上钢琴和打击乐。在我们的节目单上，埃尔加的旁边是霍华德·肖、久石让，还有《塞尔达传说》的音乐。',
      },
      {
        en: 'At the Annual Concert the orchestra shares the stage with the other divisions. In 2024 it ended the evening with “Hail to the Orange”.',
        zh: '年度音乐会上，交响乐团与其他各团同台演出。2024 年，整场音乐会以《Hail to the Orange》收尾。',
      },
      {
        en: 'It also plays in small groups. In fall 2026 a chamber ensemble and a string quartet performed at the Courtyard Café.',
        zh: '乐团也以小编制演出：2026 年秋天，一个室内乐小组和一支弦乐四重奏在 Courtyard Café 登台。',
      },
    ],
    plays: [
      { en: 'Violin', zh: '小提琴' }, { en: 'Double bass', zh: '低音提琴' }, { en: 'Flute', zh: '长笛' }, { en: 'Clarinet', zh: '单簧管' },
      { en: 'Saxophone', zh: '萨克斯' }, { en: 'Trumpet', zh: '小号' }, { en: 'Piano', zh: '钢琴' }, { en: 'Percussion', zh: '打击乐' },
    ],
    pieces: [
      { title: 'Dance of the Sugar Plum Fairy', original: '糖梅仙子之舞', year: 2026 },
      { title: 'Por una Cabeza', original: '一步之遥', year: 2026 },
      { title: 'Zelda Theme', original: '塞尔达', year: 2025 },
      { title: 'On Spring', original: '春弦', year: 2025 },
      { title: 'The Lord of the Rings', original: '指环王', year: 2024 },
      { title: 'One Summer’s Day', original: '夏日的一天', year: 2024 },
      { title: 'Pomp and Circumstance', original: '威风堂堂进行曲', year: 2024 },
      { title: 'Hail to the Orange', year: 2024 },
    ],
    wide: 'symphonic-wide',
    close: 'symphonic-close',
    opening: 'symphonic-tutti',
    portrait: 'symphonic-violin-warm',
    gallery: ['symphonic-bows-up', 'symphonic-conductor-arms', 'symphonic-violin-warm', 'symphonic-clarinet', 'symphonic-soloist', 'symphonic-conductor-baton'],
    question: { en: 'You play an orchestral instrument?', zh: '你会管弦乐器？' },
    join: {
      en: 'Tell us what you play and how long you have been playing. In fall 2026 nobody had to play an audition, a short video was enough. We will let you know when we take new players.',
      zh: '写信告诉我们你演奏什么、学了多久。2026 年秋季招新不用现场面试，发一段自己的演奏视频就可以。下次招新时我们会通知你。',
    },
  },
  {
    slug: 'modern-chinese-orchestra',
    name: { en: 'Modern Chinese Orchestra', zh: '民乐' },
    called: { en: 'Modern Chinese Orchestra', zh: '民乐团' },
    summary: {
      en: 'Bringing Chinese musical heritage to the modern stage through a full orchestral ensemble of traditional instruments and contemporary arrangements.',
      zh: '以编制完整的民族乐器和当代编曲，把中国音乐传统带上现代舞台。',
    },
    title: { en: 'Chinese orchestra at UIUC: guzheng, erhu, pipa, dizi', zh: '民乐：UIUC 的古筝、二胡、琵琶与笛子' },
    description: {
      en: 'A full Chinese orchestra at UIUC. The Modern Chinese Orchestra of JFO plays guzheng, erhu, pipa, ruan, yangqin, dizi and suona next to cello and trumpet.',
      zh: 'UIUC 的一支完整民乐团。JFO 民乐团汇集古筝、二胡、琵琶、阮、扬琴、笛子和唢呐，与大提琴、单簧管、小号同台演奏。来看看曲目、照片和加入方式。',
    },
    about: [
      {
        en: 'Guzheng, erhu, pipa, ruan, yangqin, dizi, sheng and suona, and right beside them cello, clarinet, saxophone and trumpet.',
        zh: '古筝、二胡、琵琶、阮、扬琴、笛子、笙、唢呐，旁边就坐着大提琴、单簧管、萨克斯和小号。',
      },
      {
        en: 'The programs run from “The Butterfly Lovers” and “Dance of the Yao People” to “Journey to the West” and the music of Chinese video games.',
        zh: '曲目从《梁祝》《瑶族舞曲》，到《西游记》里的《通天大道宽又阔》，再到国产游戏的音乐。',
      },
    ],
    plays: [
      { en: 'Guzheng 古筝', zh: '古筝' }, { en: 'Erhu 二胡', zh: '二胡' }, { en: 'Pipa 琵琶', zh: '琵琶' }, { en: 'Ruan 阮', zh: '阮' },
      { en: 'Yangqin 扬琴', zh: '扬琴' }, { en: 'Dizi 笛子', zh: '笛子' }, { en: 'Sheng 笙', zh: '笙' }, { en: 'Suona 唢呐', zh: '唢呐' },
      { en: 'Cello', zh: '大提琴' }, { en: 'Clarinet', zh: '单簧管' }, { en: 'Percussion', zh: '打击乐' },
    ],
    pieces: [
      { title: 'A Trip to Suzhou', original: '姑苏行', year: 2026 },
      { title: 'Dance of the Yi People', original: '彝族舞曲', year: 2026 },
      { title: 'Peach Blossoms', original: '桃夭', year: 2026 },
      { title: 'Journey to the West', original: '通天大道宽又阔', year: 2026 },
      { title: 'Chinese Paladin Suite', original: '仙剑奇侠传组曲', year: 2026 },
      { title: 'Jasmine', original: '茉莉花', year: 2025 },
      { title: 'The Butterfly Lovers', original: '梁祝', year: 2024 },
      { title: 'Dance of the Yao People', original: '瑶族舞曲', year: 2024 },
    ],
    wide: 'chinese-orchestra-wide',
    close: 'chinese-orchestra-close',
    opening: 'chinese-orchestra-section',
    portrait: 'chinese-orchestra-erhu',
    gallery: ['chinese-orchestra-duo', 'chinese-orchestra-erhu', 'chinese-orchestra-flutes', 'chinese-orchestra-guzheng', 'chinese-orchestra-church', 'chinese-orchestra-conductor'],
    question: { en: 'You play a Chinese instrument, or a Western one and are curious?', zh: '会民族乐器？想试试民乐？' },
    join: {
      en: 'Tell us what you play and how long you have been playing. In fall 2026 nobody had to play an audition, a short video was enough. We will let you know when we take new players.',
      zh: '学的是西洋乐器也没关系。写信告诉我们你演奏什么、学了多久。2026 年秋季招新不用现场面试，发一段自己的演奏视频就可以。下次招新时我们会通知你。',
    },
  },
  {
    slug: 'choir',
    name: { en: 'Choir', zh: '合唱团' },
    summary: {
      en: 'Uniting voices across genres, from traditional choral works and a cappella harmonies to pop vocal arrangements.',
      zh: '从传统合唱、无伴奏和声到流行歌曲改编，让不同的声音汇成一体。',
    },
    title: { en: 'JFO Choir, student choir at UIUC', zh: '合唱团：UIUC 学生合唱团' },
    description: {
      en: 'The JFO Choir at UIUC sings in four voices, in many languages, from choral works to a cappella pop. If you like to sing, there is a place for you.',
      zh: 'JFO 合唱团在 UIUC 以四个声部、多种语言歌唱，从经典合唱作品到无伴奏流行歌曲。只要你喜欢唱歌，这里就有你的位置。来看看我们的曲目和照片。',
    },
    about: [
      {
        en: 'Soprano, alto, tenor and bass, with a piano or with nothing at all. The choir sings in whatever language the song was written in.',
        zh: '女高音、女中音、男高音、男低音，有时配一架钢琴，有时什么伴奏也没有。歌是用什么语言写的，我们就用什么语言唱。',
      },
      {
        en: 'It started in 2021 as the first Chinese choir at UIUC. If you like to sing, you have a place here.',
        zh: '合唱团成立于 2021 年，是 UIUC 的第一个华人合唱团。只要你喜欢唱歌，这里就有你的位置。',
      },
    ],
    plays: [
      { en: 'Soprano', zh: '女高音' }, { en: 'Alto', zh: '女中音' }, { en: 'Tenor', zh: '男高音' }, { en: 'Bass', zh: '男低音' },
    ],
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
    opening: 'choir-spotlights',
    portrait: 'choir-tenor-hand',
    gallery: ['choir-tenor-hand', 'choir-duo', 'choir-folder', 'spring25-choir', 'choir-silhouettes', 'choir-conductor'],
    question: { en: 'You like to sing?', zh: '你喜欢唱歌？' },
    join: {
      en: 'Tell us your voice part if you know it. In fall 2026 the auditions were short and relaxed, in person or on Zoom, and nobody had to have sung in a choir before. We will let you know when the next one is.',
      zh: '写信给我们吧，如果知道自己是哪个声部也请一起告诉我们。2026 年秋季的面试简短又轻松，线下或 Zoom 都可以，没有合唱经验也没关系。下次面试时我们会通知你。',
    },
  },
  {
    slug: 'live-bands',
    name: { en: 'Live Bands', zh: '流行乐团' },
    summary: {
      en: 'Feeling the pulse of modern music with high-energy pop, rock and contemporary performances.',
      zh: '用热力十足的流行、摇滚和当代演出，感受现代音乐的脉搏。',
    },
    title: { en: 'Live Bands: student rock and pop bands at UIUC', zh: '流行乐团：UIUC 的学生乐队' },
    description: {
      en: 'JFO is home to the student bands of UIUC that play C-pop, J-pop, rock, R&B and metal, and that run Escape From Reality, a band night of their own.',
      zh: 'JFO 流行乐团汇集了 UIUC 的学生乐队，演奏华语流行、日系、摇滚、R&B 和金属，还办了一个属于自己的乐队之夜：“逃离现实”。来认识这些乐队。',
    },
    about: [
      {
        en: 'Pop, rock, blues, J-rock and whatever a band wants to try next. Bands form here, share a rehearsal room and equipment, and play on stages from the Courtyard Café to the Canopy Club.',
        zh: '流行、摇滚、布鲁斯、日系摇滚，还有乐队接下来想尝试的一切。乐队在这里组成，共用排练房和设备，登上从 Courtyard Café 到 Canopy Club 的大小舞台。',
      },
      {
        en: 'Once a year they put on a night of their own: Escape From Reality 逃离现实, with up to twelve bands. In spring they play for free around the Illini Union.',
        zh: '每年，乐队都有一个属于自己的夜晚：“逃离现实” Escape From Reality，最多时有十二支乐队登台。到了春天，他们在 Illini Union 一带免费演出。',
      },
      {
        en: 'In September 2026 they played for the whole town: “The Mosaic”, an open-air concert in downtown Champaign.',
        zh: '2026 年 9 月，他们在香槟市中心的露天音乐会“The Mosaic”上，为全城的人演出。',
      },
    ],
    plays: [
      { en: 'Vocals', zh: '主唱' }, { en: 'Guitar', zh: '吉他' }, { en: 'Bass', zh: '贝斯' }, { en: 'Drums', zh: '鼓' },
      { en: 'Keys', zh: '键盘' }, { en: 'Saxophone', zh: '萨克斯' }, { en: 'Violin', zh: '小提琴' },
    ],
    pieces: [
      { title: 'Strasbourg / St. Denis', year: 2026 },
      { title: 'Matasaburo', original: '又三郎', lang: 'ja', year: 2026 },
      { title: 'Cliché Song', original: '滥俗的歌', year: 2026 },
      { title: 'The Loneliest', year: 2026 },
      { title: 'Horizon Bus', original: '清晨巴士', year: 2026 },
      { title: 'Rain with Cappuccino', original: '雨とカプチーノ', lang: 'ja', year: 2026 },
      { title: 'Kuroi Namida', original: '黒い涙', lang: 'ja', year: 2026 },
      { title: 'Mad About You', year: 2026 },
    ],
    wide: 'live-bands-wide',
    close: 'live-bands-close',
    opening: 'live-bands-starburst',
    portrait: 'live-bands-guitar-silhouette',
    gallery: ['live-bands-lasers', 'live-bands-guitar-silhouette', 'live-bands-saxophone', 'live-bands-smoke', 'live-bands-drummer', 'live-bands-drumhead'],
    question: { en: 'You have a band, or want one?', zh: '有乐队，或者想组一支？' },
    join: {
      en: 'Tell us what you play and what you listen to. The bands choose new members at an audition, and you can also start a band of your own. We will let you know when the next audition is.',
      zh: '写信告诉我们你演奏什么、平时听什么。各乐队会在现场面试中挑选新成员，你也可以自己组一支新乐队。下次面试时我们会通知你。',
    },
  },
]

/** The bands of this season, in alphabetical order. */
export const bands: readonly { name: string, chinese?: string }[] = [
  { name: 'AC' },
  { name: 'Cane Candy', chinese: '拐杖糖' },
  { name: 'Cicada’s Cry' },
  { name: 'Last Word' },
  { name: 'Midnight Rendezvous' },
  { name: 'Nuage' },
  { name: 'Platform No. 9', chinese: '九号站台' },
  { name: 'Rainy Pebbles', chinese: '雨砾' },
  { name: 'Sadless' },
  { name: 'T-Fuse' },
  { name: 'Yoakemae', chinese: '黎明前奏' },
  { name: '六神花露水' },
]

export const division = (slug: string) => divisions.find(one => one.slug === slug)
