/** English has the short addresses, Chinese lives below /zh. The settings are in nuxt.config.ts. */
export type Language = 'en' | 'zh'

/** A text in both languages of the site, side by side. */
export type Text = Record<Language, string>
