import { describe, expect, it } from 'vitest'
import { charter } from '~/data/charter'
import { parseCharter } from '~/utils/charter'

describe('parseCharter', () => {
  const [article] = parseCharter(`# Article II: Things & More

First paragraph.

## 2.1 A Section

Before the list:
* Term here: what it means.
* No term, and it says so: a colon late in a sentence that is much too long to be a term is just text.
   * Deeper
      1. One
      2. Two
After the list.

### A. Sub

Text.
`).articles

  it('reads headings with stable addresses', () => {
    expect(article).toMatchObject({ id: 'article-ii', label: 'Article II', title: 'Things & More' })
    expect(article!.sections.map(({ id, number, title, level }) => ({ id, number, title, level }))).toEqual([
      { id: 'section-2-1', number: '2.1', title: 'A Section', level: 2 },
      { id: 'section-2-1-a', number: 'A.', title: 'Sub', level: 3 },
    ])
  })

  it('reads paragraphs and nested lists', () => {
    expect(article!.blocks).toEqual([{ type: 'text', text: 'First paragraph.' }])
    const [before, list, after] = article!.sections[0]!.blocks
    expect(before).toEqual({ type: 'text', text: 'Before the list:' })
    expect(after).toEqual({ type: 'text', text: 'After the list.' })
    if (list!.type !== 'list') throw new Error('no list')
    expect(list!.items[0]).toEqual({ term: 'Term here', text: 'what it means.', items: [], ordered: false })
    expect(list!.items[1]!.term).toBeUndefined()
    expect(list!.items[1]!.items[0]).toMatchObject({ text: 'Deeper', ordered: true })
    expect(list!.items[1]!.items[0]!.items.map(item => item.text)).toEqual(['One', 'Two'])
  })
})

describe('the charter', () => {
  it('is version 1.0.2 with a preamble and ten articles', () => {
    expect(charter.version).toBe('1.0.2')
    expect(charter.articles.map(article => article.id)).toEqual(['preamble', ...'i ii iii iv v vi vii viii ix x'.split(' ').map(n => `article-${n}`)])
  })

  it('says who can join', () => {
    expect(JSON.stringify(charter.articles)).toContain('membership in JFO is limited exclusively to currently enrolled students at the University of Illinois Urbana-Champaign')
  })

  it('has no address twice', () => {
    const ids = charter.articles.flatMap(article => [article.id, ...article.sections.map(section => section.id)])
    expect(new Set(ids).size).toBe(ids.length)
  })
})
