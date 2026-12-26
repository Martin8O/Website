/**
 * ORIGIN's birds: wild geese at dawn, two skeins taking turns. Each comes from
 * the mountains toward the visitor in a V and passes over the right shoulder.
 * Every bird is a small shape in space seen through one camera, so the way it
 * moves, grows and shows its wings always agree.
 */

import { TAU, clamp01, hash1, lerp, smoothstep } from '../toolkit'

/** Depth of the leader at the start of a flight; the frame's height is 1 at 1. */
const START = 7.8
/** Its depth when the last bird has passed; nearer than `PAST` a bird is
 *  outside the frame. */
const END = 0.1
const PAST = 0.6
/** Depths flown through in a second. */
const SPEED = 0.38
/** Half the wing span, in the same measure. */
const WING = 0.03
/** Geese beat their wings steadily and do not glide on the way: beats a second. */
const BEAT = 2.9
/** Birds on the left and the right arm of each V, behind its leader. */
const SKEINS = [[4, 5], [4, 2]] as const

export function drawBirds(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  horizonY: number,
  time: number,
  alpha: number,
): void {
  if (alpha <= 0.01) return
  // Everything flying straight at the visitor grows out of this point on the horizon.
  const goalX = w * (w > h ? 0.7 : 0.76)
  // They appear as specks over the mountains; on a tall screen above the text.
  const far = w > h ? START : 2.9
  const fadeOver = w > h ? 1.6 : 0.7
  // On a narrow screen the nearest ones would be giants.
  const wing = WING * Math.min(1, 0.3 + (0.7 * w) / h)
  ctx.save()
  ctx.fillStyle = '#1a1626'
  ctx.strokeStyle = '#1a1626'
  ctx.lineCap = 'round'
  for (const [f, [left, right]] of SKEINS.entries()) {
    const phase = ((time * SPEED) / (START - END) + 0.22 + f * 0.5) % 1
    const lead = lerp(START, END, phase)
    const side = Math.min(0.9, (w / h) * (w > h ? 0.44 : 0.3)) * (f ? 0.8 : 1)
    for (let k = -left; k <= right; k++) {
      const n = Math.abs(k)
      const seed = f * 40 + k + 20
      const r1 = hash1(200 + seed * 17.3)
      const r2 = hash1(300 + seed * 9.1)
      // Each a little behind and outside the one before it, never quite in line.
      const z = lead + (n * 2.3 + (n ? (r1 - 0.5) * 0.7 : 0)) * wing
      if (z < PAST) continue
      // Seen from its left, the far arm would close up: it flies wider.
      const x = side + (k * (k > 0 ? 2.9 : 1.6) + (r2 - 0.5) * 0.5 + Math.sin(time * 0.6 + r1 * TAU) * 0.15) * wing
      const y = 0.56 + z * 0.045 + f * 0.04 + ((r1 - 0.5) * 0.5 + Math.sin(time * 0.8 + r2 * TAU) * 0.18) * wing
      const turn = time * BEAT * TAU * (0.97 + r2 * 0.06) - n * 0.7 + r1
      // The hand follows the arm, bending most on the way up.
      const wrist = 0.1 + Math.sin(turn) * 0.27
      const tip = 0.1 + Math.sin(turn - 0.75) * 0.62
      const at = (px: number, py: number, pz: number): [number, number] => {
        const depth = z - pz * wing
        return [goalX + (h * (x + px * wing)) / depth, horizonY - (h * (y + py * wing)) / depth]
      }
      const size = (h * wing) / z
      const [bx, by] = at(0, 0, 0)
      if (bx < -size * 2 || bx > w + size * 2 || by < -size * 2) continue
      // Paler with distance; out of the haze the skein appears as one, on a tall
      // screen bird by bird, each only once it is above the text.
      const gone = smoothstep(far - fadeOver, far - 0.05, w > h ? lead : z)
      ctx.globalAlpha = alpha * lerp(0.85, 0.4, clamp01((z - 1) / 5)) * (1 - gone)
      ctx.beginPath()
      for (const s of [-1, 1]) {
        const curve = (c: [number, number], e: [number, number]) => ctx.quadraticCurveTo(...c, ...e)
        ctx.moveTo(...at(0, 0.05, 0.16))
        curve(at(s * 0.22, wrist * 0.55, 0.2), at(s * 0.44, wrist, 0.16))
        curve(at(s * 0.76, lerp(wrist, tip, 0.5), 0.08), at(s, tip, -0.16))
        curve(at(s * 0.7, lerp(wrist, tip, 0.42), -0.13), at(s * 0.44, wrist * 0.95, -0.12))
        curve(at(s * 0.2, wrist * 0.45, -0.17), at(0, 0, -0.16))
      }
      ctx.fill()
      // The wing's own thickness: seen edge-on it must not vanish.
      ctx.lineWidth = Math.max(0.7, size * 0.07)
      ctx.beginPath()
      for (const s of [-1, 1]) {
        ctx.moveTo(...at(0, 0.03, 0))
        ctx.quadraticCurveTo(...at(s * 0.22, wrist * 0.55, 0.02), ...at(s * 0.44, wrist, 0.02))
        ctx.quadraticCurveTo(...at(s * 0.74, lerp(wrist, tip, 0.48), 0), ...at(s * 0.92, lerp(wrist, tip, 0.86), -0.1))
      }
      ctx.stroke()
      // A stout body with a long neck stretched ahead and a short tail.
      for (const [from, to, width] of [[0.95, -0.44, 0.075], [0.16, -0.24, 0.21]] as const) {
        ctx.lineWidth = Math.max(0.7, size * width)
        ctx.beginPath()
        ctx.moveTo(...at(0, from > 0.5 ? 0.04 : 0, from))
        ctx.lineTo(...at(0, 0, to))
        ctx.stroke()
      }
    }
  }
  ctx.restore()
}
