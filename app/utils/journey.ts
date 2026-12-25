/** Where the camera stands. All values are fractions of its distance to the photograph. */
export interface Pose {
  /** To the right. */
  x: number
  /** Up. */
  y: number
  /** Forward. */
  z: number
}

export interface Cue {
  id: string
  /** Photograph in media.json. Scenes without one are drawn by the page itself, like the film. */
  photo?: string
  /** Where the camera starts and where it ends. */
  from: Pose
  to: Pose
  /** How deep the photograph gets. 0 is flat, 0.5 a lot. */
  relief: number
  /** How much smoke hangs in the light, 0..1. */
  haze: number
}

export interface LitCue {
  index: number
  /** How far the scene has gone, 0..1. */
  progress: number
  /** Brightness, 0..1. */
  light: number
}

const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t)
const smooth = (from: number, to: number, value: number) => {
  const t = clamp01((value - from) / (to - from))
  return t * t * (3 - 2 * t)
}

/*
 * The edge between two scenes comes in at the bottom of the window and leaves at the top. These are the points on its
 * way, as fractions of the window, at which the old light goes down and the new one comes up. In between it is nearly
 * dark, like between two numbers of a concert.
 */
const DOWN = [0.18, 0.56] as const
const UP = [0.5, 0.88] as const

/** The scenes that are lit when the top of the window is `scroll` pixels below the start of the journey. */
export function cueAt(scroll: number, starts: number[], lengths: number[], view: number): LitCue[] {
  const last = starts.length - 1
  const lit: LitCue[] = []
  for (let index = 0; index <= last; index++) {
    const start = starts[index]!
    const next = start + lengths[index]!
    const on = index === 0 ? 0 : start - view * (1 - UP[0])
    const off = index === last ? next - view : next - view * (1 - DOWN[1])
    const up = index === 0 ? 1 : smooth(start - view * (1 - UP[0]), start - view * (1 - UP[1]), scroll)
    const down = index === last ? 0 : smooth(next - view * (1 - DOWN[0]), next - view * (1 - DOWN[1]), scroll)
    const light = up * (1 - down)
    if (light > 0) lit.push({ index, progress: clamp01((scroll - on) / Math.max(1, off - on)), light })
  }
  // Scenes that are shorter than the window can meet three at a time.
  return lit.sort((a, b) => b.light - a.light).slice(0, 2).sort((a, b) => a.index - b.index)
}

/** How far the pointer moves the camera. */
const POINTER = { x: 0.022, y: 0.014 }

export function poseAt(cue: Cue, progress: number, pointer: { x: number, y: number }): Pose {
  const mix = (axis: keyof Pose) => cue.from[axis] + (cue.to[axis] - cue.from[axis]) * progress
  return { x: mix('x') + pointer.x * POINTER.x, y: mix('y') + pointer.y * POINTER.y, z: mix('z') }
}

/** A little of the photograph stays outside of the window, so that the camera has room to move. See `.full-photo` in main.css. */
const ROOM = 0.93

/**
 * The part of a photograph that fills a window, as fractions of its width and height. `photo` and `view` are width
 * divided by height, `focus` works like object-position. The same as `object-fit: cover` in a slightly larger box.
 */
export function coverFit(photo: number, view: number, focus: [number, number]) {
  const cover: [number, number] = view > photo ? [1, photo / view] : [view / photo, 1]
  const scale: [number, number] = [cover[0] * ROOM, cover[1] * ROOM]
  const offset: [number, number] = [cover[0] / 2 + focus[0] * (1 - cover[0]), cover[1] / 2 + focus[1] * (1 - cover[1])]
  return { scale, offset }
}
