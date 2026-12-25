/**
 * The COCKPIT-GLASS channel — a transparent 2D canvas that sits ABOVE the
 * Stage3D layer (and still under every DOM story layer), so cockpit-glass
 * symbology — the green HUD you fly the L-159 behind — renders IN FRONT of
 * the 3D world: the ballet pair corkscrews BEHIND the glass, exactly like a
 * real head-up display.
 *
 * The element is mounted by `<CockpitGlass>` (Story.tsx places it between
 * the 3D stage and the DOM layers — stacking is pure DOM order there), but
 * it is PAINTED by CanvasStage's own render loop: one module-level channel
 * between the two, no React in the hot path (the owned3d idiom).
 *
 * Painting is QUEUED, not immediate: scenes queue what the glass should show
 * this frame and the loop commits it once. An unchanged picture is left alone
 * (no wipe, no full-screen blit), and a glass with nothing on it is hidden,
 * so the compositor never blends an empty full-screen layer over the chapters
 * that have no HUD.
 */

type GlassPaint = { signature: string; paint: (ctx: CanvasRenderingContext2D) => void }

let glassEl: HTMLCanvasElement | null = null

export function setGlassCanvas(el: HTMLCanvasElement | null): void {
  glassEl = el
}

export function getGlassCanvas(): HTMLCanvasElement | null {
  return glassEl
}

const queue: GlassPaint[] = []
/** What the glass shows now; null = unknown (new or resized), '' = nothing. */
let shown: string | null = null

/** Queues one picture for this frame. `signature` must change whenever the
 *  painted result would. */
export function queueGlass(signature: string, paint: GlassPaint['paint']): void {
  queue.push({ signature, paint })
}

/** Forgets what the glass shows: its element is new or its size changed. */
export function resetGlass(): void {
  shown = null
}

/** Starts a frame: drops anything an interrupted frame left queued. */
export function beginGlass(): void {
  queue.length = 0
}

/** Brings the glass in line with this frame's queue, and empties the queue. */
export function commitGlass(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const signature = queue.map((q) => q.signature).join('|')
  if (signature !== shown) {
    ctx.clearRect(0, 0, w, h)
    for (const q of queue) q.paint(ctx)
    ctx.canvas.style.visibility = signature === '' ? 'hidden' : ''
    shown = signature
  }
  queue.length = 0
}
