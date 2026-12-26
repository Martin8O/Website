/**
 * ORIGIN — the childhood/dawn world (intro + School & Pascal). The quality
 * benchmark for every scene after it.
 *
 * The composition, back to front:
 *  - a pre-dawn→golden-morning sky whose palette follows the sun,
 *  - three parallax star layers that drift, twinkle and yield to daylight,
 *  - the Pascal-chess seed written in the sky: a ROOK constellation whose
 *    lines draw themselves in as the school chapter approaches,
 *  - a sun that rises and runs left→right across the run — pure scroll,
 *  - mountains with drifting mist and a village under them, on the right,
 *  - hill-ridge silhouettes,
 *  - the land below: an endless chessboard flowing toward the viewer as you
 *    scroll, and a game played on it move by move.
 *
 * All story motion derives from `localT` (scroll); `time` only twinkles.
 */

import type { Renderer } from '../types'
import {
  TAU,
  beginSoftLayer,
  clamp01,
  commitSoftLayer,
  drawGlow,
  drawRidge,
  drawStars,
  fillVerticalGradient,
  hash1,
  lerp,
  mixHex,
  mixRgba,
  rgba,
  smoothstep,
} from '../toolkit'
import { boardView, drawBoard, drawGame } from './originChess'
import { drawDawnGlow, drawDawnSheen, drawFarRange, drawMilkyHaze, drawMilkyReflection, drawMilkyStars, drawVillage } from './originLand'
import { drawContrails, linerAt, type ContrailPlane } from './sky/contrails'

/** Two airliners crossing the dawn (contrails.ts) — kept to the upper sky so
 *  the rook constellation and the rising sun own their own lanes. Distinct
 *  tracks: one holds its level lane, the other climbs diagonally across the
 *  frame and RECEDES — shrinking away into the distance. */
const LINERS: readonly ContrailPlane[] = [
  { seed: 31, y: 0.1, slope: 0.05, dir: 1, period: 185, scale: 0.9 },
  { seed: 97, y: 0.21, slope: -0.115, dir: -1, period: 150, scale: 0.85, shrink: 0.38 },
]

/**
 * Chess-ROOK constellation, unit box, y down. `[x, y, weight]` — weight
 * scales the star's brightness/size so the anchor stars (merlon corners,
 * plinth corners) pop. Straight edges everywhere: crenellated top (three
 * merlons, two notches), flared collar, straight body, two-step plinth —
 * connected in order and closed along the bottom, unmistakably the rook.
 */
const ROOK: ReadonlyArray<readonly [number, number, number]> = [
  [0.14, 0.97, 1], // plinth, outer bottom-left
  [0.14, 0.9, 0.4],
  [0.23, 0.9, 0.5], // plinth step
  [0.23, 0.81, 0.4],
  [0.32, 0.73, 0.7], // body, bottom-left
  [0.32, 0.4, 0.7], // body, top-left
  [0.22, 0.3, 0.8], // collar flare, left
  [0.22, 0.08, 1], // left merlon, outer top
  [0.34, 0.08, 0.5], // left merlon, inner top
  [0.34, 0.2, 0.4], // notch 1, bottom-left
  [0.44, 0.2, 0.4], // notch 1, bottom-right
  [0.44, 0.08, 0.6], // middle merlon, top-left
  [0.56, 0.08, 0.6], // middle merlon, top-right
  [0.56, 0.2, 0.4], // notch 2, bottom-left
  [0.66, 0.2, 0.4], // notch 2, bottom-right
  [0.66, 0.08, 0.5], // right merlon, inner top
  [0.78, 0.08, 1], // right merlon, outer top
  [0.78, 0.3, 0.8], // collar flare, right
  [0.68, 0.4, 0.7], // body, top-right
  [0.68, 0.73, 0.7], // body, bottom-right
  [0.77, 0.81, 0.4],
  [0.77, 0.9, 0.5], // plinth step
  [0.86, 0.9, 0.4],
  [0.86, 0.97, 1], // plinth, outer bottom-right (closes along the bottom)
]

/** Dim in-figure stars filling the body so the shape reads as a real
 *  constellation cluster, not just an outline. */
const ROOK_FILL: ReadonlyArray<readonly [number, number]> = [
  [0.42, 0.3],
  [0.56, 0.32],
  [0.5, 0.48],
  [0.42, 0.6],
  [0.58, 0.62],
  [0.5, 0.76],
  [0.4, 0.86],
  [0.6, 0.86],
]

const GOLD = '#f5c451'

export const renderOrigin: Renderer = (ctx, alpha, t, time, cfg) => {
  const { w, h } = cfg
  const horizonY = h * 0.68
  const unit = Math.min(w, h)

  // --- Sun state (drives the whole palette) --------------------------------
  // Dawn breaks EARLY and fast (Martin: once the sun is over the horizon the
  // night must go — brightening from ~7 %, the red dawn glow AT dawn ~8–9 %,
  // golden morning in by 13 %); the run still ends in golden-hour light.
  const climb = smoothstep(0.16, 0.9, t)
  const elevation = Math.pow(climb, 1.3) * 0.8 // 0..0.8
  const daylight = smoothstep(0.02, 0.55, elevation)
  // Second phase of the sunrise: once the sun stands HIGH (from ~10 %) the
  // red dawn gives way to a radiant golden-yellow morning (Martin: červená
  // patří úsvitu, výš už záře).
  const morning = smoothstep(0.35, 0.75, elevation)
  // Martin: the sun crosses the post-dawn sky in SMALLER steps — one
  // constant, slower rate that keeps it moving on EVERY scroll step for as
  // long as the scene is visible, landing on its resting spot only as the
  // 00→01 cross-fade finishes (tRaw ≈ 1.1 ≈ 13 % HUD — the run continues
  // past 1 through the fade). No standstill while scrolling, no end-run:
  // an early-resting ease-out and the original ×3 exit slide were both
  // retired. Chapter 01's weak morning glow sits far left — never ghosts.
  const tExit = cfg.tRaw ?? t
  const sunX = lerp(0.16, 0.78, clamp01(tExit / 1.1)) * w
  // …and its climb is ONE smooth arc, never level and never wavy: up to the
  // join it is the approved sunrise shape (palette + horizon crossing stay
  // in sync), past the join a quadratic Hermite tail continues with the SAME
  // slope and lets it decay monotonically — the sun keeps climbing, ever
  // more gently, to its final height right as the 00→01 fade finishes.
  // (Two chained smoothsteps flattened to zero slope at 0.9 and re-rose —
  // Martin saw the wave. Palette/discUp stay on `elevation`.)
  const riseP1 = (x: number) => Math.pow(smoothstep(0.16, 0.9, x), 1.3)
  const T_JOIN = 0.7
  const T_END = 1.1 // the 00 scene's last visible moment (cross-fade done)
  const SPAN1 = 0.53 / 0.63 // phase-1 share of the full horizon→top climb
  let rise: number
  if (tExit <= T_JOIN) {
    rise = riseP1(tExit) * SPAN1
  } else {
    const v = Math.min((tExit - T_JOIN) / (T_END - T_JOIN), 1)
    const r0 = riseP1(T_JOIN) * SPAN1
    const d0 = ((riseP1(T_JOIN + 1e-3) - riseP1(T_JOIN - 1e-3)) / 2e-3) * SPAN1 * (T_END - T_JOIN)
    rise = r0 + d0 * v + (1 - r0 - d0) * v * v
  }
  const sunY = lerp(horizonY + h * 0.05, h * 0.1, rise)
  const discUp = smoothstep(0.015, 0.09, elevation) // disc above the horizon

  // --- Sky -----------------------------------------------------------------
  // The gradient, the glow and the Milky Way's haze are detail-free: one
  // reduced-resolution soft layer, laid down in a single blit.
  const starAlpha = (1 - daylight) * alpha
  const bg = beginSoftLayer('origin-sky', w, h) ?? ctx
  fillVerticalGradient(
    bg,
    0,
    0,
    w,
    h,
    [
      [0, mixHex('#03040a', mixHex('#122240', '#1e3a63', morning), daylight)],
      [0.45, mixHex('#0a1024', mixHex('#2c4470', '#4a70a8', morning), daylight)],
      [0.78, mixHex('#141330', mixHex('#7c5148', '#c99b5e', morning), daylight)],
      [1, mixHex('#1c1730', mixHex('#d59a55', '#ffd98a', morning), daylight)],
    ],
    alpha,
  )
  drawDawnGlow(bg, w, h, lerp(sunX, w * 0.2, 0.5), horizonY, starAlpha)
  // The Milky Way gives way as soon as the sun shows.
  const milkyAlpha = starAlpha * (0.9 - 0.62 * discUp)
  drawMilkyHaze(bg, w, h, time, milkyAlpha)
  if (bg !== ctx) commitSoftLayer('origin-sky', ctx)

  // --- Stars (three depths; nearer layers drift and rise faster) -----------
  // The scene faces the sunrise, so ambient drift RISES diagonally — stars
  // climbing over the eastern horizon (never a flat horizontal slide).
  drawMilkyStars(ctx, w, h, time, milkyAlpha)
  const starBand = horizonY * 0.97
  drawStars(ctx, {
    w, h: starBand, count: 110, seed: 11, alpha: starAlpha * 0.75, size: 1,
    time, twinkle: 0.35, xShift: time * 0.00085, yShift: -t * 0.03 - time * 0.00085,
  })
  drawStars(ctx, {
    w, h: starBand, count: 55, seed: 37, alpha: starAlpha * 0.9, size: 1.5,
    time, twinkle: 0.5, xShift: time * 0.0014, yShift: -t * 0.06 - time * 0.0014,
  })
  drawStars(ctx, {
    w, h: starBand, count: 20, seed: 71, alpha: starAlpha, size: 2,
    time, twinkle: 0.65, xShift: time * 0.0021, yShift: -t * 0.1 - time * 0.0021,
  })

  // --- Two airliners, high and far, drawing contrails -----------------------
  // The story's first aircraft are someone else's: enroute traffic crawling
  // across the pre-dawn, their trails catching the sun long before the
  // ground does — pink against the dying night, then plain white threads on
  // the morning blue. A framing detail the sunset landing will answer.
  const linerGate = smoothstep(0.03, 0.1, t)
  // Before that, in the dark, only the nearer one's lights: a steady white
  // and a red beacon.
  if (linerGate < 1) {
    const [lx, ly] = linerAt(LINERS[0], w, h, time)
    const a = alpha * (1 - linerGate)
    const beat = time % 1.6
    const beacon = time > 0 && beat < 0.32 ? Math.sin((beat / 0.32) * Math.PI) : 0
    drawGlow(ctx, lx, ly, unit * 0.004, '#f4f7ff', a * 0.9)
    drawGlow(ctx, lx - unit * 0.004, ly, unit * 0.013, '#ff5a48', a * beacon * 0.9)
  }
  if (linerGate > 0.01) {
    drawContrails(ctx, w, h, time, alpha * linerGate, {
      head: mixHex('#f4a58e', '#fbfdff', morning),
      tail: mixHex('#a98894', '#dfe9f2', morning),
      alpha: 0.3,
      lit: {
        color: '#ff8a66',
        amount: 0.5 * (1 - daylight),
        x: sunX,
        y: sunY,
        spread: w * 0.42,
      },
      speck: '#eef4ff',
      speckAlpha: 0.5,
    }, LINERS)
  }

  // --- The knight constellation (the Pascal-chess seed) --------------------
  // Appears as the school chapter nears, its lines drawing in point by point;
  // fades out before the scene hands over to the sky.
  const bump = smoothstep(0.3, 0.52, t) * (1 - smoothstep(0.78, 0.94, t))
  const conAlpha = bump * (1 - daylight * 0.55) * alpha
  if (conAlpha > 0.01) {
    const bx = w * 0.08
    const by = h * 0.07
    const bs = unit * 0.22
    const pts = ROOK.map(
      ([px, py, wt]) => [bx + px * bs, by + py * bs, wt] as const,
    )
    // A whisper of gold behind the figure, lifting it off the sky.
    drawGlow(ctx, bx + bs * 0.42, by + bs * 0.5, bs * 0.75, GOLD, conAlpha * 0.06)

    // Lines draw themselves in, segment by segment, closing along the plinth.
    const segments = pts.length // last segment closes back to the first point
    const reveal = smoothstep(0.34, 0.66, t) * segments
    const strokeReveal = (width: number, a: number) => {
      ctx.beginPath()
      for (let s = 0; s < Math.ceil(reveal); s++) {
        const [x0, y0] = pts[s]
        const [x1, y1] = pts[(s + 1) % pts.length]
        const f = clamp01(reveal - s)
        ctx.moveTo(x0, y0)
        ctx.lineTo(lerp(x0, x1, f), lerp(y0, y1, f))
      }
      ctx.strokeStyle = rgba(GOLD, a)
      ctx.lineWidth = width
      ctx.stroke()
    }
    ctx.save()
    strokeReveal(3, 0.1 * conAlpha) // soft luminous halo pass
    strokeReveal(1, 0.42 * conAlpha) // crisp line pass
    ctx.restore()

    // Outline stars, weighted: anchors blaze, in-between points stay modest.
    pts.forEach(([x, y, wt], i) => {
      const tw = 0.75 + 0.25 * Math.sin(time * (0.8 + hash1(i) * 1.4) + hash1(i + 40) * TAU)
      drawGlow(ctx, x, y, (3.5 + wt * 6) * (unit / 800), GOLD, conAlpha * (0.45 + 0.55 * wt) * tw)
    })
    // Dim cluster stars inside the body.
    ctx.save()
    ctx.fillStyle = rgba(GOLD, 0.4 * conAlpha)
    for (const [fx, fy] of ROOK_FILL) {
      ctx.fillRect(bx + fx * bs, by + fy * bs, 1.4, 1.4)
    }
    ctx.restore()
  }

  // --- A falling star in the pre-dawn (a wish — the story begins) ----------
  // Ambient-only delight: one meteor every ~6.5 s while the sky is still
  // dark. Deterministic per cycle; zero-length (invisible) when time froze.
  const meteorDark = 1 - daylight
  if (meteorDark > 0.25 && time > 0) {
    const cycle = Math.floor(time / 6.5)
    const ph = (time - cycle * 6.5) / 6.5
    if (ph < 0.16) {
      const p = ph / 0.16
      const fade = Math.sin(p * Math.PI)
      const a = meteorDark * alpha * fade * 0.8
      const x0 = (0.12 + hash1(cycle * 3.3 + 0.7) * 0.55) * w
      const y0 = (0.05 + hash1(cycle * 7.1 + 1.9) * 0.16) * h
      const dx = 0.82
      const dy = 0.42
      const len = unit * 0.2
      const headX = x0 + dx * len * (0.3 + p * 1.4)
      const headY = y0 + dy * len * (0.3 + p * 1.4)
      const tail = len * (0.35 + 0.3 * fade)
      const g = ctx.createLinearGradient(headX - dx * tail, headY - dy * tail, headX, headY)
      g.addColorStop(0, 'rgba(238,244,255,0)')
      g.addColorStop(1, rgba('#eef4ff', a))
      ctx.save()
      ctx.strokeStyle = g
      ctx.lineWidth = 1.4
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(headX - dx * tail, headY - dy * tail)
      ctx.lineTo(headX, headY)
      ctx.stroke()
      ctx.restore()
      drawGlow(ctx, headX, headY, 8, '#eef4ff', a * 0.9)
    }
  }

  // --- Sun -----------------------------------------------------------------
  // Wide atmosphere first (present even pre-dawn — the promise of sunrise),
  // then bloom and a crisp disc once it clears the horizon. At the very end
  // of the run the sun quietly dims away (continuous tRaw — past the window
  // edge), so it never ghosts through the incoming sky scene, whose own sun
  // starts a NEW day on the left.
  const sunFade = 1 - smoothstep(1.02, 1.14, tExit)
  drawGlow(
    ctx,
    sunX,
    Math.min(sunY, horizonY + h * 0.02),
    unit * (0.38 + 0.3 * daylight),
    '#f2a54c',
    alpha * (0.14 + 0.3 * daylight) * sunFade,
  )
  drawGlow(ctx, sunX, sunY, unit * 0.13, '#ffd98a', alpha * 0.55 * discUp * sunFade)
  drawGlow(ctx, sunX, sunY, unit * 0.05, '#fff3d2', alpha * 0.9 * discUp * sunFade)
  if (discUp > 0 && sunFade > 0.004) {
    ctx.save()
    ctx.fillStyle = rgba('#fff6dd', alpha * discUp * sunFade)
    ctx.beginPath()
    ctx.arc(sunX, sunY, unit * 0.021, 0, TAU)
    ctx.fill()
    ctx.restore()
  }

  // --- Crepuscular rays ------------------------------------------------------
  // A quiet fan of beams from the low sun, fading continuously as the scroll
  // (sun) climbs. Two passes: the SKY pass is painted here, BEFORE the ridges
  // and fields, so while the sun sits behind the mountains they physically
  // occlude every beam — nothing can shine through. Once the sun has visually
  // cleared the ridge tops (elevation ≈ 0.2), the LAND pass at the very end
  // of the frame lets the downward beams fall across the fields, fading in.
  const rayA = smoothstep(0.015, 0.05, elevation) * (1 - smoothstep(0.05, 0.34, elevation)) * alpha
  const downGate = smoothstep(0.2, 0.28, elevation)
  const drawRayFan = (pass: 'sky' | 'land') => {
    ctx.save()
    ctx.globalCompositeOperation = 'screen'
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * TAU + (hash1(i + 50) - 0.5) * 0.55 + time * 0.008
      const dx = Math.cos(ang)
      const dy = Math.sin(ang)
      // Sky pass: upward beams only. Land pass: downward beams, gated.
      if (pass === 'sky' ? dy > 0 : dy <= 0) continue
      const beamA = rayA * (0.023 + hash1(i + 170) * 0.032) * (pass === 'land' ? downGate : 1)
      if (beamA <= 0.002) continue
      const len = unit * (0.45 + hash1(i + 90) * 0.5)
      const spread = 0.035 + hash1(i + 130) * 0.05
      const px = -dy * len * spread
      const py = dx * len * spread
      const g = ctx.createLinearGradient(sunX, sunY, sunX + dx * len, sunY + dy * len)
      g.addColorStop(0, rgba('#ffcf7a', beamA))
      g.addColorStop(1, 'rgba(255,207,122,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo(sunX, sunY)
      ctx.lineTo(sunX + dx * len - px, sunY + dy * len - py)
      ctx.lineTo(sunX + dx * len + px, sunY + dy * len + py)
      ctx.closePath()
      ctx.fill()
    }
    ctx.restore()
  }
  if (rayA > 0.005) drawRayFan('sky')

  // --- Dawn birds — the first hint of flight --------------------------------
  // A small flock crossing the morning sky as daylight arrives: the boy on
  // the chessboard fields looking up. Drifts with scroll AND a light breeze.
  const flock = smoothstep(0.35, 0.6, daylight) * alpha
  if (flock > 0.01) {
    ctx.save()
    ctx.fillStyle = '#1a1626'
    for (let i = 0; i < 7; i++) {
      const hx = hash1(200 + i * 17.3)
      const hy = hash1(300 + i * 9.1)
      const hf = hash1(400 + i * 5.7)
      const px = ((0.05 + t * 0.5 + time * 0.006 + hx * 0.22) % 1.15) * w
      const py = h * (0.16 + hy * 0.14) + Math.sin(time * (0.5 + hf) + hx * TAU) * h * 0.004
      const s = unit * (0.007 + hf * 0.006)
      // A few wing beats, then a glide on raised, bent wings.
      const beating = smoothstep(-0.3, 0.4, Math.sin(time * 0.7 + i * 2.3))
      const beat = Math.sin(time * (5 + hf * 3) + i * 1.7) * beating
      const tip = Math.sin(time * (5 + hf * 3) + i * 1.7 - 0.8) * 0.3 * beating
      const wrist = -s * (0.26 + beat * 0.34)
      const end = wrist + s * (0.2 - tip)
      ctx.globalAlpha = flock * (0.5 + hf * 0.4)
      ctx.beginPath()
      for (const side of [-1, 1]) {
        ctx.moveTo(px, py - s * 0.07)
        ctx.quadraticCurveTo(px + side * s * 0.25, py + wrist * 0.95 - s * 0.04, px + side * s * 0.46, py + wrist)
        ctx.quadraticCurveTo(px + side * s * 0.8, py + wrist, px + side * s * 1.1, py + end)
        ctx.quadraticCurveTo(px + side * s * 0.72, py + wrist + s * 0.13, px + side * s * 0.44, py + wrist + s * 0.17)
        ctx.quadraticCurveTo(px + side * s * 0.2, py + wrist * 0.4 + s * 0.14, px, py + s * 0.1)
      }
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(px, py, s * 0.09, s * 0.12, 0, 0, TAU)
      ctx.fill()
    }
    ctx.restore()
  }

  drawFarRange(ctx, w, h, horizonY, time, daylight, morning, alpha)

  // --- Hills (two silhouettes behind the fields) ---------------------------
  // The visitor flies straight ahead, so nothing out at the horizon slides
  // sideways: mountains, hills and village stand still.
  drawRidge(ctx, {
    w, y: horizonY - h * 0.012, amp: h * 0.028, seed: 3,
    color: mixHex('#0e1428', '#3a2b40', daylight * 0.8),
    bottom: horizonY + h * 0.012, shift: 0, alpha,
  })
  drawRidge(ctx, {
    w, y: horizonY + h * 0.004, amp: h * 0.04, seed: 8,
    color: mixHex('#070a14', '#241a30', daylight * 0.7),
    bottom: horizonY + h * 0.02, shift: 0, alpha,
  })
  // On a narrow screen the church stands clear of the buttons, near the edge.
  drawVillage(ctx, w * (w > h ? 0.76 : 0.95), horizonY + 1, Math.min(h * 0.068, w * 0.068), time, daylight, alpha)

  // --- The land: a chessboard of fields ------------------------------------
  fillVerticalGradient(
    ctx,
    0,
    horizonY,
    w,
    h - horizonY,
    [
      [0, mixHex('#0d1122', '#4a3524', daylight)],
      [0.5, mixHex('#090c18', '#241a12', daylight)],
      [1, '#04050a'],
    ],
    alpha,
  )

  // The checkerboard flows toward the viewer as you scroll.
  const board = boardView(w, h, horizonY, t)
  drawBoard(ctx, w, board, sunX, daylight, alpha)

  drawDawnSheen(ctx, w, h, lerp(sunX, w * 0.2, 0.5), horizonY, starAlpha)

  drawMilkyReflection(ctx, w, h, horizonY, milkyAlpha * 0.4)

  // --- The game on the board ------------------------------------------------
  drawGame(ctx, w, h, t, board, { sunX, sunY, horizonY, daylight, alpha, sunlight: discUp * sunFade })

  // --- Horizon haze + a final bloom over the land ---------------------------
  fillVerticalGradient(
    ctx,
    0,
    horizonY - h * 0.1,
    w,
    h * 0.16,
    [
      [0, 'rgba(0,0,0,0)'],
      [0.55, mixRgba('#5a6fa8', '#f0b45e', daylight, 0.1 + 0.18 * daylight)],
      [1, 'rgba(0,0,0,0)'],
    ],
    alpha,
  )
  drawGlow(ctx, sunX, sunY, unit * 0.2, '#ffcf7a', alpha * 0.18 * daylight * sunFade)

  // Land pass of the crepuscular rays — beams across the fields, only once
  // the sun has visually cleared the ridge tops (see the sky pass above).
  if (rayA > 0.005 && downGate > 0.01) drawRayFan('land')
}
