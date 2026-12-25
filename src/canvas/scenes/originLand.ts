/**
 * ORIGIN's far land and night sky: the glow that promises the sun, the Milky
 * Way, the mountains closing the right side, and the village under them.
 * Everything keeps clear of the lane the sun rises in, on the left.
 *
 * Alpha convention: as in the toolkit, alphas are FINAL values.
 */

import { bakedCanvas } from '../baked'
import { TAU, drawGlow, hash1, mixHex, rgba, smoothstep } from '../toolkit'
import { drawPuff } from './sky/clouds'

/** Wide flat light along the horizon, before the sun. Paint it before the land. */
export function drawDawnGlow(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  x: number,
  horizonY: number,
  alpha: number,
): void {
  if (alpha <= 0.004) return
  for (const [rx, ry, color, a] of [
    [0.72, 0.34, '#4d3272', 0.42],
    [0.5, 0.17, '#a2466a', 0.4],
    [0.34, 0.085, '#e07a4c', 0.42],
    [0.2, 0.035, '#ffbd74', 0.4],
  ] as const) {
    ctx.save()
    ctx.translate(x, horizonY)
    ctx.scale(w * rx, h * ry)
    drawGlow(ctx, 0, 0, 1, color, a * alpha)
    ctx.restore()
  }
}

/** The same light, thinner, lying on the fields. */
export function drawDawnSheen(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  x: number,
  horizonY: number,
  alpha: number,
): void {
  if (alpha <= 0.004) return
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, horizonY, w, h - horizonY)
  ctx.clip()
  ctx.translate(x, horizonY)
  ctx.scale(w * 0.46, h * 0.2)
  drawGlow(ctx, 0, 0, 1, '#c4694f', 0.24 * alpha)
  ctx.restore()
}

/** The band's haze is soft: kept at a low resolution and laid down in one blit. */
const MILKY_SCALE = 0.4

/** The Milky Way rises from the mountains on the right to the top centre. Maps
 *  a place along the band (0 = at the horizon) and across it (px) to the frame. */
function milkyWay(w: number, h: number): (s: number, off: number) => [number, number] {
  const x0 = w * 1.02
  const y0 = h * 0.66
  const dx = w * 0.4 - x0
  const dy = -h * 0.1 - y0
  const len = Math.hypot(dx, dy)
  return (s, off) => [x0 + dx * s - (dy / len) * off, y0 + dy * s + (dx / len) * off]
}

function milkyHaze(w: number, h: number): HTMLCanvasElement | null {
  const unit = Math.min(w, h)
  const at = milkyWay(w, h)
  return bakedCanvas(
    'origin-milky-way',
    `${w}x${h}`,
    Math.ceil(w * MILKY_SCALE),
    Math.ceil(h * 0.7 * MILKY_SCALE),
    (g) => {
      g.setTransform(MILKY_SCALE, 0, 0, MILKY_SCALE, 0, 0)
      // A wide veil, then a narrow bright spine.
      for (let i = 0; i < 60; i++) {
        const [x, y] = at(i / 59, (hash1(902 + i * 7.7) - 0.5) * unit * 0.1)
        drawPuff(g, x, y, unit * (0.13 + hash1(903 + i * 9.1) * 0.05), i % 2 ? '#5566a8' : '#6c62a0', 0.035)
      }
      for (let i = 0; i < 640; i++) {
        const spread = hash1(901 + i * 5.3) + hash1(905 + i * 2.9) + hash1(906 + i * 8.7) - 1.5
        const [x, y] = at(hash1(900 + i * 3.1), spread * unit * 0.105)
        const color = ['#8d9ad2', '#a49bd0', '#c4a9bd', '#93a9d8'][i % 4]
        drawPuff(g, x, y, unit * (0.026 + hash1(907 + i * 9.1) * 0.034), color, 0.022 + hash1(904 + i) * 0.02)
      }
      // The dust lane splitting the band.
      for (let i = 0; i < 64; i++) {
        const s = 0.1 + (i / 64) * 0.85
        const [x, y] = at(s, (Math.sin(s * 9) * 0.022 + (hash1(960 + i) - 0.5) * 0.03) * unit)
        drawPuff(g, x, y, unit * (0.014 + hash1(970 + i * 3) * 0.022), '#060a18', 0.3)
      }
    },
  )
}

export function drawMilkyHaze(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  alpha: number,
): void {
  if (alpha <= 0.004) return
  const haze = milkyHaze(w, h)
  if (!haze) return
  ctx.save()
  ctx.globalAlpha = alpha * (0.88 + 0.12 * Math.sin(time * 0.35))
  ctx.drawImage(haze, 0, 0, haze.width / MILKY_SCALE, haze.height / MILKY_SCALE)
  ctx.restore()
}

/** Its faint mirror image on the polished board. Uses the haze of this frame. */
export function drawMilkyReflection(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  horizonY: number,
  alpha: number,
): void {
  if (alpha <= 0.004) return
  const haze = milkyHaze(w, h)
  if (!haze) return
  const ground = h - horizonY
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.translate(0, horizonY)
  ctx.scale(1, -1)
  ctx.drawImage(
    haze,
    0, (horizonY - ground) * MILKY_SCALE, w * MILKY_SCALE, ground * MILKY_SCALE,
    0, -ground, w, ground,
  )
  ctx.restore()
}

export function drawMilkyStars(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  alpha: number,
): void {
  if (alpha <= 0.004) return
  const unit = Math.min(w, h)
  const at = milkyWay(w, h)
  ctx.save()
  ctx.fillStyle = '#e6ebff'
  for (let i = 0; i < 260; i++) {
    const [x, y] = at(hash1(980 + i * 3.7), (hash1(981 + i * 5.9) + hash1(982 + i * 8.3) - 1) * unit * 0.11)
    const tw = 0.75 + 0.25 * Math.sin(time * (0.5 + hash1(i) * 1.3) + i)
    ctx.globalAlpha = alpha * (0.2 + 0.5 * hash1(983 + i * 2.3)) * tw
    const r = 0.7 + hash1(984 + i * 4.1) * 0.8
    ctx.fillRect(x, y, r, r)
  }
  ctx.restore()
}

/** The mountains on the right, two depths with mist between them. They rise
 *  from nothing past the sun's lane, so they never cover the sunrise. */
export function drawFarRange(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  horizonY: number,
  t: number,
  time: number,
  daylight: number,
  morning: number,
  alpha: number,
): void {
  ctx.save()
  // The peaks keep their shape on a narrow screen: it only shows fewer of them.
  const spread = Math.min(1, w / h / 1.6)
  const range = (from: number, top: number, seed: number, shift: number, color: string) => {
    const p = hash1(seed) * TAU
    ctx.globalAlpha = alpha
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(w * from, horizonY + 2)
    for (let i = 0; i <= 56; i++) {
      const x = from + (i / 56) * (1 - from)
      const u = 1 - (1 - x) * spread + shift
      const peaks =
        0.62 +
        0.2 * Math.sin(u * 13 + p) +
        0.12 * Math.sin(u * 29 + p * 2.3) +
        0.06 * Math.sin(u * 61 + p * 3.1)
      ctx.lineTo(w * x, horizonY - h * top * peaks * smoothstep(from, from + 0.38, x))
    }
    ctx.lineTo(w, horizonY + 2)
    ctx.closePath()
    ctx.fill()
  }
  const mist = (y: number, r: number, seed: number, color: string, a: number) => {
    for (let i = 0; i < 5; i++) {
      const x = ((hash1(seed + i * 7) + time * (0.0011 + i * 0.0002)) % 1.3) - 0.15
      // In and out softly: a puff must not blink where its path wraps.
      const edge = smoothstep(-0.15, 0.12, x) * (1 - smoothstep(0.85, 1.15, x))
      drawPuff(ctx, w * (0.5 + x * 0.55), y, r * (0.8 + hash1(seed + i) * 0.5), color, a * alpha * edge, 11)
    }
  }
  const mistColor = mixHex('#46538a', mixHex('#d99a86', '#f3d9ae', morning), daylight)
  range(0.46, 0.15, 21, t * 0.02, mixHex('#1a2144', mixHex('#6a5470', '#8b8f9f', morning), daylight))
  mist(horizonY - h * 0.05, h * 0.018, 610, mistColor, 0.3)
  range(0.54, 0.085, 47, t * 0.05, mixHex('#111833', mixHex('#4c3a55', '#6b6875', morning), daylight))
  mist(horizonY - h * 0.02, h * 0.014, 640, mistColor, 0.38)
  ctx.restore()
}

/** Houses left to right: [centre, half width, wall, roof], in church heights.
 *  Every other one shows its gable end. */
const HOUSES: ReadonlyArray<readonly [number, number, number, number]> = [
  [-2.3, 0.26, 0.15, 0.14],
  [-1.78, 0.17, 0.2, 0.2],
  [-1.32, 0.24, 0.17, 0.16],
  [-0.84, 0.18, 0.21, 0.21],
  [0.76, 0.26, 0.17, 0.17],
  [1.3, 0.18, 0.2, 0.2],
  [1.82, 0.27, 0.15, 0.15],
  [2.38, 0.16, 0.18, 0.18],
]
const TREES: ReadonlyArray<readonly [number, number]> = [
  [-2.78, 0.13], [-2.02, 0.07], [-0.56, 0.14], [0.45, 0.08], [1.05, 0.07], [2.14, 0.08], [2.72, 0.15],
]

/** A village asleep under the mountains: a church, roofs, a few lit windows
 *  that go out one by one as the day comes, and smoke from two chimneys. */
export function drawVillage(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  time: number,
  daylight: number,
  alpha: number,
): void {
  const P = (u: number, v: number): [number, number] => [x + u * size, y - v * size]
  ctx.save()
  // Smoke first, so it rises from behind the roofs.
  const smoke = mixHex('#5b6690', '#e8cfae', daylight)
  for (const [u, v, seed, rise] of [[-1.24, 0.42, 3, 0.62], [1.92, 0.38, 8, 0.42]] as const) {
    for (let i = 0; i < 16; i++) {
      const life = (time * 0.04 + i / 16 + hash1(seed)) % 1
      const sway = Math.sin(life * 5 - time * 0.3 + seed) * 0.05 * life
      const [sx, sy] = P(u + life ** 2.6 * 0.34 + sway, v + life * rise)
      drawPuff(ctx, sx, sy, size * (0.025 + life * 0.06), smoke, alpha * 0.2 * Math.sin(life * Math.PI))
    }
  }
  // A strip of mist lifts the roofs off the hill behind them.
  drawPuff(ctx, x, y - size * 0.2, size * 0.42, mixHex('#3a4676', '#e2bd97', daylight), alpha * 0.34, 8)
  ctx.globalAlpha = alpha
  ctx.fillStyle = mixHex('#070a16', '#241620', daylight * 0.7)
  ctx.beginPath()
  for (const [i, [c, hw, wall, roof]] of HOUSES.entries()) {
    const ridge = i % 2 ? 0 : hw * 0.62
    ctx.moveTo(...P(c - hw, -0.05))
    ctx.lineTo(...P(c - hw, wall))
    ctx.lineTo(...P(c - hw - 0.03, wall))
    ctx.lineTo(...P(c - ridge, wall + roof))
    ctx.lineTo(...P(c + ridge, wall + roof))
    ctx.lineTo(...P(c + hw + 0.03, wall))
    ctx.lineTo(...P(c + hw, wall))
    ctx.lineTo(...P(c + hw, -0.05))
    ctx.closePath()
  }
  for (const [c, top] of [[-1.24, 0.42], [1.92, 0.38]] as const) {
    ctx.rect(x + (c - 0.02) * size, y - top * size, size * 0.04, size * 0.12)
  }
  // The church: nave, then the tower with its needle.
  for (const [i, [u, v]] of ([
    [-0.3, -0.05], [-0.3, 0.26], [-0.22, 0.44], [0.24, 0.44], [0.32, 0.26], [0.32, -0.05],
  ] as const).entries()) {
    if (i === 0) ctx.moveTo(...P(u, v))
    else ctx.lineTo(...P(u, v))
  }
  ctx.closePath()
  for (const [i, [u, v]] of ([
    [-0.4, -0.05], [-0.4, 0.62], [-0.43, 0.63], [-0.33, 0.74], [-0.3, 0.8], [-0.285, 1.04],
    [-0.27, 0.8], [-0.24, 0.74], [-0.14, 0.63], [-0.17, 0.62], [-0.17, -0.05],
  ] as const).entries()) {
    if (i === 0) ctx.moveTo(...P(u, v))
    else ctx.lineTo(...P(u, v))
  }
  ctx.closePath()
  for (const [c, r] of TREES) {
    for (const [ox, oy, k] of [[0, 1.1, 1], [-0.7, 0.6, 0.75], [0.7, 0.6, 0.8]] as const) {
      const [tx, ty] = P(c + ox * r, oy * r)
      ctx.moveTo(tx + r * k * size, ty)
      ctx.arc(tx, ty, r * k * size, 0, TAU)
    }
  }
  ctx.fill()
  // Windows: each goes out at its own point of the dawn.
  for (let i = 0; i < 9; i++) {
    const [c, hw, wall] = HOUSES[[0, 1, 2, 3, 3, 4, 5, 6, 7][i]]
    const lit = 1 - smoothstep(0.1 + hash1(i + 70) * 0.4, 0.2 + hash1(i + 70) * 0.4, daylight)
    if (lit <= 0.01) continue
    const [wx, wy] = P(c + (i % 2 ? 0.4 : -0.45) * hw, wall * 0.72)
    const a = alpha * lit * (0.86 + 0.14 * Math.sin(time * (1.1 + hash1(i) * 2) + i * 2))
    ctx.globalAlpha = 1
    drawGlow(ctx, wx, wy, size * 0.16, '#ffb257', a * 0.4)
    ctx.globalAlpha = a
    ctx.fillStyle = rgba('#ffd695', 1)
    ctx.fillRect(wx - size * 0.022, wy - size * 0.028, Math.max(1.2, size * 0.045), Math.max(1.4, size * 0.056))
  }
  ctx.restore()
}
