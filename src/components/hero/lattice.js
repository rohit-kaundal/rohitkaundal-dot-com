/*
 * The lattice model, shared by the Phaser editor scene (EditorScene.js) and the
 * plain-canvas fallback (HeroLattice.jsx), so both draw the same system.
 *
 * A shell of interconnected nodes (the systems) around a policy core. Signals
 * travel inward from the shell; at the core's membrane each one is decided:
 * allowed (aqua, passes through), escalated (amber, held for review) or
 * blocked (red, sent back).
 */

export const RGB = {
  node: '132,148,176',
  aqua: '63,197,201',
  amber: '232,163,61',
  red: '229,72,77',
  veil: '231,235,242',
}

export const HEX = {
  node: 0x8494b0,
  aqua: 0x3fc5c9,
  amber: 0xe8a33d,
  red: 0xe5484d,
  veil: 0xe7ebf2,
  gold: 0xc9a76a,
}

export const SHELL_COUNT = 170
export const CORE_COUNT = 34
export const MEMBRANE = 0.34
export const CAMERA = 3.4

// Deterministic randomness so the lattice has the same shape on every visit.
export function mulberry32(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function fibonacciSphere(count, radius, jitter, rand) {
  const points = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    const rad = radius * (1 - jitter + rand() * jitter)
    points.push([Math.cos(theta) * r * rad, y * rad, Math.sin(theta) * r * rad])
  }
  return points
}

export function nearestEdges(points, k) {
  const edges = new Set()
  for (let i = 0; i < points.length; i++) {
    const d = []
    for (let j = 0; j < points.length; j++) {
      if (i === j) continue
      const dx = points[i][0] - points[j][0]
      const dy = points[i][1] - points[j][1]
      const dz = points[i][2] - points[j][2]
      d.push([dx * dx + dy * dy + dz * dz, j])
    }
    d.sort((a, b) => a[0] - b[0])
    for (let n = 0; n < k; n++) {
      const j = d[n][1]
      edges.add(i < j ? `${i}-${j}` : `${j}-${i}`)
    }
  }
  return [...edges].map((e) => e.split('-').map(Number))
}

export function normalise([x, y, z], r = 1) {
  const len = Math.hypot(x, y, z)
  return [(x / len) * r, (y / len) * r, (z / len) * r]
}

// Shell nodes, then the anchor nodes (the projects) appended so they wire into
// the lattice like any other system, plus the inner core cluster.
export function buildModel(anchors) {
  const rand = mulberry32(1509)
  const shell = fibonacciSphere(SHELL_COUNT, 1, 0.16, rand)
  const anchorPoints = anchors.map((a) => normalise(a.position, 1.04))
  const nodes = [...shell, ...anchorPoints]
  const anchorStart = shell.length
  const edges = nearestEdges(nodes, 3)
  const core = fibonacciSphere(CORE_COUNT, 0.17, 0.25, rand)
  const coreEdges = nearestEdges(core, 2)
  return { rand, shell, anchorPoints, nodes, anchorStart, edges, core, coreEdges }
}

// A small perspective projection. `view` holds yaw, pitch, centre and scale.
export function project(p, view, out) {
  const cosY = Math.cos(view.yaw)
  const sinY = Math.sin(view.yaw)
  const cosP = Math.cos(view.pitch)
  const sinP = Math.sin(view.pitch)
  const x1 = p[0] * cosY + p[2] * sinY
  const z1 = -p[0] * sinY + p[2] * cosY
  const y2 = p[1] * cosP - z1 * sinP
  const z2 = p[1] * sinP + z1 * cosP
  const f = CAMERA / (CAMERA - z2)
  out.x = view.cx + x1 * f * view.scale
  out.y = view.cy - y2 * f * view.scale
  out.z = z2
  out.f = f
  out.depth = (z2 + 1.1) / 2.2
  return out
}

export const newPoint = () => ({ x: 0, y: 0, z: 0, f: 1, depth: 0 })

// Signals: travel from a shell node toward the core, decided at the membrane.
export function spawnPacket(model) {
  const { rand, shell } = model
  const from = Math.floor(rand() * shell.length)
  const len = Math.hypot(...shell[from])
  const roll = rand()
  return {
    from,
    t: 0,
    speed: 0.16 + rand() * 0.12,
    gate: 1 - MEMBRANE / len,
    outcome: roll < 0.68 ? 'allow' : roll < 0.88 ? 'escalate' : 'block',
    phase: 'inbound',
    hold: 0,
    fade: 1,
    decided: false,
  }
}

export function packetPoint(model, p, t) {
  const s = model.shell[p.from]
  const k = 1 - t
  return [s[0] * k, s[1] * k, s[2] * k]
}

// Advances every packet. `onDecide(packet)` fires once, the moment a signal
// reaches the membrane and its outcome is applied.
export function stepPackets(packets, dt, onDecide) {
  for (let i = packets.length - 1; i >= 0; i--) {
    const p = packets[i]
    if (p.phase === 'inbound') {
      p.t += p.speed * dt
      if (p.t >= p.gate) {
        p.t = p.gate
        p.phase = p.outcome === 'escalate' ? 'held' : p.outcome === 'block' ? 'returning' : 'through'
        if (onDecide) onDecide(p)
      }
    } else if (p.phase === 'through') {
      p.t += p.speed * dt * 0.8
      if (p.t >= 1) p.fade -= dt * 3
    } else if (p.phase === 'held') {
      p.hold += dt
      if (p.hold > 1.6) p.fade -= dt * 1.5
    } else if (p.phase === 'returning') {
      p.t -= p.speed * dt * 1.4
      p.fade -= dt * 0.9
    }
    if (p.fade <= 0 || p.t < 0) packets.splice(i, 1)
  }
}

export function outcomeKey(p) {
  if (p.phase === 'inbound') return 'veil'
  if (p.outcome === 'allow') return 'aqua'
  if (p.outcome === 'escalate') return 'amber'
  return 'red'
}
