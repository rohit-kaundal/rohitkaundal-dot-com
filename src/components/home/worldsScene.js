/*
 * The home hero scene: one isometric board, two worlds.
 *
 *   West of the seam  the Smashan Bhoomi courtyard from Aghori: The Path Beyond,
 *                     drawn with the game's own v0.1 tiles and sprites. The
 *                     Aghori walks to the edge of his world and back; the dhuni
 *                     burns and throws embers.
 *   East of the seam  the same grid as a security lattice: wireframe cells,
 *                     policy gates, and signals that are allowed (aquamarine),
 *                     escalated (amber) or blocked (red) as they cross.
 *   The seam          tiles keep being rebuilt from one world into the other,
 *                     with a build cursor snapping to the cell being placed.
 *
 * Plain canvas 2D, no dependencies. createWorldsScene(canvas, { still }) returns
 * { start, stop, resize, destroy }. With still: true it draws one frame.
 */

const ART = '/builds/aghori/v01/'
const FILES = {
  stone: 'env_stone_floor.png',
  mossy: 'env_stone_mossy.png',
  cracked: 'env_stone_cracked.png',
  earth: 'env_earth.png',
  grass: 'env_grass.png',
  water: 'env_water.png',
  tree: 'env_tree_01.png',
  shrine: 'env_shrine_small.png',
  rock1: 'env_rock_01.png',
  rock2: 'env_rock_02.png',
  dhuni: 'prop_dhuni_fire.png',
  relic: 'prop_ancient_relic.png',
  walkSE: 'player_aghori_walk_se.png',
  walkNW: 'player_aghori_walk_nw.png',
  idleSE: 'player_aghori_idle_se.png',
  idleNW: 'player_aghori_idle_nw.png',
}

const N = 12 // board is N × N cells
const TW = 64
const TH = 32

const VARUNA = [63, 197, 201]
const SIGNAL = [232, 163, 61]
const ALARM = [229, 72, 77]
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`

// Which side of the seam a cell is on. d < 0: game world (screen left).
const side = (i, j) => i - j
const isGame = (i, j) => side(i, j) < -1
const isSeam = (i, j) => side(i, j) >= -1 && side(i, j) <= 0
// Deterministic per-cell noise so the courtyard is the same every visit.
const hash = (i, j) => {
  const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453
  return s - Math.floor(s)
}

function groundFor(i, j) {
  if (j >= N - 2 && i <= 3) return 'water'
  if (j >= N - 3 && i <= 4) return 'earth'
  const edge = i === 0 || j === N - 1
  const h = hash(i, j)
  if (edge) return h < 0.6 ? 'grass' : 'earth'
  if (i <= 1 || j >= N - 3) return h < 0.5 ? 'grass' : h < 0.8 ? 'earth' : 'mossy'
  return h < 0.62 ? 'stone' : h < 0.84 ? 'mossy' : 'cracked'
}

// Game-side props, by cell. Pivot is the point that sits on the cell centre.
const PROPS = [
  { key: 'tree', i: 0, j: 4, px: 64, py: 176 },
  { key: 'tree', i: 5, j: 11, px: 64, py: 176 },
  { key: 'shrine', i: 2, j: 6, px: 64, py: 144 },
  { key: 'rock1', i: 4, j: 10, px: 32, py: 40 },
  { key: 'rock2', i: 1, j: 7, px: 32, py: 40 },
  { key: 'dhuni', i: 3, j: 8, px: 32, py: 64, frames: 6, fw: 64, fh: 80, fps: 10 },
  { key: 'relic', i: 7, j: 10, px: 24, py: 42, frames: 6, fw: 48, fh: 48, fps: 8 },
]

// Policy gates on the security side, and the lanes signals travel.
const GATES = [
  [8, 3],
  [9, 6],
  [7, 1],
]

export function createWorldsScene(canvas, { still = false } = {}) {
  const ctx = canvas.getContext('2d')
  const img = {}
  let ready = false
  let raf = 0
  let running = false
  let last = 0
  let t = 0
  let scale = 1
  let ox = 0
  let oy = 0
  let w = 0
  let h = 0

  const embers = []
  const signals = []
  let nextSignal = 0

  // The Aghori patrols a lane from the courtyard to the edge of his world.
  const walker = { a: [1.6, 9], b: [6.6, 9], u: still ? 0.62 : 0, dir: 1, pause: 1.2 }

  const load = () =>
    Promise.all(
      Object.entries(FILES).map(
        ([k, f]) =>
          new Promise((res) => {
            const im = new Image()
            im.onload = () => {
              img[k] = im
              res()
            }
            im.onerror = () => res()
            im.src = ART + f
          }),
      ),
    )

  const iso = (i, j) => [ox + (i - j) * (TW / 2) * scale, oy + (i + j) * (TH / 2) * scale]

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const r = canvas.getBoundingClientRect()
    w = r.width
    h = r.height
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const boardW = N * TW
    const boardH = N * TH + 150
    scale = Math.max(0.55, Math.min((w * 0.98) / boardW, (h * 0.86) / boardH, 1.6))
    ox = w / 2
    oy = h / 2 - (N * TH * scale) / 2 + 40 * scale
    if (still || !running) draw()
  }

  function diamond(x, y, s = 1) {
    const hw = (TW / 2) * scale * s
    const hh = (TH / 2) * scale * s
    ctx.beginPath()
    ctx.moveTo(x, y - hh)
    ctx.lineTo(x + hw, y)
    ctx.lineTo(x, y + hh)
    ctx.lineTo(x - hw, y)
    ctx.closePath()
  }

  function tile(key, x, y, alpha = 1) {
    const im = img[key]
    if (!im) return
    const fw = key === 'water' ? 64 : im.width
    const frame = key === 'water' ? Math.floor(t * 4) % 4 : 0
    ctx.globalAlpha = alpha
    ctx.drawImage(im, frame * fw, 0, fw, 32, x - (TW / 2) * scale, y - (TH / 2) * scale, TW * scale, TH * scale)
    ctx.globalAlpha = 1
  }

  function sprite(key, x, y, px, py, { frames = 1, fw, fh, fps = 0, frame } = {}) {
    const im = img[key]
    if (!im) return
    const cw = fw || im.width / frames
    const ch = fh || im.height
    const f = frame ?? (fps ? Math.floor(t * fps) % frames : 0)
    ctx.drawImage(im, f * cw, 0, cw, ch, x - px * scale, y - py * scale, cw * scale, ch * scale)
  }

  // Seam cells rebuild on a staggered cycle: wire → built → wire.
  const seamBuild = (i, j) => {
    const period = 7
    const phase = (t / period + hash(i, j) * 0.999) % 1
    // 0..0.15 draft, 0.15..0.35 building, 0.35..0.8 built, 0.8..1 dissolving
    if (phase < 0.15) return { p: 0, building: false }
    if (phase < 0.35) return { p: (phase - 0.15) / 0.2, building: true }
    if (phase < 0.8) return { p: 1, building: false }
    return { p: 1 - (phase - 0.8) / 0.2, building: false }
  }

  function drawGround() {
    let cursor = null
    for (let s = 0; s < N * 2 - 1; s++) {
      for (let i = 0; i < N; i++) {
        const j = s - i
        if (j < 0 || j >= N) continue
        const [x, y] = iso(i, j)
        if (isGame(i, j)) {
          tile(groundFor(i, j), x, y)
        } else if (isSeam(i, j)) {
          const { p, building } = still ? { p: hash(i, j) > 0.5 ? 1 : 0 } : seamBuild(i, j)
          diamond(x, y)
          ctx.fillStyle = 'rgba(10,14,22,0.6)'
          ctx.fill()
          if (p > 0) tile(groundFor(i, j), x, y, p)
          diamond(x, y)
          ctx.strokeStyle = rgba(VARUNA, 0.14 + 0.3 * (1 - p))
          ctx.lineWidth = 1
          ctx.stroke()
          if (building && (!cursor || hash(i, j) > cursor.h)) cursor = { x, y, h: hash(i, j), p }
        } else {
          diamond(x, y)
          ctx.fillStyle = 'rgba(17,23,38,0.55)'
          ctx.fill()
          ctx.strokeStyle = rgba(VARUNA, 0.16)
          ctx.lineWidth = 1
          ctx.stroke()
          // Construction marks at every fourth vertex, like the blueprint grid.
          if ((i + j) % 4 === 0) {
            ctx.fillStyle = rgba(VARUNA, 0.35)
            ctx.fillRect(x - 1, y - (TH / 2) * scale - 1, 2, 2)
          }
        }
      }
    }
    return cursor
  }

  function drawGate(i, j) {
    const [x, y] = iso(i, j)
    const hgt = 26 * scale
    const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i)
    // A wireframe pillar: base diamond, top diamond, four edges.
    ctx.strokeStyle = rgba(VARUNA, 0.55)
    ctx.lineWidth = 1
    diamond(x, y, 0.55)
    ctx.stroke()
    diamond(x, y - hgt, 0.55)
    ctx.fillStyle = rgba(VARUNA, 0.08 + 0.12 * pulse)
    ctx.fill()
    ctx.stroke()
    const hw = (TW / 2) * scale * 0.55
    const hh = (TH / 2) * scale * 0.55
    ctx.beginPath()
    for (const [dx, dy] of [
      [-hw, 0],
      [hw, 0],
      [0, hh],
    ]) {
      ctx.moveTo(x + dx, y + dy)
      ctx.lineTo(x + dx, y + dy - hgt)
    }
    ctx.stroke()
    ctx.fillStyle = rgba(VARUNA, 0.9)
    ctx.beginPath()
    ctx.arc(x, y - hgt, 2 * scale, 0, Math.PI * 2)
    ctx.fill()
  }

  // Signals enter at the east edge and travel along j toward the seam,
  // passing a gate that decides their fate.
  function spawnSignal() {
    const gate = GATES[Math.floor(Math.random() * GATES.length)]
    const r = Math.random()
    const verdict = r < 0.62 ? 'allow' : r < 0.82 ? 'escalate' : 'block'
    signals.push({ i: gate[0], j: -0.6, gate, verdict, hold: 0, dead: 0 })
  }

  function updateSignals(dt) {
    if (t > nextSignal) {
      spawnSignal()
      nextSignal = t + 0.7 + Math.random() * 0.9
    }
    for (const s of signals) {
      if (s.dead) {
        s.dead += dt
        continue
      }
      const atGate = s.j >= s.gate[1] && s.j < s.gate[1] + 0.2
      if (atGate && s.verdict === 'block') {
        s.dead = 0.0001
        burst(s, ALARM)
        continue
      }
      if (atGate && s.verdict === 'escalate' && s.hold < 1.1) {
        s.hold += dt
        continue
      }
      s.j += dt * 1.6
      // Allowed signals turn the corner at the seam and head into the world.
      if (s.j > s.i - 1) s.dead = 0.0001
    }
    for (let k = signals.length - 1; k >= 0; k--) if (signals[k].dead > 0.6) signals.splice(k, 1)
  }

  const sparks = []
  function burst(s, color) {
    const [x, y] = iso(s.i, s.j)
    for (let k = 0; k < 10; k++) {
      const a = Math.random() * Math.PI * 2
      sparks.push({ x, y, vx: Math.cos(a) * 40, vy: Math.sin(a) * 24 - 10, life: 0.6, color })
    }
  }

  function drawSignals() {
    for (const s of signals) {
      if (s.dead) continue
      const [x, y] = iso(s.i, s.j)
      const past = s.j > s.gate[1]
      const color = !past ? VARUNA : s.verdict === 'escalate' ? SIGNAL : VARUNA
      const holding = s.verdict === 'escalate' && s.hold > 0 && s.hold < 1.1
      const c = holding ? SIGNAL : color
      ctx.fillStyle = rgba(c, 0.18)
      ctx.beginPath()
      ctx.arc(x, y, 7 * scale, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = rgba(c, holding ? 0.5 + 0.5 * Math.sin(t * 14) : 1)
      ctx.beginPath()
      ctx.arc(x, y, 2.4 * scale, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  function updateSparks(dt) {
    for (const p of sparks) {
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.vy += 50 * dt
      p.life -= dt
    }
    for (let k = sparks.length - 1; k >= 0; k--) if (sparks[k].life <= 0) sparks.splice(k, 1)
    for (const p of sparks) {
      ctx.fillStyle = rgba(p.color, Math.max(0, p.life / 0.6))
      ctx.fillRect(p.x - 1, p.y - 1, 2, 2)
    }
  }

  function updateEmbers(dt) {
    const d = PROPS.find((p) => p.key === 'dhuni')
    const [x, y] = iso(d.i, d.j)
    if (embers.length < 26 && Math.random() < dt * 9) {
      embers.push({
        x: x + (Math.random() - 0.5) * 14 * scale,
        y: y - 30 * scale,
        vx: (Math.random() - 0.3) * 12,
        vy: -18 - Math.random() * 22,
        life: 2 + Math.random() * 2.2,
        max: 4.2,
      })
    }
    for (const e of embers) {
      e.x += (e.vx + Math.sin(t * 2 + e.y * 0.05) * 6) * dt
      e.y += e.vy * dt
      e.life -= dt
    }
    for (let k = embers.length - 1; k >= 0; k--) if (embers[k].life <= 0) embers.splice(k, 1)
    for (const e of embers) {
      const a = Math.min(1, e.life / 1.2)
      ctx.fillStyle = `rgba(245,167,102,${a * 0.85})`
      ctx.fillRect(e.x, e.y, 1.6 * scale, 1.6 * scale)
    }
  }

  function updateWalker(dt) {
    if (walker.pause > 0) {
      walker.pause -= dt
      return
    }
    walker.u += dt * 0.2 * walker.dir
    if (walker.u >= 1 || walker.u <= 0) {
      walker.u = Math.max(0, Math.min(1, walker.u))
      walker.dir *= -1
      walker.pause = 1.6 + Math.random() * 1.2
    }
  }

  function drawFireLight() {
    const d = PROPS.find((p) => p.key === 'dhuni')
    const [x, y] = iso(d.i, d.j)
    const flick = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.7)
    const g = ctx.createRadialGradient(x, y - 10 * scale, 4, x, y - 10 * scale, 170 * scale)
    g.addColorStop(0, `rgba(240,166,64,${0.22 * flick})`)
    g.addColorStop(1, 'rgba(240,166,64,0)')
    ctx.fillStyle = g
    ctx.globalCompositeOperation = 'lighter'
    ctx.fillRect(x - 200 * scale, y - 200 * scale, 400 * scale, 400 * scale)
    ctx.globalCompositeOperation = 'source-over'
  }

  function drawCursor(c) {
    if (!c) return
    const r = 9 * scale
    ctx.strokeStyle = rgba(VARUNA, 0.9)
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(c.x - r, c.y)
    ctx.lineTo(c.x + r, c.y)
    ctx.moveTo(c.x, c.y - r)
    ctx.lineTo(c.x, c.y + r)
    ctx.stroke()
    diamond(c.x, c.y, 1.08)
    ctx.setLineDash([3, 3])
    ctx.stroke()
    ctx.setLineDash([])
  }

  function draw() {
    if (!ready) return
    ctx.clearRect(0, 0, w, h)
    const cursor = drawGround()

    // Objects, painted back to front.
    const items = []
    for (const p of PROPS) items.push({ depth: p.i + p.j, draw: () => drawProp(p) })
    for (const g of GATES) items.push({ depth: g[0] + g[1], draw: () => drawGate(g[0], g[1]) })
    const wi = walker.a[0] + (walker.b[0] - walker.a[0]) * walker.u
    const wj = walker.a[1] + (walker.b[1] - walker.a[1]) * walker.u
    items.push({
      depth: wi + wj + 0.01,
      draw: () => {
        const [x, y] = iso(wi, wj)
        const moving = walker.pause <= 0 && !still
        const key = moving ? (walker.dir > 0 ? 'walkSE' : 'walkNW') : walker.dir > 0 ? 'idleSE' : 'idleNW'
        const frames = moving ? 8 : 4
        sprite(key, x, y, 48, 88, { frames, fw: 96, fh: 96, fps: moving ? 10 : 6 })
      },
    })
    items.sort((a, b) => a.depth - b.depth)
    drawFireLight()
    for (const it of items) it.draw()
    drawSignals()
    drawCursor(cursor)
  }

  function drawProp(p) {
    const [x, y] = iso(p.i, p.j)
    if (p.frames) sprite(p.key, x, y, p.px, p.py, { frames: p.frames, fw: p.fw, fh: p.fh, fps: still ? 0 : p.fps })
    else sprite(p.key, x, y, p.px, p.py)
  }

  function frame(now) {
    if (!running) return
    const dt = Math.min(0.05, (now - last) / 1000 || 0)
    last = now
    t += dt
    updateWalker(dt)
    updateSignals(dt)
    draw()
    updateEmbers(dt)
    updateSparks(dt)
    raf = requestAnimationFrame(frame)
  }

  const loaded = load().then(() => {
    ready = true
    resize()
  })

  return {
    loaded,
    start() {
      if (still || running) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(frame)
    },
    stop() {
      running = false
      cancelAnimationFrame(raf)
    },
    resize,
    destroy() {
      running = false
      cancelAnimationFrame(raf)
    },
  }
}
