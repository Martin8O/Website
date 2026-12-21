import { useCallback, useEffect, useRef, useState } from 'react'

/** Fresh starts allowed per visit — a GPU that keeps resetting stays in 2D. */
const MAX_RESTARTS = 2
/** Lets the driver settle before a new context is asked for (ms). */
const RESTART_DELAY_MS = 2000

/**
 * What to do when the browser takes the 3D layer's WebGL context away (a GPU
 * reset, or a phone reclaiming memory from a background tab). The layer is
 * unmounted, which hands every hero back to the 2D world, and later mounted
 * afresh. Restoring in place is not enough: three re-uploads models and
 * textures, but the baked environment light is a render target and stays
 * empty, so the aircraft would come back at about half their brightness.
 */
export function useGlRecovery(): { glAlive: boolean; onContextLost: () => void } {
  const [glAlive, setGlAlive] = useState(true)
  const losses = useRef(0)
  const onContextLost = useCallback(() => {
    losses.current++
    setGlAlive(false)
  }, [])

  useEffect(() => {
    if (glAlive || losses.current > MAX_RESTARTS) return
    let timer = 0
    // Only while the tab is in view: a hidden one is what loses contexts.
    const arm = () => {
      window.clearTimeout(timer)
      if (!document.hidden) timer = window.setTimeout(() => setGlAlive(true), RESTART_DELAY_MS)
    }
    arm()
    document.addEventListener('visibilitychange', arm)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', arm)
    }
  }, [glAlive])

  return { glAlive, onContextLost }
}
