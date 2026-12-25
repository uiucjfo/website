interface Page {
  title: () => string
  description: () => string
  /** Name of the share picture, see scripts/share.mjs. */
  share: string
  /** The home page already has the whole name in its title. */
  plain?: boolean
  /** Pages above this one, from the top, with their addresses. */
  path?: { name: string, item?: string }[]
}

/** What search engines and messengers show of a page. */
export function usePage(page: Page) {
  const { locale } = useI18n()
  const localePath = useLocalePath()
  const { url } = useSiteConfig()
  const image = () => `${url}/media/share/${page.share}-${locale.value}.jpg`
  useSeoMeta({
    title: page.title,
    titleTemplate: page.plain ? '%s' : '%s | JFO',
    description: page.description,
    ogTitle: page.title,
    ogDescription: page.description,
    ogImage: () => [{ url: image(), width: 1200, height: 630, alt: page.title() }],
    ogLocale: () => (locale.value === 'zh' ? 'zh_CN' : 'en_US'),
    twitterCard: 'summary_large_image',
    twitterTitle: page.title,
    twitterDescription: page.description,
    twitterImage: image,
  })
  if (page.path) {
    useSchemaOrg([defineBreadcrumb({
      itemListElement: [{ name: 'JFO', item: '/' }, ...page.path].map(({ name, item }) => ({ name, item: item && localePath(item) })),
    })])
  }
}
