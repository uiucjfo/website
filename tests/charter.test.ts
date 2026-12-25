import { describe, expect, it } from 'vitest'
import { loadCharter } from '~/data/charter'
import { type Article, type Block, type Item, parseCharter } from '~/utils/charter'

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
    expect(article).toMatchObject({ id: 'article-i', label: 'Article II', title: 'Things & More' })
    expect(article!.sections.map(({ id, number, title, level }) => ({ id, number, title, level }))).toEqual([
      { id: 'section-2-1', number: '2.1', title: 'A Section', level: 2 },
      { id: 'section-2-1-a', number: 'A.', title: 'Sub', level: 3 },
    ])
  })

  it('reads Chinese headings and terms, with the same addresses', () => {
    const [chinese] = parseCharter('# 第二条：组织结构\n\n## 2.1 概述\n* 协作：我们相信。\n* 第一步，调解：先谈。\n* 没有，词条：只是句子。\n').articles
    expect(chinese).toMatchObject({ id: 'article-i', label: '第二条', title: '组织结构', sections: [{ id: 'section-2-1', number: '2.1', title: '概述' }] })
    const list = chinese!.sections[0]!.blocks[0]!
    expect(list.type === 'list' && list.items.map(item => item.term)).toEqual(['协作', '第一步，调解', undefined])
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

describe('the charter', async () => {
  const { articles } = await loadCharter('en')
  const { articles: chinese } = await loadCharter('zh')

  it('has a preamble and ten articles', () => {
    expect(articles.map(article => article.id)).toEqual(['preamble', ...'i ii iii iv v vi vii viii ix x'.split(' ').map(n => `article-${n}`)])
    expect(articles[1]).toMatchObject({ label: 'Article I', title: 'Foundational Principles' })
    expect(chinese[1]).toMatchObject({ label: '第一条', title: '基本原则' })
  })

  it('says who can join', () => {
    expect(JSON.stringify(articles)).toContain('membership in JFO is limited exclusively to currently enrolled students at the University of Illinois Urbana-Champaign')
  })

  it('has no address twice', () => {
    const ids = articles.flatMap(article => [article.id, ...article.sections.map(section => section.id)])
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has the same clauses in Chinese', () => {
    type Shape = { term: boolean, ordered: boolean, items: Shape[] }
    const shapeOf = (item: Item): Shape => ({ term: !!item.term, ordered: item.ordered, items: item.items.map(shapeOf) })
    const blocks = (list: Block[]) => list.map(block => (block.type === 'text' ? 'text' : { ordered: block.ordered, items: block.items.map(shapeOf) }))
    const shape = (all: Article[]) => all.map(({ id, blocks: own, sections }) => ({
      id, blocks: blocks(own), sections: sections.map(section => ({ id: section.id, number: section.number, level: section.level, blocks: blocks(section.blocks) })),
    }))
    expect(shape(chinese)).toEqual(shape(articles))
  })

  it('has the same amounts and percentages in Chinese', () => {
    for (const [i, article] of articles.entries()) {
      const amounts = JSON.stringify(article).match(/(?<=\$)[\d,]+(\.\d+)?|\d+(\.\d+)?%|\d+\.\d+/g) ?? []
      const translated = JSON.stringify(chinese[i]).match(/\d[\d,]*(\.\d+)?%?/g) ?? []
      for (const amount of amounts) expect(translated, article.id).toContain(amount)
    }
  })
})
