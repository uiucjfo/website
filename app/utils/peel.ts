/*
 * The poster wall. The section is `steps` heights of the window longer than the window itself. Within one step a poster
 * hangs still for a moment, then it is torn off from below, and the text beside it changes.
 */

const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t)
const smooth = (t: number) => { const c = clamp01(t); return c * c * (3 - 2 * c) }

/** Part of a step in which the poster hangs still. */
const STILL = 0.3

/** How far poster `index` is torn off, 0..1, when `steps` posters are behind us (a fraction while one is torn). */
export const peelAt = (index: number, steps: number) => smooth((steps - index - STILL) / (1 - STILL))

/** How visible text `index` is. One goes before the next one comes. `last` stays. */
export function textAt(index: number, steps: number, last: number) {
  const comes = index === 0 ? 1 : smooth((steps - index + 0.38) / 0.3)
  const goes = index === last ? 0 : smooth((steps - index - 0.3) / 0.3)
  return comes * (1 - goes)
}
