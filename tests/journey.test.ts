import { describe, expect, it } from 'vitest'
import { type Cue, coverFit, cueAt, poseAt } from '~/utils/journey'

const view = 800
/** Five scenes of different length, one below the other. */
const lengths = [800, 1300, 1000, 1600, 1100]
const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((a, b) => a + b, 0))
const end = lengths.reduce((a, b) => a + b, 0) - view

describe('cueAt', () => {
  it('lights one scene fully while its text fills the window', () => {
    for (const [i, start] of starts.entries()) {
      const middle = start + (lengths[i]! - view) / 2
      expect(cueAt(middle, starts, lengths, view)).toEqual([expect.objectContaining({ index: i, light: 1 })])
    }
  })

  it('is never dark and never doubly lit', () => {
    for (let scroll = -500; scroll <= end + 500; scroll += 3) {
      const lit = cueAt(scroll, starts, lengths, view)
      expect(lit.length).toBeGreaterThanOrEqual(1)
      expect(lit.length).toBeLessThanOrEqual(2)
      expect(lit.reduce((sum, cue) => sum + cue.light, 0)).toBeLessThanOrEqual(1 + 1e-9)
      expect(lit.every(cue => cue.light > 0 && cue.light <= 1)).toBe(true)
    }
  })

  it('goes through darkness between two scenes', () => {
    const lights = Array.from({ length: 400 }, (_, i) => cueAt(starts[2]! - view + i * 2, starts, lengths, view).reduce((sum, cue) => sum + cue.light, 0))
    expect(Math.min(...lights)).toBeLessThan(0.35)
  })

  it('stays on the first and the last scene outside of the journey', () => {
    expect(cueAt(-2000, starts, lengths, view)).toEqual([{ index: 0, progress: 0, light: 1 }])
    expect(cueAt(end + 2000, starts, lengths, view)).toEqual([{ index: 4, progress: 1, light: 1 }])
  })

  it('moves every scene evenly from 0 to 1', () => {
    const seen = new Map<number, number[]>()
    for (let scroll = 0; scroll <= end; scroll++) {
      for (const cue of cueAt(scroll, starts, lengths, view)) seen.set(cue.index, [...(seen.get(cue.index) ?? []), cue.progress])
    }
    expect([...seen.keys()]).toEqual([0, 1, 2, 3, 4])
    for (const values of seen.values()) {
      expect(values[0]).toBeLessThan(0.01)
      expect(values.at(-1)).toBeGreaterThan(0.99)
      expect(values.every((value, i) => i === 0 || (value >= values[i - 1]! && value - values[i - 1]! < 0.01))).toBe(true)
    }
  })

  it('copes with scenes that are shorter than the window', () => {
    const short = [300, 300, 300]
    for (let scroll = -100; scroll < 900; scroll += 10) {
      const lit = cueAt(scroll, [0, 300, 600], short, view)
      expect(lit.length).toBeGreaterThanOrEqual(1)
      expect(lit.length).toBeLessThanOrEqual(2)
    }
  })
})

describe('coverFit', () => {
  it('always covers the window and keeps the focus inside, on every screen', () => {
    for (let screen = 0.4; screen <= 3.6; screen += 0.1) {
      for (const focus of [[0.5, 0.5], [0.05, 0.9], [0.95, 0.1], [0.62, 0.4]] as [number, number][]) {
        const { scale, offset } = coverFit(1.5, screen, focus)
        for (const axis of [0, 1] as const) {
          expect(scale[axis]).toBeLessThan(1)
          expect(offset[axis] - scale[axis] / 2).toBeGreaterThanOrEqual(-1e-9)
          expect(offset[axis] + scale[axis] / 2).toBeLessThanOrEqual(1 + 1e-9)
          expect(Math.abs(focus[axis] - offset[axis])).toBeLessThanOrEqual(scale[axis] / 2 + 1e-9)
        }
        // No distortion: a square on the photograph is a square on the screen.
        expect((scale[0] * 1.5) / scale[1]).toBeCloseTo(screen, 6)
      }
    }
  })
})

describe('poseAt', () => {
  const cue = { from: { x: -0.1, y: 0, z: 0 }, to: { x: 0.1, y: 0.05, z: 0.3 } } as Cue

  it('goes from the first pose to the last', () => {
    expect(poseAt(cue, 0, { x: 0, y: 0 })).toEqual(cue.from)
    expect(poseAt(cue, 1, { x: 0, y: 0 })).toEqual(cue.to)
  })

  it('follows the pointer only a little', () => {
    const { x, y } = poseAt(cue, 0.5, { x: 1, y: -1 })
    const rest = poseAt(cue, 0.5, { x: 0, y: 0 })
    expect(Math.abs(x - rest.x)).toBeLessThan(0.03)
    expect(Math.abs(y - rest.y)).toBeLessThan(0.03)
    expect(x).not.toBe(rest.x)
  })
})
