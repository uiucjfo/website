import type { Language } from '~/utils/language'

/** The address of a page in the language of the visitor. /shows#journey-2026 becomes /zh/shows#journey-2026. */
export function usePath() {
  const localePath = useLocalePath()
  return (address: string, language?: Language) => {
    const [path, hash] = address.split('#')
    return localePath({ path: path!, hash: hash ? `#${hash}` : undefined }, language)
  }
}
