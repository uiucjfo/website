export const site = {
  name: 'Jasmine Field Orchestra',
  short: 'JFO',
  tagline: 'Harmonizing cultures, uniting passions',
  /** Intentionally .com, the mail of JFO lives there. */
  email: 'hello@jfouiuc.com',
  founded: 2012,
  university: 'University of Illinois Urbana-Champaign',
  /** Student organizations are independent of the university and must not suggest otherwise. */
  status: 'JFO is a Registered Student Organization at the University of Illinois Urbana-Champaign. It is not a unit of the university.',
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

export function joinLink(division?: string) {
  if (signUpForm) return signUpForm
  const subject = division ? `Joining the JFO ${division}` : 'Joining JFO'
  const body = 'Hi JFO,\n\nI would like to join.\n\nWhat I play or sing:\nFor how long:\nWhat I study:\n'
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
