import { describe, expect, it } from 'vitest'
import { peelAt, textAt } from '~/utils/peel'

describe('the poster wall', () => {
  it('tears one poster after the other', () => {
    for (let steps = 0; steps <= 6; steps += 0.01) {
      const torn = Array.from({ length: 6 }, (_, i) => peelAt(i, steps))
      expect(torn.filter(t => t > 0 && t < 1).length).toBeLessThanOrEqual(1)
      expect([...torn].sort((a, b) => b - a)).toEqual(torn)
    }
    expect(peelAt(0, 0)).toBe(0)
    expect(peelAt(5, 6)).toBe(1)
  })

  it('lets every poster hang still for a moment', () => {
    for (let i = 0; i < 6; i++) expect(peelAt(i, i + 0.25)).toBe(0)
  })

  it('shows one text at a time, fully while its poster hangs still', () => {
    for (let i = 0; i <= 6; i++) expect(textAt(i, i + 0.1, 6)).toBe(1)
    for (let steps = 0; steps <= 6; steps += 0.01) {
      const texts = Array.from({ length: 7 }, (_, i) => textAt(i, steps, 6))
      expect(texts.filter(t => t > 0).length).toBeLessThanOrEqual(1)
    }
    expect(textAt(6, 6, 6)).toBe(1)
  })
})
