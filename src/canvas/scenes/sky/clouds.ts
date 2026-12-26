/**
 * Cloud rendering for the SKY family: a perspective cloud SEA (the emotional
 * stage of the pilot arc), a flat overhead DECK (what the climb punches
 * through) and single clouds, all laid down from the pictures in ./cloudArt.
 * The soft "puff" — a radial-gradient sprite built once per colour and drawn
 * scaled — stays for smoke, mist and dust, and stands in for the clouds until
 * the pictures arrive.
 *
 * Alpha convention: as in the toolkit, alphas are FINAL values. `drawPuff`
 * writes `globalAlpha` without save/restore for speed — callers wrap a batch
 * in save/restore (the sea/deck helpers here already do).
 */

import { CHAPTERS } from '../../../data/chapters'
import { cardOpacityWindowed } from '../../../timeline'
import { beginSoftLayer, commitSoftLayer, fillVerticalGradient, hash1, mixHex, rgba, smoothstep } from '../../toolkit'
import { cloudSheet, drawCloud, type CloudKind } from './cloudArt'

const SPRITE_R = 64
const spriteCache = new Map<string, HTMLCanvasElement>()

/** Scenes pass continuously-mixed colours (scroll-driven palettes, per-puff
 *  sun proximity), so the cache key MUST be quantized — otherwise every frame
 *  mints new sprites and the cache grows without bound. 12-step channels are
 *  invisible at puff alphas; the cap is a belt-and-braces backstop. */
const CACHE_CAP = 384

function puffSprite(color: string): HTMLCanvasElement {
  let r = 0
  let g = 0
  let b = 0
  if (color[0] === '#') {
    let s = color.slice(1)
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2]
    const n = parseInt(s, 16)
    r = (n >> 16) & 255
    g = (n >> 8) & 255
    b = n & 255
  } else {
    const m = /(\d+)\D+(\d+)\D+(\d+)/.exec(color)
    if (m) {
      r = +m[1]
      g = +m[2]
      b = +m[3]
    }
  }
  const q = (v: number) => Math.min(255, Math.round(v / 8) * 8)
  r = q(r)
  g = q(g)
  b = q(b)
  // Rounding channels independently can nudge green above the others and
  // tint a grey cloud sage (seen live). Nothing in the sky family is ever
  // legitimately green — clamp it to the other channels.
  g = Math.min(g, Math.max(r, b))
  const key = `${r},${g},${b}`
  const cached = spriteCache.get(key)
  if (cached) return cached
  if (spriteCache.size >= CACHE_CAP) spriteCache.clear()
  const c = document.createElement('canvas')
  c.width = c.height = SPRITE_R * 2
  const g2 = c.getContext('2d')
  if (!g2) return c
  const grad = g2.createRadialGradient(SPRITE_R, SPRITE_R, 0, SPRITE_R, SPRITE_R, SPRITE_R)
  grad.addColorStop(0, `rgba(${r},${g},${b},1)`)
  grad.addColorStop(0.55, `rgba(${r},${g},${b},0.55)`)
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`)
  g2.fillStyle = grad
  g2.fillRect(0, 0, SPRITE_R * 2, SPRITE_R * 2)
  spriteCache.set(key, c)
  return c
}

/** One soft puff. `sx` stretches horizontally (stratus bars, smoke smears).
 *  Sets `globalAlpha` — wrap batches in save/restore. */
export function drawPuff(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  alpha: number,
  sx = 1,
): void {
  if (alpha <= 0.004 || r <= 0.5) return
  ctx.globalAlpha = alpha
  ctx.drawImage(puffSprite(color), x - r * sx, y - r, r * 2 * sx, r * 2)
}

/** A cloud of a few puffs, for the moments before the pictures arrive. */
function drawPuffCloud(
  ctx: CanvasRenderingContext2D, x: number, foot: number, width: number, lit: string, shade: string, alpha: number,
): void {
  const r = width * 0.27
  const y = foot - r * 0.8
  drawPuff(ctx, x, y + r * 0.35, r * 1.05, shade, alpha * 0.5)
  drawPuff(ctx, x - r * 0.5, y + r * 0.12, r * 0.6, lit, alpha * 0.85)
  drawPuff(ctx, x + r * 0.45, y + r * 0.15, r * 0.55, lit, alpha * 0.8)
  drawPuff(ctx, x, y, r * 0.72, lit, alpha * 0.95)
}

export type Cloud = { x: number; foot: number; width: number; index: number; mirror?: boolean; alpha: number }

/** Clouds of one kind and colour, kept under `id` (see `cloudSheet`). */
export function drawClouds(
  ctx: CanvasRenderingContext2D, id: string, kind: CloudKind, lit: string, shade: string, clouds: readonly Cloud[],
): void {
  const art = cloudSheet(id, kind, lit, shade)
  ctx.save()
  for (const c of clouds) {
    if (c.alpha <= 0.004) continue
    if (!art) {
      drawPuffCloud(ctx, c.x, c.foot, c.width, lit, shade, c.alpha)
      continue
    }
    ctx.globalAlpha = c.alpha
    drawCloud(ctx, art, c.index, c.x, c.foot, c.width, c.mirror)
  }
  ctx.restore()
}

const TAU = Math.PI * 2
const wrap = (v: number, span: number) => ((v % span) + span) % span

/** Three far towers standing on the sea's horizon — scale for the vastness.
 *  The climb and the cruise share them, on one `clock`. */
export function drawFarTowers(
  ctx: CanvasRenderingContext2D, w: number, h: number, horizonY: number, clock: number, alpha: number,
): void {
  const clouds: Cloud[] = []
  for (let i = 0; i < 3; i++) {
    const width = Math.min(h, w * 1.1) * (0.17 + hash1(152 + i * 17) * 0.17)
    const u = wrap(0.12 + i * 0.36 + hash1(140 + i * 31) * 0.14 - clock * 0.3, 1)
    const x = u * (w + width * 2) - width
    // Thinner in the middle, behind the head-up display.
    const thin = 1 - 0.6 * Math.exp(-Math.pow((x / w - 0.55) / 0.13, 2))
    clouds.push({ x, foot: horizonY + h * 0.012, width, index: i, alpha: alpha * 0.9 * thin })
  }
  drawClouds(ctx, 'towers', 'tower', '#e3eef9', '#9dbede', clouds)
}

// ---------------------------------------------------------------------------
// The cumulus sea — rows of heaped clouds in perspective
// ---------------------------------------------------------------------------

export type CloudSeaOptions = {
  w: number
  h: number
  /** The sea's visual horizon; the rows fill from here to the bottom. */
  horizonY: number
  /** Sun-lit crest colour / shadow between crests / distance-haze colour. */
  lit: string
  shade: string
  haze: string
  alpha: number
  /** Scroll — the sea streams past (near rows fastest: perspective). */
  t: number
  time: number
  /** Sun azimuth in px — crests brighten toward it. */
  sunX: number
  seed?: number
  /** How strongly scroll streams the sea horizontally (default gentle 0.055;
   *  scenes where scroll IS the forward motion pass much more). */
  drift?: number
  /** How present (0..1) the chapter text and the head-up display over the sea
   *  are: the shadow behind each must never show without it. A narrow or upright
   *  screen shades the whole band under its centred text instead. */
  behind: { text: number; hud: number }
}

const SEA_SHADOW = '#4a76ab'

const CRUISE = CHAPTERS.findIndex((c) => c.sky === 'cruise')
const { cardFull: CARD = [-0.5, 0.5], cardEase: CARD_EASE } = CHAPTERS[CRUISE]

/** The presence behind the text of "Above the clouds" at story position `pos`:
 *  it eases in once the text stands, and is never stronger than the text. */
export function behindCruiseText(pos: number): number {
  return cardOpacityWindowed(pos, CRUISE, CARD, CARD_EASE) * smoothstep(CARD[0], CARD[0] + 0.06, pos - CRUISE)
}

/** How far the L-39 has become the L-159 at the climb's clock `t`; `m` re-times
 *  that story while the 3D heroes fly it. The head-up display comes on at 0.2. */
export function toL159At(t: number, m: (x: number) => number): number {
  return smoothstep(m(0.8), m(0.88), t)
}

/** The presence behind the head-up display. The climb and the cruise both read it
 *  from the climb's clock, so the sea does not darken at the cut between them. */
export function behindHud(t: number, m: (x: number) => number): number {
  return smoothstep(0.2, 1, toL159At(t, m))
}

const SEA_ROWS = 9

type SeaColors = Pick<CloudSeaOptions, 'lit' | 'shade' | 'haze'>

/** Row `i` of the sea (0 the farthest) on a screen `h` high: its size, its colours
 *  and its clouds in two tints, away from the sun and in full light toward it. */
function seaRow(i: number, h: number, density: number, o: SeaColors) {
  const d = (i + 1) / SEA_ROWS // 0+ at the horizon → 1 nearest
  const depth = Math.pow(d, 1.7)
  const r = (0.022 + 0.13 * depth) * h
  const width = r * 3.5
  // Far rows dissolve into the haze.
  const hazeMix = Math.pow(1 - d, 1.5) * 0.75
  const shade = mixHex(o.shade, o.haze, hazeMix)
  const dimLit = mixHex(mixHex(o.shade, o.lit, 0.8), o.haze, hazeMix)
  const sunLit = mixHex(o.lit, o.haze, hazeMix * 0.7)
  const scale = Math.min(1, Math.ceil((width * 1.35 * density) / 500 / 0.125) * 0.125)
  const dim = cloudSheet(`sea-${i}`, 'sea', dimLit, shade, scale)
  const sun = cloudSheet(`sea-${i}-sun`, 'sea', sunLit, mixHex(shade, sunLit, 0.22), scale)
  return { depth, r, width, shade, dimLit, sunLit, dim, sun }
}

/** The sea's colours by day, one set for the climb and the cruise: the cut
 *  between them must not show. */
export const DAY_SEA: SeaColors = { lit: '#ffffff', shade: '#8ea9c9', haze: '#e4edf6' }

let warmed = 0

/** Tints one row of the sea ahead of its use: on the frames the climb's white-out
 *  covers, and in the desert on the way back to the cruise. Otherwise the first
 *  frame over the sea would have to tint them all. */
export function warmCloudSea(ctx: CanvasRenderingContext2D, h: number, colors: SeaColors): void {
  seaRow(warmed++ % SEA_ROWS, h, ctx.getTransform().a, colors)
}

export function drawCloudSea(ctx: CanvasRenderingContext2D, o: CloudSeaOptions): void {
  if (o.alpha <= 0.004) return
  const seed = o.seed ?? 0
  const seaH = o.h - o.horizonY
  if (seaH <= 0) return

  // A bright haze wall sitting on the horizon, so the sea reads as endless.
  fillVerticalGradient(
    ctx,
    0,
    o.horizonY - seaH * 0.08,
    o.w,
    seaH * 0.34,
    [
      [0, rgba(o.haze, 0)],
      [0.4, rgba(o.haze, 0.55)],
      [1, rgba(o.haze, 0)],
    ],
    o.alpha,
  )

  // The layer under the heaps: pale and bluish, so a gap between two clouds
  // looks down on more cloud.
  fillVerticalGradient(
    ctx, 0, o.horizonY, o.w, seaH,
    [
      [0, rgba(o.haze, 0)],
      [0.05, rgba(o.haze, 0.9)],
      [0.25, rgba(mixHex(o.shade, o.haze, 0.62), 0.9)],
      [1, rgba(mixHex(o.shade, o.haze, 0.3), 0.95)],
    ],
    o.alpha,
  )

  const density = ctx.getTransform().a
  ctx.save()
  for (let i = 0; i < SEA_ROWS; i++) {
    const { depth, r, width, shade, dimLit, sunLit, dim, sun } = seaRow(i, o.h, density, o)
    // The farthest rows stand up from the horizon and break its line.
    const foot = o.horizonY + depth * seaH * 0.98 + r * 0.95 * Math.min(1, 0.1 + depth * 5)
    const spacing = r * 1.8
    const margin = width * 0.75
    const span = o.w + margin * 2
    const count = Math.min(Math.ceil(span / spacing), 48)
    // NEGATIVE: the aircraft flies right, so the world streams right→left.
    const drift = -(o.t * (o.drift ?? 0.055) * (0.25 + depth) + o.time * 0.0016 * depth)
    const rowSeed = seed + i * 57.3
    for (let k = 0; k < count; k++) {
      const u = wrap(k / count + drift + (hash1(rowSeed + k * 7.7) - 0.5) * (0.9 / count), 1)
      const x = u * span - margin
      // Heaps gather in groups: long swells run through each row.
      const v = (k / count) * TAU
      const swell = 0.5 + 0.28 * Math.sin(v * 2 + rowSeed) + 0.22 * Math.sin(v * 5 + rowSeed * 1.7)
      const size = 0.55 + 0.4 * hash1(rowSeed + k * 11.7) + 0.5 * swell * swell
      const y = foot + (hash1(rowSeed + k * 3.1) - 0.5) * r * 0.5
      const near = Math.exp(-Math.pow((x - o.sunX) / (o.w * 0.42), 2))
      if (!dim || !sun) {
        drawPuffCloud(ctx, x, y, width * size, near > 0.4 ? sunLit : dimLit, shade, o.alpha)
        continue
      }
      const index = Math.floor(hash1(rowSeed + k * 5.3) * dim.frames.length)
      const mirror = hash1(rowSeed + k * 9.1) > 0.5
      ctx.globalAlpha = o.alpha
      drawCloud(ctx, dim, index, x, y, width * size, mirror)
      if (near > 0.03) {
        ctx.globalAlpha = o.alpha * near
        drawCloud(ctx, sun, index, x, y, width * size, mirror)
      }
    }
  }
  ctx.restore()

  // The text and the head-up display stand over the sea: a soft shadow comes and
  // goes with each of them, so white and green keep their contrast.
  const { text, hud } = o.behind
  // Below 720 px the text is centred, as on an upright screen (ChapterCards.module.css).
  if (o.w >= o.h && o.w >= 720) {
    ctx.save()
    const under = (1 - smoothstep(0.6, 0.68, o.horizonY / o.h)) * o.alpha
    drawPuff(ctx, o.w * 0.82, o.h * 0.65, o.h * 0.22, SEA_SHADOW, under * text * 0.56, 2)
    drawPuff(ctx, o.w * 0.5, o.h * 0.6, o.h * 0.2, SEA_SHADOW, under * hud * 0.46, 2.3)
    ctx.restore()
  } else {
    fillVerticalGradient(
      ctx, 0, o.horizonY - seaH * 0.1, o.w, o.h - o.horizonY + seaH * 0.1,
      [
        [0, rgba(SEA_SHADOW, 0)],
        [0.22, rgba(SEA_SHADOW, 0.5)],
        [0.75, rgba(SEA_SHADOW, 0.5)],
        [1, rgba(SEA_SHADOW, 0.2)],
      ],
      o.alpha * text,
    )
  }
}

// ---------------------------------------------------------------------------
// The overhead deck — the layer the climb punches through, seen from below:
// one seamless patch of overcast laid on a flat ceiling in true perspective,
// with a line of far clouds under its edge and torn shreds hanging from it.
// ---------------------------------------------------------------------------

export type CloudDeckOptions = {
  w: number
  h: number
  /** Where the deck's far edge (its "ceiling horizon") sits on screen; the
   *  ceiling fills everything above it. */
  edgeY: number
  /** Underside palette: lit = the thin, light places, shade = the mass,
   *  haze = the distance tone at the ceiling horizon. */
  lit: string
  shade: string
  haze: string
  alpha: number
  /** Scroll — streams the ceiling past overhead (forward motion). */
  t: number
  time: number
  seed?: number
}

/** The ceiling's height above the eye, in widths of the patch. */
const CEILING = 0.3
/** How far away, in the same widths, the ceiling lies `q` screen heights over its
 *  horizon. A flat ceiling is `CEILING / q`; this one is squeezed less in the
 *  distance, where true foreshortening would comb the clouds into stripes. */
const reach = (q: number) => 1.15 * Math.log(1 + 0.4 / q)

export function drawCloudDeck(ctx: CanvasRenderingContext2D, o: CloudDeckOptions): void {
  if (o.alpha <= 0.004 || o.edgeY < -o.h * 0.05) return
  const { w, h, edgeY } = o
  const seed = o.seed ?? 9
  const shift = o.t * 0.83 + o.time * 0.0012

  if (edgeY > 1) {
    const soft = beginSoftLayer('cloud-ceiling', w, h)
    const g = soft ?? ctx
    g.save()
    if (!soft) g.globalAlpha = o.alpha
    g.fillStyle = mixHex(o.shade, o.haze, 0.5)
    g.fillRect(0, 0, w, edgeY)
    const art = cloudSheet('ceiling', 'ceiling', o.lit, mixHex(o.shade, o.haze, 0.55))
    if (art) {
      const [, , tw, th] = art.frames[0]
      // Even pixels are whole ones in the half-size layer: no seam between two
      // strips. Sideways each patch reaches 2 px under its neighbour.
      let y = Math.floor((edgeY - h * 0.03) / 2) * 2
      while (y > 0) {
        const q = (edgeY - y) / h
        // Thin strips: each is one width, so tall ones would show as steps.
        const dy = Math.min(y, Math.max(2, Math.round((q * h * 0.012) / 2) * 2))
        const qTop = q + dy / h
        const across = ((q + qTop) / 2) * (h / CEILING)
        // How far the strip lies: the patch repeats into the distance.
        const far = reach(q) * tw
        const deep = Math.min(th, Math.max(0.5, far - reach(qTop) * tw))
        const sy = Math.min(wrap(far - deep, th), th - deep)
        for (let x = w / 2 - wrap(shift + 0.37, 1) * across - Math.ceil(w / 2 / across) * across; x < w; x += across) {
          if (x + across <= 0) continue
          g.drawImage(art.canvas, 0, sy, tw, deep, x, y - dy, across + 2, dy)
        }
        y -= dy
      }
    }
    // Distance swallows the far ceiling; straight overhead the mass is thickest.
    fillVerticalGradient(
      g, 0, 0, w, edgeY,
      [
        [0, rgba(o.shade, 0.5)],
        [0.45, rgba(o.shade, 0)],
        [0.5, rgba(o.haze, 0)],
        [0.86, rgba(o.haze, 0.92)],
        [1, rgba(o.haze, 1)],
      ],
      soft ? 1 : o.alpha,
    )
    if (soft) {
      // The far edge melts into the sky.
      g.globalCompositeOperation = 'destination-out'
      fillVerticalGradient(g, 0, edgeY - h * 0.09, w, h * 0.1, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,1)']], 1)
    }
    g.restore()
    if (soft) commitSoftLayer('cloud-ceiling', ctx, o.alpha)
  }

  // The far line of clouds under the edge, then shreds hanging closer.
  const line: Cloud[] = []
  const count = Math.ceil(w / (h * 0.13)) + 4
  for (let i = 0; i < count; i++) {
    const width = h * (0.24 + hash1(seed + 500 + i * 3.7) * 0.2)
    const u = wrap(i / count + (hash1(seed + 510 + i * 7.1) - 0.5) * (0.8 / count) - o.t * 0.3, 1)
    line.push({
      x: u * (w + h) - h * 0.5, foot: edgeY + h * (0.018 + hash1(seed + 520 + i * 11.3) * 0.03),
      width, index: i, mirror: hash1(seed + 530 + i) > 0.5, alpha: o.alpha * 0.92,
    })
  }
  drawClouds(ctx, 'deck-line', 'fair', mixHex(o.haze, o.lit, 0.35), mixHex(o.shade, o.haze, 0.45), line)
  const shreds: Cloud[] = []
  for (let i = 0; i < 9; i++) {
    const hs = hash1(seed + 540 + i * 3.7)
    const width = h * (0.4 + hs * 0.5)
    const u = wrap(hash1(seed + 550 + i * 7.1) - o.t * 0.5 * (0.5 + hs * 0.8), 1)
    shreds.push({
      x: u * (w + width * 2) - width, foot: edgeY * (0.94 - hs * 0.55 - hash1(seed + 560 + i) * 0.12),
      width, index: i, mirror: i % 3 === 0, alpha: o.alpha * 0.6,
    })
  }
  drawClouds(ctx, 'deck-shreds', 'scrap', o.lit, mixHex(o.shade, o.haze, 0.35), shreds)
}
