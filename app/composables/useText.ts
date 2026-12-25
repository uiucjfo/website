import type { Language, Text } from '~/utils/language'

/** Picks the language of the page from a text that exists in both. */
export function useText() {
  const { locale } = useI18n()
  return (text: Text) => text[locale.value as Language]
}
