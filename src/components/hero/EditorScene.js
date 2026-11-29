import { Game, Scene, AUTO, Scale, BlendModes } from 'phaser'
import {
  HEX,
  MEMBRANE,
  buildModel,
  project,
  newPoint,
  spawnPacket,
  packetPoint,
  stepPackets,
  outcomeKey,
} from './lattice'

/*
 * The hero as an editor viewport. This module is loaded lazily, after first
 * paint, so the page never waits on it.
 *
 *   blueprint  guides draft in: axes, the shell outline, the membrane ring.
 *   build      a build cursor snaps across the grid placing the policy core,
 *              then every node of the shell; edges wire in as their two ends
 *              land. The projects are placed last.
 *   play       guides dim, the core pulses once and signals start flowing.
 *              Each decision at the membrane throws a small burst of sparks.
 *
 * Everything is drawn in device pixels (`k` = devicePixelRatio) and the canvas
 * is zoomed back down to CSS size, so lines stay crisp on retina screens.
 */

const GRID = 24 // CSS px. Matches the .blueprint-grid background in index.css.
const T_GUIDES = 0.9
const T_CORE = 0.55
const T_NODES = 2.6
const T_ANCHORS = 0.7
const T_PLAY = T_GUIDES + T_CORE + T_NODES + T_ANCHORS

const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3)

class EditorScene extends Scene {
  constructor() {
    super('editor')
  }

  init(data) {
    this.opts = data
    this.k = data.dpr
  }

  create() {
    const { anchors } = this.opts
    this.model = buildModel(anchors)
    const { nodes, core } = this.model

    this.view = { yaw: 0, pitch: -0.2, cx: 0, cy: 0, scale: 1 }
    this.projected = nodes.map(newPoint)
    this.coreProjected = core.map(newPoint)
    this.tmp = newPoint()
    this.tmp2 = newPoint()

    // Placement schedule: when each shell node lands. Fibonacci order is a
    // top-to-bottom spiral, so the shell prints like a sweep.
    const { anchorStart } = this.model
    const t0 = T_GUIDES + T_CORE
    this.placeAt = nodes.map((_, i) =>
      i < anchorStart
        ? t0 + (i / anchorStart) * T_NODES
        : t0 + T_NODES + ((i - anchorStart) / Math.max(1, nodes.length - anchorStart)) * T_ANCHORS,
    )
    this.edgeAt = this.model.edges.map(([a, b]) => Math.max(this.placeAt[a], this.placeAt[b]))

    this.clock = 0
    this.spin = 0
    this.pointer = { x: 0, y: 0, tx: 0, ty: 0, px: -9999, py: -9999 }
    this.cursor = { x: 0, y: 0, ready: false }
    this.packets = []
    this.spawnClock = 0
    this.phase = ''
    this.lastCount = -1

    this.guides = this.add.graphics()
    this.lines = this.add.graphics()
    this.dots = this.add.graphics()
    this.overlay = this.add.graphics()

    // One soft spark texture, tinted per outcome.
    const s = 8 * this.k
    const tex = this.make.graphics({ x: 0, y: 0 }, false)
    tex.fillStyle(0xffffff, 1)
    tex.fillCircle(s / 2, s / 2, s / 2)
    tex.generateTexture('spark', s, s)
    tex.destroy()

    const sparkConfig = (tint) => ({
      emitting: false,
      lifespan: { min: 380, max: 820 },
      speed: { min: 18 * this.k, max: 70 * this.k },
      scale: { start: 0.42, end: 0 },
      alpha: { start: 0.9, end: 0 },
      tint,
      blendMode: BlendModes.ADD,
    })
    this.sparks = {
      aqua: this.add.particles(0, 0, 'spark', sparkConfig(HEX.aqua)),
      amber: this.add.particles(0, 0, 'spark', sparkConfig(HEX.amber)),
      red: this.add.particles(0, 0, 'spark', sparkConfig(HEX.red)),
    }

    this.onMove = (e) => {
      const p = this.pointer
      p.tx = (e.clientX / window.innerWidth) * 2 - 1
      p.ty = (e.clientY / window.innerHeight) * 2 - 1
      const rect = this.game.canvas.getBoundingClientRect()
      p.px = (e.clientX - rect.left) * this.k
      p.py = (e.clientY - rect.top) * this.k
    }
    this.onLeave = () => {
      this.pointer.px = -9999
      this.pointer.py = -9999
    }
    window.addEventListener('pointermove', this.onMove, { passive: true })
    document.addEventListener('pointerleave', this.onLeave)
    this.events.once('shutdown', () => {
      window.removeEventListener('pointermove', this.onMove)
      document.removeEventListener('pointerleave', this.onLeave)
    })
  }

  setPhase(phase, detail = '') {
    if (phase === this.phase && detail === this.lastDetail) return
    this.phase = phase
    this.lastDetail = detail
    this.opts.onStatus?.(phase, detail)
  }

  update(_, deltaMs) {
    const dt = Math.min(0.05, deltaMs / 1000)
    this.clock += dt
    const t = this.clock
    const { k, view, pointer } = this
    const w = this.scale.width
    const h = this.scale.height

    view.cx = w * 0.5
    view.cy = h * 0.5
    view.scale = Math.min(w, h) * 0.4

    pointer.x += (pointer.tx - pointer.x) * 0.04
    pointer.y += (pointer.ty - pointer.y) * 0.04
    const live = t >= T_PLAY
    // The model is turned slowly while it is being built, then drifts freely.
    this.spin += dt * (this.opts.hoverRef?.current ? 0.015 : live ? 0.06 : 0.03)
    view.yaw = Math.sin(this.spin) * 0.55 + pointer.x * 0.35
    view.pitch = -0.2 + pointer.y * 0.22

    const { nodes, anchorStart, anchorPoints } = this.model
    for (let i = 0; i < nodes.length; i++) project(nodes[i], view, this.projected[i])

    // Status line for the DOM overlay.
    if (t < T_GUIDES) this.setPhase('blueprint')
    else if (!live) {
      const placed = this.placeAt.filter((p) => p <= t).length
      const bucket = Math.floor(placed / 5) * 5
      if (bucket !== this.lastCount) {
        this.lastCount = bucket
        this.setPhase('build', `${String(Math.min(placed, nodes.length)).padStart(3, '0')}/${nodes.length}`)
      }
    } else this.setPhase('play')

    this.drawGuides(t, w, h)
    this.drawLattice(t)
    this.drawCore(t)

    if (live) {
      this.spawnClock += dt
      if (this.spawnClock > 0.42 && this.packets.length < 14) {
        this.spawnClock = 0
        this.packets.push(spawnPacket(this.model))
      }
      stepPackets(this.packets, dt, (p) => {
        const at = project(packetPoint(this.model, p, p.t), view, this.tmp)
        this.sparks[outcomeKey(p)].explode(p.outcome === 'allow' ? 4 : 9, at.x, at.y)
      })
    }
    this.drawSignals()
    this.drawCursor(t)

    // Project anchors: rings on canvas, labels as real DOM links.
    const anchorsOut = []
    for (let i = 0; i < anchorPoints.length; i++) {
      const idx = anchorStart + i
      const p = this.projected[idx]
      const on = ease((t - this.placeAt[idx]) / 0.35)
      anchorsOut.push({ x: p.x / k, y: p.y / k, depth: p.depth, placed: on })
      if (on <= 0) continue
      this.dots.lineStyle(1 * k, HEX.aqua, (0.35 + p.depth * 0.6) * on)
      this.dots.strokeCircle(p.x, p.y, (5.5 + (1 - on) * 10) * k)
      this.dots.fillStyle(HEX.aqua, (0.6 + p.depth * 0.4) * on)
      this.dots.fillCircle(p.x, p.y, 2 * k)
    }
    this.opts.onAnchors?.(anchorsOut)
  }

  drawGuides(t, w, h) {
    const g = this.guides
    const { k, view } = this
    g.clear()
    const draft = ease(t / T_GUIDES)
    // Guides are loud while drafting, then settle to a faint construction layer.
    const settle = t < T_PLAY ? 1 : Math.max(0.28, 1 - (t - T_PLAY) * 1.2)
    const a = draft * settle

    // Axes through the core, drawn outward from the centre.
    g.lineStyle(1 * k, HEX.aqua, 0.22 * a)
    const ax = (w / 2) * draft
    const ay = (h / 2) * draft
    g.lineBetween(view.cx - ax, view.cy, view.cx + ax, view.cy)
    g.lineBetween(view.cx, view.cy - ay, view.cx, view.cy + ay)

    // Shell outline and membrane ring, drafted as arcs.
    const end = -Math.PI / 2 + Math.PI * 2 * draft
    const shellR = view.scale * 1.02
    const membraneR = MEMBRANE * view.scale * 1.12
    g.lineStyle(1 * k, HEX.node, 0.28 * a)
    g.beginPath()
    g.arc(view.cx, view.cy, shellR, -Math.PI / 2, end, false)
    g.strokePath()
    g.lineStyle(1 * k, HEX.aqua, 0.4 * a)
    g.beginPath()
    g.arc(view.cx, view.cy, membraneR, -Math.PI / 2, end, false)
    g.strokePath()

    // Bounding box with corner ticks around the shell.
    const box = shellR * 1.08
    const tick = 10 * k
    g.lineStyle(1 * k, HEX.aqua, 0.5 * a)
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const x = view.cx + sx * box
      const y = view.cy + sy * box
      g.lineBetween(x, y, x - sx * tick, y)
      g.lineBetween(x, y, x, y - sy * tick)
    }
    // Ruler ticks along the top edge of the box.
    g.lineStyle(1 * k, HEX.node, 0.3 * a)
    const step = GRID * k
    for (let x = view.cx - box + step; x < view.cx + box; x += step) {
      g.lineBetween(x, view.cy - box, x, view.cy - box + 4 * k)
    }
  }

  drawLattice(t) {
    const { k, pointer } = this
    const lines = this.lines
    const dots = this.dots
    lines.clear()
    dots.clear()
    const { edges, anchorStart } = this.model

    for (let e = 0; e < edges.length; e++) {
      const grow = ease((t - this.edgeAt[e]) / 0.3)
      if (grow <= 0) continue
      const [a, b] = edges[e]
      const pa = this.projected[a]
      const pb = this.projected[b]
      const depth = (pa.depth + pb.depth) / 2
      const isAnchor = a >= anchorStart || b >= anchorStart
      const alpha = (isAnchor ? 0.1 : 0.035) + depth * (isAnchor ? 0.3 : 0.17)
      // Draw from whichever end landed last toward the other, like a wire being run.
      const [from, to] = this.placeAt[a] >= this.placeAt[b] ? [pa, pb] : [pb, pa]
      lines.lineStyle(1 * k, isAnchor ? HEX.aqua : HEX.node, alpha * (0.6 + 0.4 * grow))
      lines.lineBetween(from.x, from.y, from.x + (to.x - from.x) * grow, from.y + (to.y - from.y) * grow)
    }

    const scanR = 110 * k
    for (let i = 0; i < anchorStart; i++) {
      const since = t - this.placeAt[i]
      if (since < 0) continue
      const p = this.projected[i]
      const dist = Math.hypot(p.x - pointer.px, p.y - pointer.py)
      const lit = t >= T_PLAY && dist < scanR ? 1 - dist / scanR : 0
      if (lit > 0 && p.depth > 0.35) {
        lines.lineStyle(1 * k, HEX.aqua, lit * 0.22)
        lines.lineBetween(pointer.px, pointer.py, p.x, p.y)
      }
      // A freshly placed node flashes bright, then settles into the lattice.
      const pop = Math.max(0, 1 - since / 0.4)
      const r = (0.6 + p.depth * 1.5 + lit * 1.4 + pop * 1.6) * k
      if (lit > 0.05 || pop > 0) {
        dots.fillStyle(HEX.aqua, Math.min(1, 0.4 + lit * 0.6 + pop * 0.6))
      } else {
        dots.fillStyle(HEX.node, 0.18 + p.depth * 0.62)
      }
      dots.fillCircle(p.x, p.y, r)
      if (pop > 0) {
        dots.lineStyle(1 * k, HEX.aqua, pop * 0.6)
        dots.strokeCircle(p.x, p.y, (2 + (1 - pop) * 7) * k)
      }
    }
  }

  drawCore(t) {
    const { k, view } = this
    const g = this.overlay
    g.clear()
    const coreStart = T_GUIDES
    const on = ease((t - coreStart) / T_CORE)
    if (on <= 0) return

    const centre = project([0, 0, 0], view, this.tmp)
    const membraneR = MEMBRANE * view.scale * centre.f

    // Glow, built from a few stacked translucent discs.
    for (let i = 4; i >= 1; i--) {
      g.fillStyle(HEX.aqua, 0.028 * on)
      g.fillCircle(centre.x, centre.y, membraneR * (0.5 + i * 0.28))
    }

    // Dashed membrane, rotating once the system is live.
    const dashes = 48
    const offset = t >= T_PLAY ? (t - T_PLAY) * 0.12 : 0
    g.lineStyle(1 * k, HEX.aqua, 0.45 * on)
    for (let i = 0; i < dashes * on; i++) {
      const a0 = offset + (i / dashes) * Math.PI * 2
      g.beginPath()
      g.arc(centre.x, centre.y, membraneR, a0, a0 + (Math.PI * 2) / dashes / 2.5, false)
      g.strokePath()
    }

    // Play: one shock ring from the core as the system goes live.
    if (t >= T_PLAY && t < T_PLAY + 1.2) {
      const p = (t - T_PLAY) / 1.2
      g.lineStyle(1.5 * k, HEX.aqua, (1 - p) * 0.7)
      g.strokeCircle(centre.x, centre.y, membraneR * (1 + p * 2.4))
    }

    // Inner counter-rotating cluster.
    const saved = view.yaw
    view.yaw = -this.spin * 1.7
    const { core, coreEdges } = this.model
    for (let i = 0; i < core.length; i++) project(core[i], view, this.coreProjected[i])
    view.yaw = saved
    g.lineStyle(1 * k, HEX.aqua, 0.28 * on)
    for (const [a, b] of coreEdges) {
      const pa = this.coreProjected[a]
      const pb = this.coreProjected[b]
      g.lineBetween(pa.x, pa.y, pb.x, pb.y)
    }
    for (const p of this.coreProjected) {
      g.fillStyle(HEX.aqua, (0.45 + p.depth * 0.5) * on)
      g.fillCircle(p.x, p.y, (0.8 + p.depth * 1.1) * k)
    }
  }

  drawSignals() {
    const { k, view } = this
    const g = this.overlay
    for (const p of this.packets) {
      const head = project(packetPoint(this.model, p, p.t), view, this.tmp)
      const tailT = p.phase === 'returning' ? p.t + 0.07 : Math.max(0, p.t - 0.07)
      const tail = project(packetPoint(this.model, p, tailT), view, this.tmp2)
      const color = HEX[outcomeKey(p)]
      const alpha = Math.max(0, Math.min(1, p.fade)) * (0.45 + head.depth * 0.55)
      // Trail in three fading segments.
      for (let s = 0; s < 3; s++) {
        const a0 = s / 3
        const a1 = (s + 1) / 3
        g.lineStyle(1.4 * k, color, alpha * a1)
        g.lineBetween(
          tail.x + (head.x - tail.x) * a0,
          tail.y + (head.y - tail.y) * a0,
          tail.x + (head.x - tail.x) * a1,
          tail.y + (head.y - tail.y) * a1,
        )
      }
      g.fillStyle(color, alpha)
      g.fillCircle(head.x, head.y, 1.8 * k)
      if (p.phase === 'held') {
        const ring = 3 + ((p.hold * 9) % 9)
        g.lineStyle(1 * k, color, alpha * (1 - ring / 12))
        g.strokeCircle(head.x, head.y, ring * k)
      }
    }
  }

  // The build cursor: a crosshair that snaps to the grid cell of the node
  // being placed, with a highlighted cell under it.
  drawCursor(t) {
    const { k } = this
    const g = this.overlay
    if (t < T_GUIDES * 0.6) return
    const fade = t < T_PLAY ? 1 : Math.max(0, 1 - (t - T_PLAY) * 2.5)
    if (fade <= 0) return

    let target
    if (t < T_GUIDES + T_CORE) target = project([0, 0, 0], this.view, this.tmp2)
    else {
      let idx = 0
      for (let i = 0; i < this.placeAt.length; i++) if (this.placeAt[i] <= t) idx = i
      target = this.projected[idx]
    }
    const cell = GRID * k
    const sx = Math.floor(target.x / cell) * cell
    const sy = Math.floor(target.y / cell) * cell
    const c = this.cursor
    if (!c.ready) {
      c.x = sx
      c.y = sy
      c.ready = true
    }
    // Snappy: most of the distance in a frame or two, like grid-snapped dragging.
    c.x += (sx - c.x) * 0.45
    c.y += (sy - c.y) * 0.45

    g.fillStyle(HEX.aqua, 0.12 * fade)
    g.fillRect(c.x, c.y, cell, cell)
    g.lineStyle(1 * k, HEX.aqua, 0.75 * fade)
    g.strokeRect(c.x, c.y, cell, cell)
    const mx = c.x + cell / 2
    const my = c.y + cell / 2
    const arm = 14 * k
    const gap = cell / 2 + 3 * k
    g.lineBetween(mx - gap - arm, my, mx - gap, my)
    g.lineBetween(mx + gap, my, mx + gap + arm, my)
    g.lineBetween(mx, my - gap - arm, mx, my - gap)
    g.lineBetween(mx, my + gap, mx, my + gap + arm)
  }
}

// Boots the editor into `parent`. Returns controls for the React wrapper.
export function createEditor(parent, { anchors, onStatus, onAnchors, hoverRef }) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const rect = parent.getBoundingClientRect()
  const size = (r) => [Math.max(1, Math.round(r.width * dpr)), Math.max(1, Math.round(r.height * dpr))]
  const [w, h] = size(rect)

  const game = new Game({
    type: AUTO,
    parent,
    transparent: true,
    banner: false,
    audio: { noAudio: true },
    input: { keyboard: false, mouse: false, touch: false, gamepad: false },
    scale: { mode: Scale.NONE, width: w, height: h, zoom: 1 / dpr },
    render: { antialias: true, powerPreference: 'low-power' },
    scene: [],
  })
  game.scene.add('editor', EditorScene, true, { anchors, onStatus, onAnchors, hoverRef, dpr })

  const fitCanvas = (r) => {
    const [nw, nh] = size(r)
    game.scale.resize(nw, nh)
    game.canvas.style.width = `${r.width}px`
    game.canvas.style.height = `${r.height}px`
  }
  game.events.once('ready', () => fitCanvas(parent.getBoundingClientRect()))

  return {
    resize: () => fitCanvas(parent.getBoundingClientRect()),
    sleep: () => game.loop.sleep(),
    wake: () => game.loop.wake(),
    destroy: () => game.destroy(true),
  }
}
