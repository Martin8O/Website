/**
 * Baked pictures: parts of a scene that never move are painted once, at the
 * canvas's own device pixels, and laid down as an image from then on. A
 * detailed silhouette (a few hundred points, or a whole crowd in one path) is
 * expensive to fill every frame and costs next to nothing to blit.
 *
 * The bake is aligned to device pixels and painted at full strength; the
 * scene's cross-fade alpha is applied at blit time, so a fade never re-bakes
 * and the part dissolves as one image.
 */

import { requestRepaint } from './repaint'

type Bake = { canvas: HTMLCanvasElement; g: CanvasRenderingContext2D; key: string }
const bakes = new Map<string, Bake>()

/** A 2D canvas for keeping a picture. `onLost` runs when the browser hands it
 *  back empty (GPU reset), so its owner paints it again; the loop is asked for
 *  a frame, because a parked reduced-motion visitor would keep the hole. */
export function keptCanvas(
  onLost: () => void,
): { canvas: HTMLCanvasElement; g: CanvasRenderingContext2D } | null {
  if (typeof document === 'undefined') return null
  const canvas = document.createElement('canvas')
  const g = canvas.getContext('2d')
  if (!g) return null
  canvas.addEventListener('contextrestored', () => {
    onLost()
    requestRepaint()
  })
  return { canvas, g }
}

/** Paints every bake again on its next use. */
export function forgetBakes(): void {
  for (const bake of bakes.values()) bake.key = ''
}

/**
 * Draws `paint`'s picture inside the CSS-px rect (x, y, w, h) at `alpha`,
 * painting it only when `key`, the rect or the pixel density changed. `key`
 * must name every input of `paint` that the rect does not already cover.
 * `ctx` must carry the plain density scale (no translate or rotate).
 */
export function drawBaked(
  ctx: CanvasRenderingContext2D,
  id: string,
  key: string,
  x: number,
  y: number,
  w: number,
  h: number,
  alpha: number,
  paint: (g: CanvasRenderingContext2D) => void,
): void {
  if (alpha <= 0) return
  const scale = ctx.getTransform().a
  const x0 = Math.floor(x * scale)
  const y0 = Math.floor(y * scale)
  const cw = Math.ceil((x + w) * scale) - x0
  const ch = Math.ceil((y + h) * scale) - y0
  if (cw <= 0 || ch <= 0) return
  const full = `${key}:${scale}:${x0}:${y0}:${cw}:${ch}`
  let bake = bakes.get(id)
  if (!bake) {
    const kept = keptCanvas(() => {
      fresh.key = ''
    })
    if (!kept) {
      paint(ctx)
      return
    }
    const fresh: Bake = { ...kept, key: '' }
    bakes.set(id, fresh)
    bake = fresh
  }
  if (bake.key !== full) {
    bake.key = full
    // Assigning the size also clears the canvas and resets its state.
    bake.canvas.width = cw
    bake.canvas.height = ch
    bake.g.setTransform(scale, 0, 0, scale, -x0, -y0)
    paint(bake.g)
  }
  ctx.save()
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.globalAlpha = Math.min(1, alpha)
  ctx.drawImage(bake.canvas, x0, y0)
  ctx.restore()
}
