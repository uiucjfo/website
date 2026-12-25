import type { Text } from '~/utils/language'

export const story: readonly Text[] = [
  {
    en: 'The Jasmine Field Orchestra (JFO) began its journey in 2012 at the University of Illinois Urbana-Champaign. A small group of passionate international students founded it with a shared vision: a vibrant community where music crosses cultural barriers and everybody belongs.',
    zh: 'Jasmine Field Orchestra (JFO) 的旅程始于 2012 年的伊利诺伊大学厄巴纳-香槟分校。一小群满怀热情的国际学生创办了它，他们有一个共同的愿景：建立一个充满活力的社群，让音乐跨越文化的隔阂，让每个人都有归属感。',
  },
  {
    en: 'From our earliest rehearsals, we believed in the power of music to unite people. The small ensemble has grown into an organization with four divisions. Our mission has stayed the same.',
    zh: '从最初的排练开始，我们就相信音乐能把人凝聚在一起。当年的小合奏团，如今已成长为拥有四个团的组织，而我们的使命始终如一。',
  },
]

/** Only what a program, a poster, a newspaper or an announcement of JFO confirms. */
export const years: readonly { year: number, text: Text }[] = [
  { year: 2012, text: { en: 'A small group of international students founds JFO.', zh: '一小群国际学生创办了 JFO。' } },
  {
    year: 2021,
    text: { en: 'The choir starts, the first Chinese choir at UIUC. The Chinese orchestra plays “Music of China” at Faith United Methodist Church in Champaign.', zh: '合唱团成立，这是 UIUC 的第一个华人合唱团。民乐团在香槟市的 Faith United Methodist Church 演出“Music of China”。' },
  },
  {
    year: 2022,
    text: { en: 'Smile Politely calls the orchestra “one to hear”. The bands bring Escape From Reality to the Canopy Club.', zh: '当地媒体 Smile Politely 称这支乐团“值得一听”。乐队把“逃离现实”带进 Canopy Club。' },
  },
  {
    year: 2023,
    text: { en: 'We take part in “An Evening with the Music of Chen Yi” at Smith Memorial Hall.', zh: '我们参加了在 Smith Memorial Hall 举行的“陈怡作品之夜”。' },
  },
  {
    year: 2024,
    text: { en: 'The Annual Concert “Fantasy” takes place at Lincoln Hall Theater. Twelve bands play “Lost & Found” at the Canopy Club.', zh: '年度音乐会“幻”在 Lincoln Hall Theater 上演。十二支乐队在 Canopy Club 演出“失物招领”。' },
  },
  { year: 2025, text: { en: 'All four divisions share the stage of Foellinger Auditorium.', zh: '四个团同时登上 Foellinger 礼堂的舞台。' } },
  {
    year: 2026,
    text: { en: '“Journey” at the Illini Union, the fifth Escape From Reality, and an open-air concert in downtown Champaign.', zh: '年度音乐会“行”在 Illini Union 上演，“逃离现实”迎来第五届，乐队还登上了香槟市中心的露天舞台。' },
  },
]

export const values: readonly { title: Text, text: Text }[] = [
  {
    title: { en: 'Passion', zh: '热爱' },
    text: { en: 'A shared enthusiasm for music is the driving force behind everything we do.', zh: '对音乐的共同热情，是我们做每一件事的动力。' },
  },
  {
    title: { en: 'Diversity', zh: '多元' },
    text: { en: 'We celebrate all music genres, cultural backgrounds and individual experiences.', zh: '我们珍视每一种音乐风格、每一种文化背景和每个人的经历。' },
  },
  {
    title: { en: 'Growth', zh: '成长' },
    text: { en: 'We are committed to continuous learning and artistic development for all our members.', zh: '我们致力于让每一位成员不断学习，在艺术上持续进步。' },
  },
  {
    title: { en: 'Respect', zh: '尊重' },
    text: { en: 'We cultivate an environment where every member’s contribution is valued and heard.', zh: '在这里，每位成员的付出都受到重视，每个人的声音都会被听见。' },
  },
  {
    title: { en: 'Unity', zh: '团结' },
    text: { en: 'We believe in the power of music to build meaningful connections and create harmony.', zh: '我们相信，音乐能让人真正相连，带来和谐。' },
  },
]

/** The parts of the management team. */
export const departments: readonly Text[] = [
  { en: 'Events', zh: '活动' },
  { en: 'Public Relations', zh: '公共关系' },
  { en: 'Marketing', zh: '市场宣传' },
  { en: 'Technology', zh: '技术' },
  { en: 'Finance', zh: '财务' },
  { en: 'Human Resources', zh: '人力资源' },
]
