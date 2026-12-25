import { describe, expect, it } from 'vitest'
import { boardView, gameAt } from './originChess'

const alive = (t: number) => gameAt(t).pieces.filter((p) => p.presence > 0)
const on = (t: number, square: string) =>
  alive(t).find((p) => p.file === square.charCodeAt(0) - 97 && p.rank === square.charCodeAt(1) - 49)

describe('the opening game', () => {
  it('starts from the known middlegame and holds before the first move', () => {
    expect(alive(0)).toHaveLength(25)
    expect(gameAt(-1)).toEqual(gameAt(0))
  })

  it('ends in the mate: rook d8 and bishop g5 against the king on e8', () => {
    for (const t of [1, 2]) {
      expect(alive(t)).toHaveLength(20)
      expect(on(t, 'd8')).toMatchObject({ kind: 'rook', white: true })
      expect(on(t, 'g5')).toMatchObject({ kind: 'bishop', white: true })
      expect(on(t, 'e8')).toMatchObject({ kind: 'king', white: false, fallen: 1 })
      expect(on(t, 'b8')).toMatchObject({ kind: 'knight', white: false })
      expect(alive(t).some((p) => p.kind === 'queen' && p.white)).toBe(false)
    }
  })

  it('moves one piece at a time and never leaves two on one square', () => {
    for (let t = 0; t <= 1; t += 0.002) {
      const live = alive(t)
      expect(live.filter((p) => p.file % 1 !== 0 || p.rank % 1 !== 0).length).toBeLessThanOrEqual(1)
      const resting = live.filter((p) => p.presence === 1).map((p) => `${p.file},${p.rank}`)
      expect(new Set(resting).size).toBe(resting.length)
    }
  })
})

describe('boardView', () => {
  it('fills the ground to the bottom edge and keeps the board in the frame', () => {
    for (const [w, h] of [[1600, 900], [3440, 1440], [390, 844], [820, 1180], [844, 390]] as const) {
      for (const t of [0, 0.5, 1]) {
        const view = boardView(w, h, h * 0.68, t)
        expect(view.at(4, view.first - 0.5).y).toBeGreaterThanOrEqual(h)
        expect(view.at(0, 1).x).toBeGreaterThan(0)
        expect(view.at(7, 1).x).toBeLessThan(w)
        expect(view.at(4, 0).y).toBeLessThan(h)
      }
    }
  })
})
