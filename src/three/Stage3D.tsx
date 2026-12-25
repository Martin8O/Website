/**
 * The 3D augmentation stage (L2 / E1) — a transparent R3F canvas riding one
 * layer ABOVE the 2D world and still under every DOM layer. The 2D stage
 * keeps painting every scene (it is the fallback by design); this layer adds
 * true depth for the themes registered in `RENDERERS_3D`.
 *
 * Engine duties mirror `CanvasStage`: DPR capped at 2, zero per-frame React
 * (the frame controller reads `scrollProgress` imperatively and mutates one
 * shared snapshot), the same eased-pointer semantics, and `flat` rendering
 * (no tone mapping) so shader hexes match the 2D palette exactly. Mounted
 * ONLY when `useWorldMode()` says '3d' — reduced motion / no WebGL2 /
 * `?world=2d` never even fetch this chunk.
 */

import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { CHAPTER_WEIGHTS, type Chapter, type Theme } from '../data/chapters'
import { chapterPosition } from '../timeline'
import { getScrollProgress, isStoryCovered, subscribeStoryCover } from '../scroll/scrollStore'
import { tickRuntimeFpsGuard } from './worldMode'
import { buildRuns, resolveSceneFrame } from '../canvas/sceneTimeline'
import { RENDERERS_3D, type FlightRig } from './registry3d'
import { buildFlightPath, flightPoseAt, createPose } from './flightMath'
import { createFrame3D, writeSlot3D, type Frame3D } from './frame3d'
import { STAGE_FOV } from './scenes3d/Starfield'
import { canvasDpr, getResStep, shadowScale, subscribeResStep } from '../canvas/resolution'
import styles from './Stage3D.module.css'

/** Camera micro-parallax, world units at full pointer presence. A pure
 *  TRANSLATION (never a re-aim): near stars answer more than far ones —
 *  that difference IS the depth read. Applied along the camera's own
 *  right/up axes, so it composes with any flight heading. */
const PARALLAX_X = 0.55
const PARALLAX_Y = 0.4

/** This canvas's ratio: the 2D engine's rule (resolution.ts) at the current
 *  device density and adaptive step. Read as state and passed as the `dpr`
 *  PROP, because R3F re-applies that prop on every container resize — a ratio
 *  lowered only through `setDpr` would spring back to full on the first
 *  rotation of a device that needed it low. Resize also covers a window moved
 *  to a display of another density. */
const stageDpr = () => canvasDpr(window.devicePixelRatio, getResStep())
const subscribeStageDpr = (fn: () => void) => {
  const offStep = subscribeResStep(fn)
  window.addEventListener('resize', fn)
  return () => {
    offStep()
    window.removeEventListener('resize', fn)
  }
}

export function Stage3D({
  chapters,
  onContextLost,
}: {
  chapters: readonly Chapter[]
  /** The browser took the WebGL context away (see glRecovery.ts). */
  onContextLost: () => void
}) {
  const frame = useRef(createFrame3D()).current
  const runs = useMemo(() => buildRuns(chapters), [chapters])
  // The shared world's flight rig (E2): one scroll-driven camera path, baked
  // once — every scene anchors its world-space volume on it.
  const flight = useMemo<FlightRig>(
    () => ({ path: buildFlightPath(runs, chapters.length), runs, count: chapters.length }),
    [runs, chapters.length],
  )
  // One scene instance per REGISTERED theme present in the story — themes
  // mapped to null are carried by the 2D world alone.
  const themes = useMemo(() => {
    const seen: Theme[] = []
    for (const run of runs) {
      if (RENDERERS_3D[run.theme] && !seen.includes(run.theme)) seen.push(run.theme)
    }
    return seen
  }, [runs])

  // Pause the whole R3F loop while a full-screen dialog covers the world
  // (Tier-1 mobile perf) — the transparent canvas keeps its last frame frozen
  // behind the panel; resumes the instant the dialog closes.
  const covered = useSyncExternalStore(subscribeStoryCover, isStoryCovered, isStoryCovered)
  const dpr = useSyncExternalStore(subscribeStageDpr, stageDpr, stageDpr)

  return (
    <div className={styles.stage} aria-hidden="true">
      <Canvas
        // Freeze the loop when a dialog covers the world; 'always' otherwise.
        frameloop={covered ? 'never' : 'always'}
        // No tone mapping: additive star hexes must match the 2D CSS palette.
        flat
        // Real shadow maps for the hero beats (ballet noon rig, climb
        // morning key). MUST be the prop, not a scene effect: R3F's
        // configure() re-asserts `shadowMap.enabled = !!shadows` on every
        // Canvas re-render, silently switching off anything an effect set.
        // Costs nothing outside the beats — only their keys cast, and they
        // are culled/off with the scenes.
        // 'percentage' = PCFShadowMap. three 0.182 no longer filters the "soft" type
        // that a bare `shadows` picks: its shaders fall back to hard, blocky edges.
        shadows="percentage"
        dpr={dpr}
        // Smooth edges where a pixel is large enough to show the steps; a dense
        // display does not need them and would pay for four times the pixels.
        gl={{ alpha: true, antialias: window.devicePixelRatio < 1.5, powerPreference: 'high-performance' }}
        // far 480 (was 130): the Bagram C-17 takes off from the FAR runway
        // strip (z ≈ −450) and would be frustum-clipped nearer. Every other
        // scene's geometry sits well inside 130 (star clouds bottom out at
        // depth ~80), so the extra range is unused there — no visual change,
        // only the desert transport gains its far runway.
        camera={{ fov: STAGE_FOV, near: 0.1, far: 480, position: [0, 0, 0] }}
      >
        <ContextLossWatch onLost={onContextLost} />
        <FrameController flight={flight} frame={frame} />
        {themes.map((theme) => {
          const Scene = RENDERERS_3D[theme]!
          return <Scene key={theme} theme={theme} frame={frame} flight={flight} />
        })}
      </Canvas>
    </div>
  )
}

/** Reports a lost context. The listener goes with the layer: R3F drops the
 *  context on purpose after an unmount, and that one is no accident. */
function ContextLossWatch({ onLost }: { onLost: () => void }) {
  const canvas = useThree((s) => s.gl.domElement)
  useEffect(() => {
    canvas.addEventListener('webglcontextlost', onLost)
    return () => canvas.removeEventListener('webglcontextlost', onLost)
  }, [canvas, onLost])
  return null
}

// Hot-path scratch — module-level so the frame loop allocates nothing.
const _pose = createPose()
const _fwd = new THREE.Vector3()
const _right = new THREE.Vector3()
const _up = new THREE.Vector3()
const _rolledUp = new THREE.Vector3()
const _lookM = new THREE.Matrix4()
const _ZERO = new THREE.Vector3(0, 0, 0)
const _WORLD_UP = new THREE.Vector3(0, 1, 0)

/**
 * Resolves the scene timeline once per frame — priority −1, so every scene's
 * own useFrame reads a snapshot that is already this frame's truth — and
 * flies the camera: flight-path pose first (E2), then the pointer
 * micro-parallax as a translation along the pose's own right/up axes.
 */
function FrameController({ flight, frame }: { flight: FlightRig; frame: Frame3D }) {
  const { runs, count } = flight
  // Pointer channel — the CanvasStage semantics: target on move, presence
  // fades in on arrival / out on leave, blur and touch lift; positions are
  // viewport-normalized so no resize handling is needed.
  const ptr = useRef({ tx: 0.5, ty: 0.5, ta: 0, x: 0.5, y: 0.5, a: 0 }).current
  // Whether this frame has anything to draw: a theme with a 3D scene, and in
  // it something actually visible. Chapters carried by the 2D world alone
  // (calm, bitcoin, dev, offer) and the stretches between two aircraft beats
  // skip the GPU draw entirely and hide the canvas, so the compositor stops
  // blending an empty full-screen layer over the 2D world. Scene useFrames
  // keep running (their parking and fade logic needs every frame); only the
  // draw is skipped.
  const live = useRef({ themed: true, shown: true }).current

  // Dev-only verification hook (the __paintFrame idiom): tooling reads the
  // live frame snapshot to assert the 3D layer tracks the 2D timeline.
  // Stripped from prod builds.
  useEffect(() => {
    if (!import.meta.env.DEV) return
    const host = window as unknown as { __frame3d?: Frame3D }
    host.__frame3d = frame
    return () => {
      delete host.__frame3d
    }
  }, [frame])

  // Dev-only GPU accounting hook (M-DEBUG memory probes): renderer.info
  // texture/geometry counts + the scene root, so a harness can verify the
  // hero scenes' GPU parking actually releases resources. Stripped from prod.
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  useEffect(() => {
    if (!import.meta.env.DEV) return
    const host = window as unknown as { __gl3d?: { gl: THREE.WebGLRenderer; scene: THREE.Scene } }
    host.__gl3d = { gl, scene }
    return () => {
      delete host.__gl3d
    }
  }, [gl, scene])

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      ptr.tx = e.clientX / Math.max(window.innerWidth, 1)
      ptr.ty = e.clientY / Math.max(window.innerHeight, 1)
      if (ptr.ta === 0 && ptr.a < 0.01) {
        // Arriving from nothing: snap the position, ease only the presence.
        ptr.x = ptr.tx
        ptr.y = ptr.ty
      }
      ptr.ta = 1
    }
    const onPointerGone = () => {
      ptr.ta = 0
    }
    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') ptr.ta = 0
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    window.addEventListener('pointercancel', onPointerGone, { passive: true })
    window.addEventListener('blur', onPointerGone)
    document.documentElement.addEventListener('pointerleave', onPointerGone)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerGone)
      window.removeEventListener('blur', onPointerGone)
      document.documentElement.removeEventListener('pointerleave', onPointerGone)
    }
  }, [ptr])

  useFrame((state, delta) => {
    // Near-zero-cost runtime FPS watchdog (mobile audit §5): a weak phone that
    // cleared the static gate but crawls in 3D gets dropped to 2D. Piggybacks
    // on this loop's own delta; disarms itself early (see worldMode).
    tickRuntimeFpsGuard(delta * 1000)
    const pos = chapterPosition(getScrollProgress(), count, CHAPTER_WEIGHTS)
    const resolved = resolveSceneFrame(pos, runs, count)
    frame.pos = pos
    frame.time = state.clock.elapsedTime
    let n = 0
    if (resolved) {
      writeSlot3D(frame.slots[0], resolved.base)
      n = 1
      if (resolved.incoming) {
        writeSlot3D(frame.slots[1], resolved.incoming)
        n = 2
      }
    }
    frame.count = n
    live.themed =
      !!resolved &&
      (RENDERERS_3D[resolved.base.run.theme] != null ||
        (resolved.incoming != null && RENDERERS_3D[resolved.incoming.run.theme] != null))

    // Ease the pointer with the 2D engine's constants.
    ptr.x += (ptr.tx - ptr.x) * 0.1
    ptr.y += (ptr.ty - ptr.y) * 0.1
    ptr.a += (ptr.ta - ptr.a) * 0.06
    frame.pointer.x = ptr.x
    frame.pointer.y = ptr.y
    frame.pointer.a = ptr.a

    // Fly the path: pose at this scroll position → shared snapshot + camera.
    flightPoseAt(flight.path, pos, _pose)
    frame.camera.x = _pose.x
    frame.camera.y = _pose.y
    frame.camera.z = _pose.z
    frame.camera.fx = _pose.fx
    frame.camera.fy = _pose.fy
    frame.camera.fz = _pose.fz
    frame.camera.roll = _pose.roll

    // Orientation from the pose alone (never from the parallax-offset eye —
    // the micro-parallax stays a pure translation): aim −z down the forward,
    // then bank by rolling the up vector around it.
    _fwd.set(_pose.fx, _pose.fy, _pose.fz)
    _right.crossVectors(_fwd, _WORLD_UP).normalize()
    _up.crossVectors(_right, _fwd)
    _rolledUp
      .copy(_up)
      .multiplyScalar(Math.cos(_pose.roll))
      .addScaledVector(_right, Math.sin(_pose.roll))
    _lookM.lookAt(_ZERO, _fwd, _rolledUp)
    state.camera.quaternion.setFromRotationMatrix(_lookM)

    const ox = (ptr.x - 0.5) * PARALLAX_X * ptr.a
    const oy = -(ptr.y - 0.5) * PARALLAX_Y * ptr.a
    state.camera.position.set(
      _pose.x + _right.x * ox + _up.x * oy,
      _pose.y + _right.y * ox + _up.y * oy,
      _pose.z + _right.z * ox + _up.z * oy,
    )
  }, -1)

  // Adaptive resolution (canvas/resolution.ts): a step decided by the 2D
  // engine's pace guard lowers this canvas's ratio too (the Canvas `dpr`
  // prop), and from the first step halves every shadow map. Lights are
  // re-checked on each step and every ~2 s while stepped, so a hero built
  // later (its own mapSize.set at build time) is brought in line as well.
  const shadowCheck = useRef({ dirty: false, frames: 0 }).current
  useEffect(
    () =>
      subscribeResStep(() => {
        shadowCheck.dirty = true
      }),
    [shadowCheck],
  )

  // Render takeover (a positive priority replaces R3F's own draw): draw only
  // while a 3D theme owns part of the frame AND one of its objects is visible
  // (every scene's own useFrame has decided that by now). The canvas is
  // re-shown in the same tick as its first fresh draw, so a stale frame never
  // flashes.
  useFrame(({ gl: renderer, scene: root, camera }) => {
    if (getResStep() > 0 && ++shadowCheck.frames >= 120) shadowCheck.dirty = true
    if (shadowCheck.dirty) {
      shadowCheck.dirty = false
      shadowCheck.frames = 0
      fitShadowMaps(root, shadowScale(getResStep()))
    }
    const now = live.themed && hasVisibleDrawable(root)
    if (now) renderer.render(root, camera)
    if (now !== live.shown) {
      live.shown = now
      renderer.domElement.style.visibility = now ? '' : 'hidden'
    }
  }, 1)

  return null
}

/** Whether anything under `o` would be drawn. Scenes hide whole subtrees while
 *  off-beat, so an empty frame is decided in a handful of steps and a full one
 *  at its first mesh. */
function hasVisibleDrawable(o: THREE.Object3D): boolean {
  if (!o.visible) return false
  const d = o as Partial<THREE.Mesh & THREE.Points & THREE.Line & THREE.Sprite>
  if (d.isMesh || d.isPoints || d.isLine || d.isSprite) return true
  for (const child of o.children) if (hasVisibleDrawable(child)) return true
  return false
}

/** Sizes every shadow-casting light's map to its built size × `scale`. The
 *  built size is remembered on first sight; a changed size drops the current
 *  map so three.js re-allocates it at the new size on the next draw. */
function fitShadowMaps(root: THREE.Object3D, scale: number) {
  root.traverse((o) => {
    const light = o as THREE.Light
    if (!light.isLight || !light.castShadow || !light.shadow) return
    const base = (light.userData.baseShadowSize as number | undefined) ?? light.shadow.mapSize.x
    light.userData.baseShadowSize = base
    const size = Math.max(256, Math.round(base * scale))
    if (light.shadow.mapSize.x === size) return
    light.shadow.mapSize.set(size, size)
    if (light.shadow.map) {
      light.shadow.map.dispose()
      light.shadow.map = null
    }
  })
}
