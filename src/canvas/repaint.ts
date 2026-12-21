/**
 * The canvas loop's "something new can be drawn" signal. Under reduced motion
 * the loop repaints only when the story scrolls, so anything that arrives
 * later — a lazy scene chunk, a decoded picture — must ask for a frame, or a
 * parked visitor keeps looking at the world without it. The loop compares the
 * epoch each frame; with motion on it repaints anyway and this costs nothing.
 */
let epoch = 0

export function requestRepaint(): void {
  epoch++
}

export function repaintEpoch(): number {
  return epoch
}

/** An image for a scene to draw once loaded; its arrival asks for a repaint. */
export function loadSceneImage(url: string): HTMLImageElement {
  const img = new Image()
  img.onload = requestRepaint
  img.src = url
  return img
}
