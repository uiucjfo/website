import text from '~/data/charter.md?raw'
import { parseCharter } from '~/utils/charter'

/** To publish a new version, replace the text in charter.md and change these lines. */
export const charter = {
  title: 'The Jasmine Field Orchestra Charter',
  version: '1.0.2',
  year: 2026,
  author: 'Tony An',
  ...parseCharter(text),
}
