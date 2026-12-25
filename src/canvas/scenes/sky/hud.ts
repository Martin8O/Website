/**
 * The green cockpit HUD — saturated green glyphs over the world: boxed
 * FMS / MACH / ALT on top, a mach tape, the two ROUND DIAL gauges (speed left,
 * altitude right — rings of ticks with a boxed digital readout), pitch-ladder
 * bars around a long horizon line, the flight-path marker, heading + nav
 * readouts, and a target designator that walks from A-A BVR to A-G as a strike
 * beat arrives.
 *
 * PROVENANCE — say this accurately (Martin, 2026-07-17). It is neither of the
 * two things it has been called:
 *   NOT "the L-159's HUD"    — it is not that aircraft's instrument, nor a copy.
 *   NOT "drawn from scratch" — Martin supplied a reference.
 * What it IS: Martin found `local/ode mne/HUD display.jpg` — the closest-looking
 * HUD he could dig up, of UNKNOWN origin and NOT an L-159 — and this cluster was
 * then drawn PROCEDURALLY IN CODE with its layout MODELLED ON that reference.
 * Nothing is traced, no pixels are copied, and the runtime ships no image: it is
 * all lines and text drawn per frame. The glyph vocabulary (boxed FMS/MACH/ALT,
 * mach tape, dial gauges, pitch ladder, flight-path marker) is standard kit on
 * any fighter HUD. What IS true of the L-159: its HUD was green (Martin flew it),
 * which is why the green appears only in the L-159 moments.
 *
 * B2.2: the cluster sits DEAD CENTRE at full intensity — you are looking
 * through the combiner glass, so it owns the middle of the screen from the
 * moment the L-159 unlock powers it up (Martin: no fades, no dimming).
 * Amber stays the site's global HUD through-line; the real L-159's HUD was
 * green, so this green appears only in the L-159 moments.
 */

import { getGlassCanvas, queueGlass, resetGlass } from '../../glass'
import { requestRepaint } from '../../repaint'
import { TAU, clamp01, lerp, rgba, smoothstep } from '../../toolkit'

export const HUD_GREEN = '#5dff6d'

/** The two BVR contacts as ONE function of the story position, shared by
 *  climb and cruise so the hand-over is seamless (both scenes evaluate it at
 *  winStart + tRaw): the frames drift gently — one way, then another, no
 *  wild moves (Martin) — and the ranges run down CONTINUOUSLY from the
 *  moment the HUD lights up with the L-159 (26 %) to the merge before the
 *  helix (38 %); the longer window makes the count visibly slower. */
export function bvrPicture(
  pos: number,
  w: number,
  h: number,
): { target: { x: number; y: number }; target2: { x: number; y: number }; rangeNm: number } {
  const wander = Math.sin(pos * 2.2)
  const wander2 = Math.sin(pos * 3.1 + 1.3)
  return {
    target: { x: w * (0.86 + 0.014 * wander), y: h * (0.33 + 0.01 * wander2) },
    target2: { x: w * (0.9 + 0.011 * wander2), y: h * (0.27 - 0.012 * wander) },
    // Ends on the values the picture used to show at 38 % — the same finale,
    // reached over a much longer run, so the count visibly slows down.
    rangeNm: lerp(26, 7, smoothstep(2.38, 3.42, pos)),
  }
}

export type CockpitHudOptions = {
  w: number
  h: number
  alpha: number
  /** 0 = air-to-air BVR mode → 1 = air-to-ground strike mode. */
  attack: number
  /** Screen point the target designator sits on. */
  target: { x: number; y: number }
  /** A second bracketed contact (his wingman) — same designator frame. */
  target2?: { x: number; y: number }
  rangeNm: number
  mach: number
  altFt: number
  hdg: number
}

/** The HUD raster resolution — shared with the 3D ballet's mid-depth
 *  billboard texture, so the symbology reads IDENTICALLY everywhere. */
export const HUD_TEX_W = 1408

// Off-screen sprites for drawCockpitHudSoft — module-level, reused. TWO
// slots: through the climb→cruise crossfade both scenes draw the shared HUD
// with slightly different pictures in the same frame (differing pos base),
// and a single cached sprite would thrash between them every frame.
type HudSpriteEntry = { canvas: HTMLCanvasElement; key: string; last: number }
const hudSprites: HudSpriteEntry[] = []
let hudSpriteTick = 0

/**
 * The cockpit HUD with the ballet billboard's exact raster character: the
 * symbology is drawn at the fixed HUD_TEX_W resolution and STRETCHED onto
 * the target — the slight raster softness of glass optics (Martin locked
 * that look during the ballet: "temer identicky vjem jako z realneho
 * letadla"), now THE look before, during and after it. Brightness, weight
 * and layout are untouched — everything scales off w/h.
 *
 * The sprite render is MEMOIZED at display granularity: every input is
 * quantized at (or below) the step at which a rendered glyph, box or needle
 * could actually move (rangeNm 0.1 = its toFixed(1) step, altFt/hdg 1 =
 * their integer readouts, mach/attack 1e-3 = imperceptible needle/alpha
 * steps, targets 0.5 sprite px), so parked or slow frames skip the whole
 * shadowBlur vector pass — this used to re-rasterize a multi-megapixel
 * sprite EVERY frame through chapters 02–03. Alpha is applied at blit time,
 * so cross-fades never invalidate the cache. On the cockpit glass the blit is
 * queued (glass.ts), which skips it while neither picture nor alpha changed;
 * on the world canvas it runs every frame.
 */
export function drawCockpitHudSoft(ctx: CanvasRenderingContext2D, o: CockpitHudOptions): void {
  if (o.alpha <= 0.01) return
  const W = HUD_TEX_W
  const H = Math.max(256, Math.round((W * o.h) / o.w))
  const kx = W / o.w
  const ky = H / o.h
  const key =
    `${W}:${H}:${Math.round(o.attack * 1000)}:${Math.round(o.rangeNm * 10)}:` +
    `${Math.round(o.mach * 1000)}:${Math.round(o.altFt)}:${Math.round(o.hdg)}:` +
    `${Math.round(o.target.x * kx * 2)}:${Math.round(o.target.y * ky * 2)}:` +
    (o.target2 ? `${Math.round(o.target2.x * kx * 2)}:${Math.round(o.target2.y * ky * 2)}` : 'n')

  const onGlass = ctx.canvas === getGlassCanvas()

  let entry = hudSprites.find((e) => e.key === key)
  if (!entry) {
    if (hudSprites.length < 2) {
      const fresh: HudSpriteEntry = { canvas: document.createElement('canvas'), key: '', last: 0 }
      // Handed back empty after a GPU reset: draw it, and the glass, again.
      fresh.canvas.addEventListener('contextrestored', () => {
        fresh.key = ''
        resetGlass()
        requestRepaint()
      })
      hudSprites.push(fresh)
      entry = fresh
    } else {
      // Evict the least-recently-used slot.
      entry = hudSprites[0].last <= hudSprites[1].last ? hudSprites[0] : hudSprites[1]
    }
    const c = entry.canvas
    if (c.width !== W || c.height !== H) {
      c.width = W
      c.height = H
    }
    const g = c.getContext('2d')
    if (!g) {
      if (onGlass) queueGlass(`${key}:${o.alpha}`, (glass) => drawCockpitHud(glass, o))
      else drawCockpitHud(ctx, o)
      return
    }
    g.clearRect(0, 0, W, H)
    drawCockpitHud(g, {
      ...o,
      w: W,
      h: H,
      alpha: 1,
      target: { x: o.target.x * kx, y: o.target.y * ky },
      target2: o.target2 ? { x: o.target2.x * kx, y: o.target2.y * ky } : undefined,
    })
    entry.key = key
  }
  entry.last = ++hudSpriteTick
  // Two slots for at most two HUDs a frame: a queued sprite is never reused
  // before the glass is committed.
  const sprite = entry.canvas
  const blit = (target: CanvasRenderingContext2D) => {
    target.save()
    target.globalAlpha = o.alpha
    target.drawImage(sprite, 0, 0, o.w, o.h)
    target.restore()
  }
  if (onGlass) queueGlass(`${key}:${o.alpha}`, blit)
  else blit(ctx)
}

export function drawCockpitHud(ctx: CanvasRenderingContext2D, o: CockpitHudOptions): void {
  if (o.alpha <= 0.01) return
  // Centred on the screen at full strength (Martin's placement) — the pilot's
  // eye position behind the combiner glass, nudged just below mid-screen so
  // the top FMS/MACH/ALT row clears the L-159 riding above it.
  const s = (Math.min(o.w, o.h) / 800) * 0.66
  const cx = o.w * 0.5
  const cy = o.h * 0.515
  const a = o.alpha

  ctx.save()
  ctx.strokeStyle = rgba(HUD_GREEN, a * 0.85)
  ctx.fillStyle = rgba(HUD_GREEN, a * 0.85)
  ctx.lineWidth = Math.max(1, 1.05 * s)
  ctx.shadowColor = rgba(HUD_GREEN, 0.4)
  ctx.shadowBlur = 3.5 * s
  const font = (px: number) => `${Math.max(8, Math.round(px * s))}px "Chakra Petch", ui-monospace, Consolas, monospace`
  ctx.font = font(13)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const boxed = (label: string, x: number, y: number, bw = 68) => {
    ctx.strokeRect(x - (bw / 2) * s, y - 11 * s, bw * s, 22 * s)
    ctx.fillText(label, x, y + 1 * s)
  }

  // --- Top row: FMS / MACH / ALT --------------------------------------------
  const topY = cy - 158 * s
  boxed('FMS', cx - 190 * s, topY)
  boxed('MACH', cx, topY)
  boxed('ALT', cx + 190 * s, topY)
  ctx.font = font(11)
  ctx.fillText('AP1', cx - 190 * s, topY + 22 * s)
  ctx.fillText('AT1', cx - 190 * s, topY + 35 * s)
  ctx.fillText(o.altFt.toFixed(0), cx + 190 * s, topY + 24 * s)

  // Mach tape: ticks around the current value, caret at the centre.
  const tapeY = topY + 30 * s
  ctx.beginPath()
  for (let i = -3; i <= 3; i++) {
    const x = cx + i * 32 * s
    ctx.moveTo(x, tapeY - 4 * s)
    ctx.lineTo(x, tapeY + 4 * s)
  }
  ctx.moveTo(cx - 104 * s, tapeY)
  ctx.lineTo(cx + 104 * s, tapeY)
  ctx.stroke()
  for (let i = -2; i <= 2; i += 2) {
    ctx.fillText((o.mach + i * 0.05).toFixed(2).slice(1), cx + i * 32 * s, tapeY + 13 * s)
  }
  ctx.beginPath()
  ctx.moveTo(cx, tapeY - 11 * s)
  ctx.lineTo(cx - 5 * s, tapeY - 18 * s)
  ctx.lineTo(cx + 5 * s, tapeY - 18 * s)
  ctx.closePath()
  ctx.stroke()

  // --- The round dial gauges (the photo's signature): speed L, altitude R.
  // A needle sweeps with the value so they unmistakably read as instruments.
  const dial = (dx: number, dy: number, main: string, sub: string, frac: number) => {
    const r = 56 * s
    ctx.beginPath()
    for (let i = 0; i < 20; i++) {
      const ang = (i / 20) * TAU - Math.PI / 2
      const inner = i % 5 === 0 ? r - 9 * s : r - 5.5 * s
      ctx.moveTo(dx + Math.cos(ang) * inner, dy + Math.sin(ang) * inner)
      ctx.lineTo(dx + Math.cos(ang) * r, dy + Math.sin(ang) * r)
    }
    ctx.stroke()
    const na = (0.12 + 0.76 * Math.max(0, Math.min(1, frac))) * TAU - Math.PI / 2
    ctx.save()
    ctx.lineWidth = Math.max(1, 1.6 * s)
    ctx.beginPath()
    ctx.moveTo(dx + Math.cos(na) * r * 0.42, dy + Math.sin(na) * r * 0.42)
    ctx.lineTo(dx + Math.cos(na) * (r - 10 * s), dy + Math.sin(na) * (r - 10 * s))
    ctx.stroke()
    ctx.restore()
    ctx.font = font(13)
    boxed(main, dx, dy, main.length > 3 ? 70 : 52)
    ctx.font = font(11)
    ctx.fillText(sub, dx, dy + r * 0.62)
  }
  const dialY = cy - 10 * s
  dial(cx - 190 * s, dialY, o.mach.toFixed(2).slice(1), (o.mach * 661).toFixed(0), (o.mach - 0.5) / 0.5)
  // Right dial = ALT, mirroring the top-right ALT box (same live value).
  dial(cx + 190 * s, dialY, o.altFt.toFixed(0), 'ALT', o.altFt / 30000)
  ctx.font = font(12)
  ctx.fillText(`HDG ${o.hdg.toFixed(0)}`, cx - 190 * s, dialY + 82 * s)

  // --- Right column: nav block ----------------------------------------------
  ctx.textAlign = 'left'
  ctx.font = font(11)
  ctx.fillText('FMS1', cx + 258 * s, dialY - 22 * s)
  ctx.fillText(`${o.rangeNm.toFixed(1)} NM`, cx + 258 * s, dialY - 8 * s)
  ctx.fillText('DTRK 138', cx + 258 * s, dialY + 6 * s)
  ctx.textAlign = 'center'

  // --- Pitch ladder + the long horizon line ---------------------------------
  const horizonLineY = cy + 40 * s
  ctx.beginPath()
  ctx.moveTo(cx - 300 * s, horizonLineY)
  ctx.lineTo(cx - 28 * s, horizonLineY)
  ctx.moveTo(cx + 28 * s, horizonLineY)
  ctx.lineTo(cx + 300 * s, horizonLineY)
  ctx.stroke()
  // +5° bar above, -5° dashed bar below (as in the photo).
  const ladder = (y: number, dashed: boolean, label: string) => {
    ctx.save()
    if (dashed) ctx.setLineDash([9 * s, 6 * s])
    ctx.beginPath()
    ctx.moveTo(cx - 90 * s, y)
    ctx.lineTo(cx - 24 * s, y)
    ctx.moveTo(cx + 24 * s, y)
    ctx.lineTo(cx + 90 * s, y)
    ctx.stroke()
    ctx.restore()
    ctx.font = font(11)
    ctx.fillText(label, cx - 104 * s, y)
    ctx.fillText(label, cx + 104 * s, y)
  }
  ladder(cy - 36 * s, false, '5')
  ladder(cy + 116 * s, true, '5')

  // --- Flight-path marker (circle + wings + fin), just above the horizon ----
  const fpmY = cy + 17 * s
  ctx.beginPath()
  ctx.arc(cx, fpmY, 8 * s, 0, TAU)
  ctx.moveTo(cx - 8 * s, fpmY)
  ctx.lineTo(cx - 22 * s, fpmY)
  ctx.moveTo(cx + 8 * s, fpmY)
  ctx.lineTo(cx + 22 * s, fpmY)
  ctx.moveTo(cx, fpmY - 8 * s)
  ctx.lineTo(cx, fpmY - 17 * s)
  ctx.stroke()

  // Centre vertical reference below (as in the photo's lower stem).
  ctx.beginPath()
  ctx.moveTo(cx, cy + 70 * s)
  ctx.lineTo(cx, cy + 142 * s)
  ctx.stroke()

  // --- Target designators + weapon readout ----------------------------------
  const td = 10 * s
  ctx.strokeRect(o.target.x - td, o.target.y - td, td * 2, td * 2)
  ctx.beginPath()
  ctx.moveTo(o.target.x, o.target.y - td)
  ctx.lineTo(o.target.x, o.target.y - td - 6 * s)
  ctx.stroke()
  ctx.font = font(11)
  ctx.fillText(`${o.rangeNm.toFixed(1)}`, o.target.x, o.target.y + td + 10 * s)
  if (o.target2) {
    ctx.strokeRect(o.target2.x - td, o.target2.y - td, td * 2, td * 2)
    ctx.beginPath()
    ctx.moveTo(o.target2.x, o.target2.y - td)
    ctx.lineTo(o.target2.x, o.target2.y - td - 6 * s)
    ctx.stroke()
    // The wingman trails 1.8 NM further out; both ranges close together.
    ctx.fillText(`${(o.rangeNm + 1.8).toFixed(1)}`, o.target2.x, o.target2.y + td + 10 * s)
  }

  // Mode text walks A-A → A-G with the strike beat.
  ctx.font = font(12)
  ctx.textAlign = 'left'
  const modeX = cx - 300 * s
  const modeY = cy + 102 * s
  const atk = clamp01(o.attack)
  if (atk < 0.5) {
    ctx.globalAlpha = a * lerp(1, 0.2, atk * 2)
    ctx.fillText('A-A  BVR', modeX, modeY)
    ctx.fillText('AIM-9M  RDY', modeX, modeY + 15 * s)
  } else {
    ctx.globalAlpha = a * lerp(0.2, 1, (atk - 0.5) * 2)
    ctx.fillText('A-G  CCIP', modeX, modeY)
    ctx.fillText('GUN  250', modeX, modeY + 15 * s)
  }
  ctx.restore()
}
