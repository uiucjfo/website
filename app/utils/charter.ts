/*
 * Reads app/data/charter.md, which is the text of the charter with a few marks:
 *
 *   # Article I: Title      ## 1.1 Section      ### A. Part of a section
 *   * item                  1. numbered item    three more spaces for an item inside of an item
 *
 * Everything else is a paragraph.
 */

export interface Item {
  /** The words before the colon, if the item explains something. */
  term?: string
  text: string
  items: Item[]
  /** Whether the items inside are numbered. */
  ordered: boolean
}

export type Block = { type: 'text', text: string } | { type: 'list', ordered: boolean, items: Item[] }

export interface Section {
  id: string
  number: string
  title: string
  level: 2 | 3
  blocks: Block[]
}

export interface Article {
  id: string
  /** Article I, or nothing for the preamble. */
  label?: string
  title: string
  blocks: Block[]
  sections: Section[]
}

/** "Passion: We are ..." and "Step 1: Informal Resolution: Members ...". Beginnings with a comma are sentences. */
const TERM = /^((?:Step \d+: )?[A-Z][^:,.]{1,64}): (.+)$/

export function parseCharter(source: string): { articles: Article[] } {
  const articles: Article[] = []
  let blocks: Block[] = []
  let section = ''

  for (const line of source.split('\n')) {
    if (!line.trim()) continue

    const heading = /^(#{1,3}) (.+)$/.exec(line)
    if (heading) {
      const [, marks, text] = heading as unknown as [string, string, string]
      blocks = []
      if (marks === '#') {
        const numbered = /^(Article ([IVX]+)): (.+)$/.exec(text)
        articles.push(numbered
          ? { id: `article-${numbered[2]!.toLowerCase()}`, label: numbered[1], title: numbered[3]!, blocks, sections: [] }
          : { id: text.toLowerCase(), title: text, blocks, sections: [] })
      }
      else {
        const [, number, title] = /^(\S+) (.+)$/.exec(text) as unknown as [string, string, string]
        if (marks === '##') section = `section-${number.replace('.', '-')}`
        const id = marks === '##' ? section : `${section}-${number.replace('.', '').toLowerCase()}`
        articles.at(-1)!.sections.push({ id, number, title, level: marks === '##' ? 2 : 3, blocks })
      }
      continue
    }

    const bullet = /^( *)(\*|\d+\.) (.+)$/.exec(line)
    if (!bullet) {
      blocks.push({ type: 'text', text: line.trim() })
      continue
    }

    const [, indent, mark, text] = bullet as unknown as [string, string, string, string]
    const ordered = mark !== '*'
    const term = TERM.exec(text)
    const item: Item = term ? { term: term[1], text: term[2]!, items: [], ordered: false } : { text, items: [], ordered: false }

    let list = blocks.at(-1)
    if (list?.type !== 'list') blocks.push(list = { type: 'list', ordered, items: [] })
    let parent: { items: Item[], ordered: boolean } = list
    for (let depth = Math.floor(indent.length / 3); depth > 0 && parent.items.length; depth--) parent = parent.items.at(-1)!
    if (!parent.items.length) parent.ordered = ordered
    parent.items.push(item)
  }
  return { articles }
}
