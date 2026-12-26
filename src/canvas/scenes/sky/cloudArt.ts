/**
 * The cloud pictures: small volumes of cloud lit through their own mass,
 * rendered offline into one sheet (./img/clouds.webp). Its colour is light
 * (black = the cloud's shade, white = its sunlit side), its alpha is cover, so
 * each scene tints the same clouds with its own two colours.
 */

import cloudsUrl from '../img/clouds.webp'
import { bakedCanvas, releaseUnused } from '../../baked'
import { requestRepaint } from '../../repaint'
import { hexToRgb, mixHex } from '../../toolkit'

type Frame = readonly [x: number, y: number, w: number, h: number]

const SHEET = {
  /** Heaped tops seen from above; the foot dissolves into the row below. */
  sea: [[4, 4, 487, 215], [495, 4, 503, 215], [1002, 4, 502, 223], [1508, 4, 480, 187]],
  /** Fair-weather cumulus with a flat base. */
  fair: [[4, 231, 349, 170], [357, 231, 352, 149], [713, 231, 278, 118]],
  /** Low torn shreds. */
  scrap: [[995, 231, 342, 71], [1341, 231, 365, 61], [995, 306, 377, 56], [1376, 306, 281, 62]],
  /** Tall heaps for the far horizon. */
  tower: [[4, 405, 478, 261], [486, 405, 456, 224], [946, 405, 469, 207]],
  /** A seamless patch of an overcast's underside. */
  ceiling: [[1421, 405, 512, 256]],
} as const satisfies Record<string, readonly Frame[]>

export type CloudKind = keyof typeof SHEET

let sheet: HTMLImageElement | null = null
if (typeof Image !== 'undefined') {
  const img = new Image()
  img.fetchPriority = 'low' // the opening scene comes first
  img.src = cloudsUrl
  img.decode().then(
    () => {
      sheet = img
      requestRepaint()
    },
    () => {}, // The soft puffs stay in its place.
  )
}

export type CloudSheet = {
  canvas: HTMLCanvasElement
  frames: readonly Frame[]
  /** The group's corner in the sheet, and this canvas's scale against it. */
  x0: number
  y0: number
  scale: number
}

const channels = (color: string) => {
  const c = hexToRgb(color)
  return [c.r, c.g, c.b]
}

/**
 * The clouds of one kind in the colours `lit` and `shade` (`lit` the lighter in
 * every channel), kept under `id` until the colours or `scale`
 * change. Null until the picture has arrived.
 */
export function cloudSheet(
  id: string,
  kind: CloudKind,
  lit: string,
  shade: string,
  scale = 1,
): CloudSheet | null {
  const source = sheet
  if (!source) return null
  const frames: readonly Frame[] = SHEET[kind]
  const x0 = Math.min(...frames.map((f) => f[0]))
  const y0 = Math.min(...frames.map((f) => f[1]))
  const gw = Math.max(...frames.map((f) => f[0] + f[2])) - x0
  const gh = Math.max(...frames.map((f) => f[1] + f[3])) - y0
  const canvas = bakedCanvas(
    `cloud-${id}`,
    `${lit}:${shade}`,
    Math.ceil(gw * scale),
    Math.ceil(gh * scale),
    (g) => {
      const [s, l] = [channels(shade), channels(lit)]
      const cw = gw * scale
      const ch = gh * scale
      const fill = (op: GlobalCompositeOperation, color: string) => {
        g.globalCompositeOperation = op
        g.fillStyle = color
        g.fillRect(0, 0, Math.ceil(cw), Math.ceil(ch))
      }
      g.imageSmoothingQuality = 'high'
      // colour = shade + light · (lit − shade), then the cloud's own cover.
      fill('source-over', '#808080')
      g.drawImage(source, x0, y0, gw, gh, 0, 0, cw, ch)
      fill('multiply', `rgb(${l.map((v, i) => Math.max(0, v - s[i])).join(',')})`)
      fill('lighter', shade)
      g.globalCompositeOperation = 'destination-in'
      g.drawImage(source, x0, y0, gw, gh, 0, 0, cw, ch)
    },
  )
  return canvas && { canvas, frames, x0, y0, scale }
}

/** The tinted sheets take tens of megabytes: call now and then to free those of
 *  the scenes left behind. */
export function releaseClouds(): void {
  releaseUnused('cloud-', 15000)
}

/** `mixHex` in `steps` steps: colours that follow scroll re-tint a sheet only
 *  when they have visibly moved. */
export function mixSteps(a: string, b: string, k: number, steps = 12): string {
  return mixHex(a, b, Math.round(k * steps) / steps)
}

/** One cloud, `width` wide, standing on `foot` with its middle at `x`.
 *  Multiplies the current alpha. */
export function drawCloud(
  ctx: CanvasRenderingContext2D,
  s: CloudSheet,
  index: number,
  x: number,
  foot: number,
  width: number,
  mirror = false,
): void {
  const f = s.frames[index % s.frames.length]
  const height = (width * f[3]) / f[2]
  const sx = (f[0] - s.x0) * s.scale
  const sy = (f[1] - s.y0) * s.scale
  if (!mirror) {
    ctx.drawImage(s.canvas, sx, sy, f[2] * s.scale, f[3] * s.scale, x - width / 2, foot - height, width, height)
    return
  }
  ctx.save()
  ctx.translate(x, 0)
  ctx.scale(-1, 1)
  ctx.drawImage(s.canvas, sx, sy, f[2] * s.scale, f[3] * s.scale, -width / 2, foot - height, width, height)
  ctx.restore()
}
