import manifest from '~/data/media.json'
import type { Text } from '~/utils/language'

/** One photograph, prepared by scripts/media.mjs. */
export interface Media {
  width: number
  height: number
  /** Widths in which the photograph exists, in pixels. */
  widths: number[]
  /** The point that stays visible when the photograph is cropped. */
  focus: number[]
  /** Average color, shown while the photograph loads. */
  color: string
  alt: Text
  /** Has a depth map and can be shown as a 3D scene. */
  depth?: boolean
}

export const media: Record<string, Media> = manifest

export function photo(id: string): Media {
  const found = media[id]
  if (!found) throw new Error(`There is no photograph "${id}" in app/data/media.json`)
  return found
}
