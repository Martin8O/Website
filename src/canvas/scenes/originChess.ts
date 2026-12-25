/**
 * ORIGIN's chessboard and the game on it: the end of a famous one, played move
 * by move as the visitor scrolls (and taken back when they scroll up). The board
 * lies in true perspective, low enough that no piece reaches the text above.
 *
 * Shapes are in units of one square, y up from the foot.
 */

import { clamp01, mixHex, rgba, smoothstep } from '../toolkit'

type Kind = 'pawn' | 'rook' | 'knight' | 'bishop' | 'queen' | 'king'

/** Turned pieces: [height, radius] from the foot to the top. */
const FOOT = [[0, 0.33], [0.07, 0.345], [0.12, 0.3], [0.16, 0.285], [0.2, 0.225]] as const
const PROFILES: Record<Exclude<Kind, 'knight'>, ReadonlyArray<readonly [number, number]>> = {
  pawn: [
    [0, 0.29], [0.06, 0.3], [0.1, 0.265], [0.14, 0.25], [0.18, 0.19], [0.3, 0.125], [0.5, 0.095], [0.58, 0.1],
    [0.6, 0.185], [0.65, 0.185], [0.67, 0.1], [0.72, 0.125], [0.78, 0.155], [0.85, 0.165], [0.92, 0.15],
    [0.98, 0.1], [1.01, 0],
  ],
  rook: [
    ...FOOT, [0.32, 0.185], [0.6, 0.155], [0.82, 0.165], [0.86, 0.23], [0.9, 0.235], [0.93, 0.225], [1.16, 0.235],
  ],
  bishop: [
    ...FOOT, [0.34, 0.15], [0.62, 0.105], [0.9, 0.1], [0.92, 0.195], [0.97, 0.195], [0.99, 0.115], [1.02, 0.12],
    [1.12, 0.165], [1.22, 0.165], [1.34, 0.115], [1.43, 0.045], [1.46, 0.055], [1.5, 0.05], [1.53, 0],
  ],
  queen: [
    ...FOOT, [0.36, 0.165], [0.7, 0.115], [1.08, 0.11], [1.1, 0.215], [1.15, 0.215], [1.17, 0.13], [1.26, 0.145],
    [1.5, 0.235], [1.53, 0.215], [1.57, 0.12], [1.61, 0.055], [1.66, 0.06], [1.7, 0.045], [1.72, 0],
  ],
  king: [
    ...FOOT, [0.36, 0.175], [0.7, 0.125], [1.12, 0.12], [1.14, 0.225], [1.19, 0.225], [1.21, 0.14], [1.32, 0.15],
    [1.56, 0.215], [1.6, 0.195], [1.66, 0.1], [1.69, 0.035],
  ],
}
/** The horse's outline, facing left. */
const HORSE: ReadonlyArray<readonly [number, number]> = [
  [-0.2, 0.2], [-0.235, 0.34], [-0.2, 0.47], [-0.11, 0.58], [-0.06, 0.68], [-0.13, 0.72], [-0.2, 0.69], [-0.27, 0.66],
  [-0.335, 0.69], [-0.36, 0.76], [-0.33, 0.83], [-0.26, 0.92], [-0.2, 1.02], [-0.15, 1.1], [-0.11, 1.24],
  [-0.05, 1.13], [0.04, 1.11], [0.15, 1.03], [0.225, 0.89], [0.255, 0.7], [0.25, 0.48], [0.22, 0.32], [0.2, 0.2],
]

const HEIGHT: Record<Kind, number> = { pawn: 1.01, rook: 1.16, knight: 1.24, bishop: 1.53, queen: 1.72, king: 1.92 }

/** The game: Paul Morphy against the Duke of Brunswick and Count Isouard, Paris
 *  1858, after Black's twelfth move. White on the visitor's side. */
const START: ReadonlyArray<readonly [Kind, boolean, string]> = [
  ['king', true, 'c1'], ['queen', true, 'b3'], ['rook', true, 'd1'], ['rook', true, 'h1'],
  ['bishop', true, 'b5'], ['bishop', true, 'g5'],
  ['pawn', true, 'a2'], ['pawn', true, 'b2'], ['pawn', true, 'c2'], ['pawn', true, 'e4'],
  ['pawn', true, 'f2'], ['pawn', true, 'g2'], ['pawn', true, 'h2'],
  ['king', false, 'e8'], ['queen', false, 'e7'], ['rook', false, 'd8'], ['rook', false, 'h8'],
  ['bishop', false, 'f8'], ['knight', false, 'd7'], ['knight', false, 'f6'],
  ['pawn', false, 'a7'], ['pawn', false, 'e5'], ['pawn', false, 'f7'], ['pawn', false, 'g7'], ['pawn', false, 'h7'],
]
/** 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8 mate. */
const MOVES: ReadonlyArray<readonly [string, string]> = [
  ['d1', 'd7'], ['d8', 'd7'], ['h1', 'd1'], ['e7', 'e6'], ['b5', 'd7'], ['f6', 'd7'], ['b3', 'b8'], ['d7', 'b8'],
  ['d1', 'd8'],
]
/** The first move starts and the last one lands here, in the scene's time. */
const PLAY = { from: 0.07, to: 0.9 }
/** Mated, the black king is laid down. */
const RESIGN = { from: 0.92, to: 0.985 }
/** The part of a move's slot spent moving; the rest is a breath. */
const STRIDE = 0.72

type Standing = {
  kind: Kind
  white: boolean
  /** Square centre, 0..7 from the a-file and the first rank, moving included. */
  file: number
  rank: number
  /** Height above the board, in squares. */
  lift: number
  /** 1 on the board, 0 taken. */
  presence: number
  /** 0 upright, 1 lying down. */
  fallen: number
}

const fileOf = (square: string) => square.charCodeAt(0) - 97
const rankOf = (square: string) => square.charCodeAt(1) - 49

/** The whole board at scene time `t`, and the square the current move is for. */
export function gameAt(t: number): { pieces: Standing[]; target: [number, number, number] | null } {
  const pieces: Standing[] = START.map(([kind, white, sq]) => ({
    kind, white, file: fileOf(sq), rank: rankOf(sq), lift: 0, presence: 1,
    fallen: kind === 'king' && !white ? Math.pow(smoothstep(RESIGN.from, RESIGN.to, t), 1.6) : 0,
  }))
  const slot = (PLAY.to - PLAY.from) / (MOVES.length - 1 + STRIDE)
  let target: [number, number, number] | null = null
  for (const [i, [from, to]] of MOVES.entries()) {
    const u = clamp01((t - PLAY.from - i * slot) / (slot * STRIDE))
    if (u <= 0) break
    const [ff, fr, tf, tr] = [fileOf(from), rankOf(from), fileOf(to), rankOf(to)]
    const on = (f: number, r: number) => pieces.find((p) => p.presence > 0 && p.file === f && p.rank === r)
    const mover = on(ff, fr)
    const taken = on(tf, tr)
    if (!mover) break
    const k = smoothstep(0, 1, u)
    mover.file = ff + (tf - ff) * k
    mover.rank = fr + (tr - fr) * k
    // The horse jumps; the others are lifted just clear of the board.
    mover.lift = Math.sin(Math.PI * k) * (mover.kind === 'knight' ? 0.9 : 0.12)
    if (taken) taken.presence = 1 - smoothstep(0.55, 0.95, u)
    target = [tf, tr, Math.sin(Math.PI * clamp01(u * 0.5 + (t - PLAY.from - i * slot) / slot / 2))]
    if (u >= 1) {
      mover.file = tf
      mover.rank = tr
    }
  }
  return { pieces, target }
}

/** Adds a smooth line through the points' midpoints to the current path. */
function smooth(ctx: CanvasRenderingContext2D, pts: ReadonlyArray<readonly [number, number]>): void {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x, y] = pts[i]
    const [nx, ny] = pts[i + 1]
    ctx.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2)
  }
  const [lx, ly] = pts[pts.length - 1]
  ctx.lineTo(lx, ly)
}

/** One piece's outline at the origin, y up. `turn` 1 or -1 faces the horse. */
function tracePiece(ctx: CanvasRenderingContext2D, kind: Kind, turn: number): void {
  ctx.beginPath()
  if (kind === 'knight') {
    const foot = FOOT.map(([y, r]) => [r, y] as const)
    ctx.moveTo(-0.33, 0)
    smooth(ctx, foot.map(([r, y]) => [-r, y] as const))
    const horse = turn > 0 ? HORSE.map(([x, y]) => [-x, y] as const).reverse() : HORSE
    smooth(ctx, horse)
    smooth(ctx, [...foot].reverse())
    ctx.quadraticCurveTo(0, -0.13, -0.33, 0)
    ctx.closePath()
    return
  }
  const p = PROFILES[kind]
  ctx.moveTo(-p[0][1], 0)
  smooth(ctx, p.map(([y, r]) => [-r, y] as const))
  if (kind === 'rook') {
    // Three merlons, as on the constellation in the sky.
    for (const [x, y] of [[-0.12, 1.16], [-0.12, 1.06], [-0.055, 1.06], [-0.055, 1.16], [0.055, 1.16], [0.055, 1.06], [0.12, 1.06], [0.12, 1.16]]) {
      ctx.lineTo(x, y)
    }
    ctx.lineTo(0.235, 1.16)
  } else if (kind === 'king') {
    for (const [x, y] of [[-0.03, 1.77], [-0.085, 1.77], [-0.085, 1.83], [-0.03, 1.83], [-0.03, 1.92], [0.03, 1.92], [0.03, 1.83], [0.085, 1.83], [0.085, 1.77], [0.03, 1.77]]) {
      ctx.lineTo(x, y)
    }
  }
  smooth(ctx, p.map(([y, r]) => [r, y] as const).reverse())
  // The round foot, seen from above.
  ctx.quadraticCurveTo(0, -0.13, -p[0][1], 0)
  ctx.closePath()
}

/** The board in true perspective, seen from a few squares up. */
export type BoardView = {
  /** Where a point of the board lands, 0..7 from the a-file and the first rank.
   *  The free e-file runs up the middle of the frame.
   *  `square` is a square's width there. */
  at: (file: number, rank: number) => { x: number; y: number; square: number }
  /** Ranks (whole) that reach the frame, from the nearest to the haze. */
  first: number
  last: number
}

/** `near` below is a square's width at this distance (in squares). */
const DISTANCE = 7
/** Rank 1 starts this far away; the visitor then flies `FLIGHT` squares forward,
 *  so the whole board stays in the frame to the last move. */
const START_AT = 8.3
const FLIGHT = 1.4
const HAZE_RANK = 28

export function boardView(w: number, h: number, horizonY: number, t: number): BoardView {
  const ground = h - horizonY
  // The whole board fits a phone's width and stays small on a wide screen.
  const near = Math.min(ground * 0.3, w * 0.106)
  const focal = near * DISTANCE
  // On a tall screen the board ends higher, above the labels in the corner.
  const eye = (ground * (w > h ? 0.93 : 0.72)) / near
  const start = START_AT - t * FLIGHT
  return {
    at: (file, rank) => {
      const square = focal / Math.max(start + rank, 0.5)
      return { x: w / 2 + (file - 4) * square, y: horizonY + eye * square, square }
    },
    first: Math.floor((eye * focal) / ground - start),
    last: HAZE_RANK,
  }
}

/** The endless checkerboard; the 64 squares of the game stand out a little. */
export function drawBoard(
  ctx: CanvasRenderingContext2D,
  w: number,
  view: BoardView,
  sunX: number,
  daylight: number,
  alpha: number,
): void {
  ctx.save()
  // Squares under the sun catch the light first.
  const paint = ctx.createLinearGradient(0, 0, w, 0)
  for (let i = 0; i <= 8; i++) {
    const near = Math.exp(-Math.pow(((i / 8) * w - sunX) / (w * 0.35), 2))
    paint.addColorStop(i / 8, mixHex('#222d54', '#c8904a', daylight * (0.25 + 0.75 * near) * 0.65))
  }
  ctx.fillStyle = paint
  const { x: vx, square: unit } = view.at(4, 0)
  for (let r = view.first; r < view.last; r++) {
    const haze = smoothstep(view.last, 7, r)
    if (haze <= 0.01) continue
    const a = view.at(4, r - 0.5)
    const b = view.at(4, r + 0.5)
    const reach = Math.ceil(Math.max(vx, w - vx) / b.square) + 1
    for (const inside of [false, true]) {
      if (inside && (r < 0 || r > 7)) continue
      ctx.beginPath()
      for (let f = -reach + 4; f < reach + 4; f++) {
        // a1 is dark, as it should be.
        if ((f + r) % 2 === 0) continue
        const on = r >= 0 && r <= 7 && f >= 0 && f <= 7
        if (on !== inside) continue
        ctx.moveTo(vx + (f - 4.5) * a.square, a.y)
        ctx.lineTo(vx + (f - 3.5) * a.square, a.y)
        ctx.lineTo(vx + (f - 3.5) * b.square, b.y)
        ctx.lineTo(vx + (f - 4.5) * b.square, b.y)
        ctx.closePath()
      }
      ctx.globalAlpha = alpha * haze * (inside ? 0.72 : 0.3)
      ctx.fill()
    }
  }
  // The edge of the game's board.
  const n = view.at(4, -0.5)
  const f = view.at(4, 7.5)
  ctx.globalAlpha = alpha * (0.22 + 0.16 * daylight)
  ctx.strokeStyle = '#d8b26a'
  ctx.lineWidth = Math.max(1, unit * 0.018)
  ctx.beginPath()
  ctx.moveTo(vx - 4.5 * n.square, n.y)
  ctx.lineTo(vx - 4.5 * f.square, f.y)
  ctx.lineTo(vx + 3.5 * f.square, f.y)
  ctx.lineTo(vx + 3.5 * n.square, n.y)
  ctx.closePath()
  ctx.stroke()
  ctx.restore()
}

export type GameLight = {
  sunX: number
  sunY: number
  horizonY: number
  daylight: number
  /** 0..1: how much direct sun reaches the board. */
  sunlight: number
  alpha: number
}

/** The pieces, a little smaller than life so that they stay a quiet detail. */
const PIECE = 0.8

export function drawGame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  view: BoardView,
  v: GameLight,
): void {
  const { pieces, target } = gameAt(t)
  ctx.save()
  if (target && target[2] > 0.01) {
    const [file, rank, glow] = target
    const a = view.at(file, rank - 0.5)
    const b = view.at(file, rank + 0.5)
    ctx.globalAlpha = v.alpha * glow * 0.3
    ctx.fillStyle = '#f5c451'
    ctx.beginPath()
    ctx.moveTo(a.x - a.square / 2, a.y)
    ctx.lineTo(a.x + a.square / 2, a.y)
    ctx.lineTo(b.x + b.square / 2, b.y)
    ctx.lineTo(b.x - b.square / 2, b.y)
    ctx.closePath()
    ctx.fill()
  }
  const tone = (night: string, day: string) => mixHex(night, day, clamp01(v.daylight * 1.1))
  const WHITE = [tone('#7f7088', '#e6d3ae'), tone('#48517f', '#b09c82'), tone('#222a4d', '#5f5460')]
  const BLACK = [tone('#634a66', '#8a6844'), tone('#1c2245', '#332727'), tone('#090b1a', '#17121a')]
  // Falling, the king comes a little forward, clear of the bishop beside him.
  for (const p of pieces) p.rank -= 0.5 * p.fallen
  // Far pieces first.
  pieces.sort((p, q) => q.rank - p.rank)
  for (const p of pieces) {
    if (p.presence <= 0.01) continue
    const at = view.at(p.file, p.rank)
    const s = at.square * PIECE
    const tall = HEIGHT[p.kind] * s
    if (at.y - tall > h) continue
    const a = v.alpha * p.presence
    // The lit side turns with the sun as it passes the piece.
    const side = Math.max(-1, Math.min(1, (v.sunX - at.x) / (w * 0.16)))

    // The shadow falls away from the sun, long while it stands low.
    if (v.sunlight > 0.01) {
      const up = Math.max(v.horizonY - v.sunY, h * 0.03)
      const len = Math.min((tall * (at.y - v.horizonY)) / up, s * 2.4) + s * 0.15
      const lean = ((at.x - v.sunX) / Math.max(at.y - v.sunY, 1)) * len
      const g = ctx.createLinearGradient(at.x, at.y, at.x + lean, at.y + len)
      g.addColorStop(0, rgba('#05060c', 0.5))
      g.addColorStop(1, rgba('#05060c', 0))
      ctx.globalAlpha = a * v.sunlight
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo(at.x - s * 0.28, at.y)
      ctx.lineTo(at.x + s * 0.28, at.y)
      ctx.lineTo(at.x + lean + s * 0.3, at.y + len)
      ctx.lineTo(at.x + lean - s * 0.3, at.y + len)
      ctx.closePath()
      ctx.fill()
    }

    const [light, body, dark] = p.white ? WHITE : BLACK
    const paint = ctx.createLinearGradient(-0.34, 0, 0.34, 0)
    const right = 0.5 + 0.5 * side
    paint.addColorStop(0, mixHex(body, dark, right))
    paint.addColorStop(0.5 + 0.36 * side, light)
    paint.addColorStop(1, mixHex(dark, body, right))

    const turn = p.white ? 1 : -1
    // The board is polished: a faint mirror image under the foot.
    ctx.save()
    ctx.translate(at.x, at.y + p.lift * s)
    ctx.scale(s, s * 0.7)
    tracePiece(ctx, p.kind, turn)
    ctx.globalAlpha = a * (1 - p.fallen) * (p.white ? 0.1 : 0.2)
    ctx.fillStyle = paint
    ctx.fill()
    ctx.restore()
    ctx.save()
    ctx.translate(at.x, at.y - p.lift * s)
    ctx.scale(s, -s)
    if (p.fallen > 0) {
      // Over the edge of its foot.
      ctx.translate(0.3, 0)
      ctx.rotate(-1.42 * p.fallen)
      ctx.translate(-0.3, 0)
    }
    tracePiece(ctx, p.kind, turn)
    ctx.globalAlpha = a
    ctx.fillStyle = paint
    ctx.fill()
    ctx.restore()
  }
  ctx.restore()
}
