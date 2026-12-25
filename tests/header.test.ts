import { describe, expect, it } from 'vitest'
import { followScroll, type HeaderState } from '~/utils/header'

const start: HeaderState = { away: false, solid: false, turn: 0 }
/** Scrolls through these positions and tells what happened at each. */
const scroll = (positions: number[], from = start) => {
  const states: HeaderState[] = []
  let state = from
  for (const now of positions) states.push(state = followScroll(state, now))
  return states
}
const range = (from: number, to: number, step: number) => Array.from({ length: Math.floor(Math.abs(to - from) / step) + 1 }, (_, i) => from + Math.sign(to - from) * i * step)

describe('the header', () => {
  it('leaves on the way down without getting a dark ground first', () => {
    const states = scroll(range(0, 600, 7))
    expect(states.every(state => !state.solid)).toBe(true)
    expect(states.at(-1)!.away).toBe(true)
    // Once it has left, it stays away.
    expect(states.slice(states.findIndex(state => state.away)).every(state => state.away)).toBe(true)
  })

  it('comes back dark on the way up and loses its ground at the top', () => {
    const down = scroll(range(0, 2000, 40)).at(-1)!
    const up = scroll(range(2000, 0, 20), down)
    const back = up.findIndex(state => !state.away)
    expect(up[back]).toMatchObject({ away: false, solid: true })
    expect(up.slice(back).every(state => !state.away)).toBe(true)
    expect(up.at(-1)).toEqual(start)
  })

  it('does not react to a trembling hand', () => {
    const away = scroll(range(0, 1000, 25)).at(-1)!
    expect(scroll([992, 1000, 985, 1004, 978, 1010, 990], away).every(state => state.away)).toBe(true)
    const there = scroll([900], away).at(-1)!
    expect(there.away).toBe(false)
    expect(scroll([908, 900, 915, 902, 925, 905], there).every(state => !state.away)).toBe(true)
  })

  it('is away for somebody who arrives in the middle of a page', () => {
    expect(followScroll(start, 1500).away).toBe(true)
  })

  it('is always there at the top, even when the page bounces', () => {
    for (const now of [0, -40, 12, 80]) expect(followScroll({ away: true, solid: true, turn: 900 }, now)).toMatchObject({ away: false, solid: false })
  })
})
