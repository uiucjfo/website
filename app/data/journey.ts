import type { Cue } from '~/utils/journey'

/** The way from the seats to the stage. The texts belong to the page, see app/components/home/HomeStage.vue. */
export const journey = {
  'house': { id: 'house', relief: 0, haze: 0, from: { x: 0, y: 0, z: 0 }, to: { x: 0, y: 0, z: 0 } },
  // Forward over the heads
  'seats': { id: 'seats', photo: 'seats', relief: 0.62, haze: 0.16, from: { x: -0.02, y: 0, z: 0 }, to: { x: 0.03, y: 0.1, z: 0.3 } },
  'symphonic-wide': { id: 'symphonic-wide', photo: 'symphonic-wide', relief: 0.5, haze: 0.5, from: { x: 0.06, y: 0.01, z: 0 }, to: { x: -0.04, y: 0.02, z: 0.24 } },
  'symphonic-close': { id: 'symphonic-close', photo: 'symphonic-close', relief: 0.32, haze: 0.3, from: { x: -0.065, y: 0, z: 0.02 }, to: { x: 0.06, y: 0.01, z: 0.12 } },
  'chinese-orchestra-wide': { id: 'chinese-orchestra-wide', photo: 'chinese-orchestra-wide', relief: 0.5, haze: 0.5, from: { x: -0.06, y: 0.01, z: 0 }, to: { x: 0.05, y: 0.02, z: 0.24 } },
  'chinese-orchestra-close': { id: 'chinese-orchestra-close', photo: 'chinese-orchestra-close', relief: 0.34, haze: 0.2, from: { x: 0.07, y: 0.02, z: 0.01 }, to: { x: -0.06, y: 0, z: 0.12 } },
  'choir-wide': { id: 'choir-wide', photo: 'choir-wide', relief: 0.5, haze: 0.6, from: { x: 0.05, y: 0, z: 0 }, to: { x: -0.04, y: 0.02, z: 0.26 } },
  'choir-close': { id: 'choir-close', photo: 'choir-close', relief: 0.36, haze: 0.4, from: { x: -0.07, y: 0, z: 0 }, to: { x: 0.06, y: 0.01, z: 0.14 } },
  'live-bands-wide': { id: 'live-bands-wide', photo: 'live-bands-wide', relief: 0.6, haze: 0.5, from: { x: 0, y: -0.02, z: 0 }, to: { x: 0.02, y: 0.08, z: 0.3 } },
  'live-bands-close': { id: 'live-bands-close', photo: 'live-bands-close', relief: 0.42, haze: 0.45, from: { x: 0.07, y: 0, z: 0 }, to: { x: -0.06, y: 0.01, z: 0.14 } },
  // Turned around. The camera steps back and makes room
  'view-from-stage': { id: 'view-from-stage', photo: 'view-from-stage', relief: 0.5, haze: 0.5, from: { x: -0.07, y: 0.01, z: 0.16 }, to: { x: 0.07, y: 0, z: 0 } },
} satisfies Record<string, Cue>

export type CueId = keyof typeof journey
