import type { Language, Text } from '~/utils/language'

export const site = {
  /** The same in both languages. There is no Chinese name, Chinese texts simply say JFO. */
  name: 'Jasmine Field Orchestra',
  tagline: { en: 'Harmonizing cultures, uniting passions', zh: '文化和鸣，热爱同声' },
  /** Intentionally .com, the mail of JFO lives there. */
  email: 'hello@jfouiuc.com',
  /** Upcoming events and tickets. This site only shows what has already been played. */
  events: 'https://oes.events/jfouiuc',
  /** Name of the official account on WeChat, which has no address of its own. */
  wechat: 'JasmineField',
  founded: 2012,
  /** Who made this site, for the footer. */
  maker: { name: 'FantasticTony', href: 'https://ftan.dev' },
}

export const profiles = [
  { name: 'Instagram', icon: 'i-simple-icons-instagram', href: 'https://www.instagram.com/jfouiuc' },
  { name: 'YouTube', icon: 'i-simple-icons-youtube', href: 'https://www.youtube.com/@jfouiuc' },
  { name: 'Bilibili', icon: 'i-simple-icons-bilibili', href: 'https://space.bilibili.com/29100893' },
  { name: 'Facebook', icon: 'i-simple-icons-facebook', href: 'https://www.facebook.com/jfouiuc' },
] as const

/**
 * Where "Join" leads. As soon as there is a sign-up form, put its address here and every button follows.
 * Without one, the buttons write an email.
 */
export const signUpForm: string | null = null

const letter = {
  en: {
    subject: (division?: string) => (division ? `Joining the JFO ${division}` : 'Joining JFO'),
    body: 'Hi JFO,\n\nI would like to join.\n\nWhat I play or sing:\nFor how long:\nWhat I study:\n',
  },
  zh: {
    subject: (division?: string) => (division ? `加入 JFO ${division}` : '加入 JFO'),
    body: 'JFO 你好：\n\n我想加入你们。\n\n我演奏的乐器或声部：\n学了多久：\n我的专业：\n',
  },
}

export function joinLink(language: Language, division?: Text) {
  if (signUpForm) return signUpForm
  const { subject, body } = letter[language]
  return `mailto:${site.email}?subject=${encodeURIComponent(subject(division?.[language]))}&body=${encodeURIComponent(body)}`
}
