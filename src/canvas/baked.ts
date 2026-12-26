/**
 * Baked pictures: parts of a scene that never move are painted once, at the
 * canvas's own device pixels, and laid down as an image from then on. A
 * detailed silhouette (a few hundred points, or a whole crowd in one path) is
 * expensive to fill every frame and costs next to nothing to blit.
 *
 * `drawBaked` aligns the bake to device pixels and paints it at full strength; the
 * scene's cross-fade alpha is applied at blit time, so a fade never re-bakes
 * and the part dissolves as one image. A scene that follows scroll alone may
 * also be baked while the scroll rests, its fade included, and released after.
 */

import { requestRepaint } from './repaint'

type Bake = { canvas: HTMLCanvasElement; g: CanvasRenderingContext2D; key: string; used: number }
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

/** Frees the memory of a bake that is not needed for now. */
export function releaseBake(id: string): void {
  const bake = bakes.get(id)
  if (!bake || bake.key === '') return
  bake.key = ''
  bake.canvas.width = 0
}

/** Frees the bakes whose id starts with `prefix` and that nothing has drawn for
 *  `idle` ms. Each is painted again on its next use. */
export function releaseUnused(prefix: string, idle: number): void {
  const since = performance.now() - idle
  for (const [id, bake] of bakes) {
    if (bake.used > since || bake.canvas.width === 0 || !id.startsWith(prefix)) continue
    bake.key = ''
    bake.canvas.width = 0
  }
}

/**
 * The kept picture `id`, `cw` × `ch` device pixels, painted by `paint` (from a
 * clear canvas in its default state) only when `key` or the size changed, or
 * its pixels were lost. Placing it, and at what density, is up to the caller.
 * Null when no canvas can be had.
 */
export function bakedCanvas(
  id: string,
  key: string,
  cw: number,
  ch: number,
  paint: (g: CanvasRenderingContext2D) => void,
): HTMLCanvasElement | null {
  let bake = bakes.get(id)
  if (!bake) {
    const kept = keptCanvas(() => {
      fresh.key = ''
    })
    if (!kept) return null
    const fresh: Bake = { ...kept, key: '', used: 0 }
    bakes.set(id, fresh)
    bake = fresh
  }
  bake.used = performance.now()
  const full = `${key}:${cw}:${ch}`
  if (bake.key !== full) {
    bake.key = full
    // Assigning the size also clears the canvas and resets its state.
    bake.canvas.width = cw
    bake.canvas.height = ch
    paint(bake.g)
  }
  return bake.canvas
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
  const canvas = bakedCanvas(id, `${key}:${scale}:${x0}:${y0}`, cw, ch, (g) => {
    g.setTransform(scale, 0, 0, scale, -x0, -y0)
    paint(g)
  })
  if (!canvas) {
    paint(ctx)
    return
  }
  ctx.save()
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.globalAlpha = Math.min(1, alpha)
  ctx.drawImage(canvas, x0, y0)
  ctx.restore()
}
