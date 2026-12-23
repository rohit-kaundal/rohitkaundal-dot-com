import { Engine } from '@babylonjs/core/Engines/engine'
import { Scene } from '@babylonjs/core/scene'
import { TargetCamera } from '@babylonjs/core/Cameras/targetCamera'
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight'
import { PointLight } from '@babylonjs/core/Lights/pointLight'
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { DynamicTexture } from '@babylonjs/core/Materials/Textures/dynamicTexture'
import { CreateBox } from '@babylonjs/core/Meshes/Builders/boxBuilder'
import { CreatePlane } from '@babylonjs/core/Meshes/Builders/planeBuilder'
import { CreateGround } from '@babylonjs/core/Meshes/Builders/groundBuilder'
import { CreateTorus } from '@babylonjs/core/Meshes/Builders/torusBuilder'
import { CreateDisc } from '@babylonjs/core/Meshes/Builders/discBuilder'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Color3, Color4 } from '@babylonjs/core/Maths/math.color'
import { Matrix, Quaternion, Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import { Constants } from '@babylonjs/core/Engines/constants'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import '@babylonjs/core/Culling/ray'
import { ROLL_MS, HOP_MS, TRAVEL_MS } from './timing'
import { projects } from '../../data/projects'
import { phases } from '../../data/evolution'
import { saanpSeedhi, thelaHustle } from '../../data/games'

/*
 * The 3D world behind the home page. x < 0 is the games side: the courtyard
 * from Aghori: The Path Beyond, Raju's Mumbai shop from Thela Hustle, a Saanp Seedhi
 * board. x > 0 is the policy lattice, with the career pillars, Assessor's
 * controls, the Vertias gate and the Fortess Files tower. The seam runs between.
 *
 * The page owns the scroll: it calls setStop(n), where n is a position along
 * STOPS (1.5 is halfway between the second and third), and the camera eases
 * there. Repeated things are thin instances, and a station is drawn only while
 * the camera is near it. With still: true nothing moves; a frame is drawn only
 * on change.
 */

const ART = '/builds/aghori/v11/'
const hex = (h) => Color3.FromHexString(h)
const TEAL = hex('#3FC5C9')
const AMBER = hex('#E8A33D')
const RED = hex('#E5484D')
const VOID = hex('#05070C')

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const ramp = (x, a, b) => clamp((x - a) / (b - a))
const smooth = (x) => x * x * (3 - 2 * x)
const out = (x) => 1 - (1 - x) ** 3
const mix = (a, b, u) => a + (b - a) * u
const hash = (i, j = 0) => {
  const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453
  return s - Math.floor(s)
}

const TRAVEL = TRAVEL_MS / 1000 // seconds for a call to reach the gate
const GATE = new Vector3(62, 1.9, 5)
const WALL = [43, 0, 12]
const TOWER = [82, 0, 10]
const BOARD = [-66, 0, 6]
const STREET = [-38, 0, 5]

const by = Object.fromEntries(projects.map((p) => [p.id, p]))

// Where the camera stands and looks at each stop. `tall` is for portrait
// screens, where text sits below the subject instead of beside it. The page's
// data-stop sections are in this order.
const STOPS = [
  { id: 'open', eye: [0, 5.6, -15], look: [0, 1.5, 4], tall: { eye: [-0.8, 7.4, -19], look: [-0.8, -1.6, 4] } },
  { id: 'line', eye: [-1.6, 3, -9], look: [-1.6, 2, 6], tall: { eye: [-2.6, 4.4, -13], look: [-2.6, 0.4, 5] } },
  { id: 'career', eye: [15.4, 5, -11], look: [18.8, 2.2, 6], tall: { eye: [23.6, 8, -18], look: [23.6, -3.8, 6] } },
  { id: 'assessor', eye: [36, 4.4, -7], look: [39, 2.4, 12], tall: { eye: [41.5, 6, -14], look: [43, -3.4, 12] } },
  { id: 'gate', eye: [53.4, 4.4, -5.4], look: [59.2, 1.7, 5], tall: { eye: [53, 7.4, -13], look: [61, -5.2, 5] } },
  { id: 'tower', eye: [73, 6, -11], look: [77.2, 4.4, 10], tall: { eye: [80, 9, -24], look: [82, -7.4, 10] } },
  { id: 'bridge', eye: [0, 15, -25], look: [0, 0, 6], tall: { eye: [0, 17, -27], look: [0, -3.5, 6] } },
  { id: 'board', eye: [-69.9, 11.4, -8], look: [-69.5, 0, 6.2], tall: { eye: [-66, 20, -12], look: [-66, -3.2, 1.6] } },
  { id: 'street', eye: [-43, 5, -12.5], look: [-41.6, 2.2, 5], tall: { eye: [-38.2, 7.6, -16], look: [-37.8, -3.7, 5] } },
  { id: 'aghori', eye: [-10.8, 6, -9.5], look: [-9.8, 0.9, 4], tall: { eye: [-6.8, 10.4, -16.5], look: [-6.8, -9, 4] } },
  { id: 'end', eye: [0, 11, -22], look: [0, 1.2, 6], tall: { eye: [0, 12, -23], look: [0, -2.6, 6] } },
]
const AT = Object.fromEntries(STOPS.map((q, k) => [q.id, k]))

export async function createWorld(canvas, { still = false, onEvent = () => {} } = {}) {
  // Left alone, Babylon sets touch-action: none on the canvas, and since the
  // canvas fills the screen, phones could not scroll the page.
  const engine = new Engine(canvas, true, { powerPreference: 'high-performance', doNotHandleTouchAction: true })
  const coarse = window.matchMedia('(pointer: coarse)').matches
  let quality = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2)
  engine.setHardwareScalingLevel(1 / quality)

  const scene = new Scene(engine)
  scene.clearColor = new Color4(VOID.r, VOID.g, VOID.b, 1)
  scene.fogMode = Scene.FOGMODE_EXP2
  scene.fogDensity = 0.02
  scene.fogColor = VOID
  scene.detachControl() // the page handles taps itself
  scene.autoClear = true
  scene.imageProcessingConfiguration.contrast = 1.15
  scene.imageProcessingConfiguration.exposure = 1.15
  const camera = new TargetCamera('camera', new Vector3(0, 8, -20), scene)
  camera.fov = 0.72
  camera.minZ = 0.3
  camera.maxZ = 140
  camera.inputs?.clear()

  let tall = canvas.clientWidth < canvas.clientHeight * 0.95 // a portrait screen

  const flat = (color, alpha = 1) => {
    const m = new StandardMaterial('flat', scene)
    m.disableLighting = true
    m.emissiveColor = color.clone()
    m.alpha = alpha
    m.backFaceCulling = false
    return m
  }
  const paint = (w, h, draw) => {
    const t = new DynamicTexture('paint', { width: w, height: h }, scene, true)
    draw(t.getContext())
    t.update()
    return t
  }
  // A material that only ever adds light.
  const shine = (texture) => {
    const m = flat(Color3.Black(), 0.999)
    m.emissiveTexture = texture
    m.alphaMode = Constants.ALPHA_ADD
    m.disableDepthWrite = true
    m.fogEnabled = false
    return m
  }
  const spot = (color) =>
    shine(
      paint(128, 128, (c) => {
        const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
        const s = (a) => `rgb(${color.r * 255 * a},${color.g * 255 * a},${color.b * 255 * a})`
        g.addColorStop(0, s(1))
        g.addColorStop(0.15, s(0.7))
        g.addColorStop(0.45, s(0.16))
        g.addColorStop(1, '#000')
        c.fillStyle = g
        c.fillRect(0, 0, 128, 128)
      }),
    )
  const spots = { teal: spot(TEAL), amber: spot(AMBER), red: spot(RED), fire: spot(hex('#FFB066')), hearth: spot(hex('#C85A1C')) }
  const halo = (material, size) => {
    const p = CreatePlane('halo', { size }, scene)
    p.material = material
    p.billboardMode = Mesh.BILLBOARDMODE_ALL
    return p
  }

  // --- Light ----------------------------------------------------------------
  const sky = new HemisphericLight('sky', new Vector3(0.2, 1, -0.4), scene)
  sky.intensity = 0.42
  sky.diffuse = hex('#8FA3C8')
  sky.groundColor = hex('#1C1611')
  const DHUNI = [-5.4, 0, 4.2]
  const fire = new PointLight('fire', new Vector3(DHUNI[0], 1.7, DHUNI[2] - 0.6), scene)
  fire.diffuse = hex('#FF9A4A')
  fire.range = 17

  // A warm light that waits at whichever game the camera visits.
  const lantern = new PointLight('lantern', new Vector3(0, 6, 0), scene)
  lantern.diffuse = hex('#FFC58A')
  lantern.range = 24

  const near = (id, reach = 1.3) => Math.abs(stop - AT[id]) < reach

  // --- Courtyard ground: 16 tile variants, so the stone reads as one surface --
  const S = 2.25
  const stone = new StandardMaterial('stone', scene)
  stone.diffuseTexture = new Texture(`${ART}ground_stone.png`, scene)
  stone.diffuseTexture.anisotropicFilteringLevel = 8
  stone.specularColor = Color3.Black()
  const tiles = []
  for (let u = 0; u < 4; u++) {
    for (let v = 0; v < 4; v++) {
      const mesh = CreateBox('tile', { width: S * 0.987, depth: S * 0.987, height: 0.5 }, scene)
      const pos = mesh.getVerticesData('position')
      const uv = []
      for (let k = 0; k < pos.length; k += 3) uv.push(u / 4 + pos[k] / 9, v / 4 + (pos[k + 2] + pos[k + 1]) / 9)
      mesh.setVerticesData('uv', uv)
      mesh.material = stone
      mesh.alwaysSelectAsActiveMesh = true
      const list = []
      for (let i = -13; i <= 36; i++) {
        for (let j = -7; j < 12; j++) {
          if ((((-i % 4) + 4) % 4) !== u || ((j % 4) + 4) % 4 !== v) continue
          // i < 1 is the lab side: that stone only arrives when the worlds merge.
          const merge = i < 1
          if (merge && j > 9) continue
          list.push({ x: -i * S + S / 2, z: j * S + S / 2, y: -0.25 - (hash(i, j) - 0.5) * 0.08 - (merge ? 0.06 : 0), d: merge ? -i / 14 : Math.min(i, 15) * 0.05 + Math.abs(j - 2) * 0.04 + hash(i, j) * 0.25, merge })
        }
      }
      const data = new Float32Array(list.length * 16)
      mesh.thinInstanceSetBuffer('matrix', data, 16, false)
      tiles.push({ mesh, list, data })
    }
  }

  const sprite = (file, w, h, [x, y, z], { k = 1, bright = 0.8, frames = 1 } = {}) => {
    const tex = new Texture(file[0] === '/' ? file : ART + file, scene, true, true, Texture.NEAREST_SAMPLINGMODE)
    tex.hasAlpha = true
    tex.wrapU = tex.wrapV = Texture.CLAMP_ADDRESSMODE
    tex.uScale = 1 / frames
    const m = new StandardMaterial(file, scene)
    m.diffuseTexture = tex
    m.diffuseColor = new Color3(0.3, 0.3, 0.3)
    m.emissiveColor = new Color3(bright, bright, bright)
    m.specularColor = Color3.Black()
    m.backFaceCulling = false
    const height = (h / 34) * k
    const mesh = CreatePlane(file, { width: (w / 34) * k, height }, scene)
    mesh.material = m
    mesh.billboardMode = Mesh.BILLBOARDMODE_Y
    mesh.position.set(x, y + height / 2, z)
    return { mesh, tex, base: y + height / 2 }
  }
  const props = [
    sprite('env_tree_banyan.png', 180, 193, [-13.5, -0.25, 9.5], { k: 1.35, bright: 0.62 }),
    sprite('env_tree_banyan.png', 180, 193, [-3.8, -0.25, 13], { k: 1.1, bright: 0.5 }),
    sprite('env_bell_gateway.png', 114, 127, [-9, -0.2, 9], { k: 1.25, bright: 0.7 }),
    sprite('env_pillar_ruined.png', 38, 108, [-2, -0.1, 7.6], { bright: 0.65 }),
    sprite('env_pillar_ruined.png', 38, 108, [-12.6, -0.1, 3.4], { bright: 0.65 }),
    sprite('prop_puja_altar.png', 98, 81, [-11, -0.15, 6.4], { k: 0.8 }),
    sprite('prop_dhuni_fire.png', 119, 106, DHUNI, { k: 0.72, bright: 1 }),
  ]
  const walker = sprite('player_aghori_walk_e.png', 112, 112, [-9, -0.06, 2.4], { k: 0.92, bright: 0.86, frames: 8 })
  const hearth = halo(spots.hearth, 6)
  hearth.position.set(DHUNI[0], 1.5, DHUNI[2] - 0.3)

  // --- Lattice: one instanced quad with a drawn edge ---------------------------
  const COLS = 50
  const ROWS = 19
  const cell = CreateGround('cell', { width: 2, height: 2 }, scene)
  const edge = paint(256, 256, (c) => {
    c.fillStyle = '#000'
    c.fillRect(0, 0, 256, 256)
    c.strokeStyle = '#2B8E93'
    c.lineWidth = 3
    c.strokeRect(1.5, 1.5, 253, 253)
  })
  edge.anisotropicFilteringLevel = 16
  cell.material = shine(edge)
  cell.material.fogEnabled = true
  cell.alwaysSelectAsActiveMesh = true
  const cells = []
  for (let i = 0; i < COLS; i++) for (let j = 0; j < ROWS; j++) cells.push({ x: i * 2 + 1, z: j * 2 - 13, i, j, h: hash(i, j), y: 0, d: Math.min(i, 14) * 0.05 + Math.abs(j - 9) * 0.04 + hash(i, j) * 0.25 })
  const labCells = cells.length
  // The lattice that grows over the courtyard when the worlds merge.
  for (let i = 0; i < 15; i++) for (let j = 0; j < 16; j++) cells.push({ x: -i * 2 - 1, z: j * 2 - 13, y: 0.07, d: i / 15, merge: true })
  const cellData = new Float32Array(cells.length * 16)
  cell.thinInstanceSetBuffer('matrix', cellData, 16, false)
  // A wave of light over the lattice, as its own additive layer.
  const lit = CreateGround('lit', { width: 1.96, height: 1.96 }, scene)
  lit.material = shine(paint(8, 8, (c) => ((c.fillStyle = '#0c3a3d'), c.fillRect(0, 0, 8, 8))))
  lit.alwaysSelectAsActiveMesh = true
  const LIT = 40
  const litData = new Float32Array(LIT * 16)
  lit.thinInstanceSetBuffer('matrix', litData, 16, false)

  const pillarSpots = [[3, 3], [7, 9], [11, 5], [5, 13], [13, 13], [9, -1], [15, 13], [33, 19], [55, 19], [69, 13], [73, 17], [91, 15]]
  const pillarMat = shine(
    paint(128, 256, (c) => {
      c.fillStyle = '#04181a'
      c.fillRect(0, 0, 128, 256)
      c.strokeStyle = '#3FC5C9'
      c.lineWidth = 3
      c.strokeRect(2, 2, 124, 252)
    }),
  )
  pillarMat.fogEnabled = true
  const pillarAt = (x, z, h, k, mat = pillarMat, spotMat = spots.teal) => {
    const box = CreateBox('pillar', { width: 1.1, depth: 1.1, height: h }, scene)
    box.material = mat
    const cap = halo(spotMat, 1.5)
    return { box, cap, x, z, h, d: 0.4 + Math.min(k, 12) * 0.06 }
  }
  const pillars = pillarSpots.map(([x, z], k) => pillarAt(x, z, 1.4 + hash(k, 3) * 2.2, k))

  // --- The road here: one pillar per career phase, each taller than the last ------
  const plaque = (text, w, h, { color = '#6FE0E0', size = 46, fill = null, font = '500 46px "JetBrains Mono", monospace' } = {}) => {
    const px = 512
    const py = Math.round((px * h) / w)
    const m = flat(Color3.Black())
    m.emissiveTexture = paint(px, py, (c) => {
      c.fillStyle = fill || '#000'
      c.fillRect(0, 0, px, py)
      c.fillStyle = color
      c.font = font
      c.textBaseline = 'middle'
      if (fill) c.fillText(text, 22, py / 2 + size * 0.05)
      else {
        c.textAlign = 'center'
        c.fillText(text, px / 2, py / 2)
      }
    })
    if (!fill) {
      m.alpha = 0.999
      m.alphaMode = Constants.ALPHA_ADD
      m.disableDepthWrite = true
    }
    const p = CreatePlane('plaque', { width: w, height: h }, scene)
    p.material = m
    return p
  }
  const emberPillar = shine(
    paint(128, 256, (c) => {
      c.fillStyle = '#1c0d04'
      c.fillRect(0, 0, 128, 256)
      c.strokeStyle = '#E8823A'
      c.lineWidth = 3
      c.strokeRect(2, 2, 124, 252)
    }),
  )
  const road = [...phases.map((p) => [p.word, false]), ['Worlds', true]].map(([word, fireSide], k) => {
    const q = pillarAt(18.4 + k * 2.1, 3.4 + k * 0.9, 1 + k * 0.78, k, fireSide ? emberPillar : pillarMat, fireSide ? spots.fire : spots.teal)
    q.label = plaque(word, 2.7, 0.5, { color: fireSide ? '#F5A766' : '#9FF0F0', font: '500 62px "Space Grotesk", sans-serif' })
    q.label.billboardMode = Mesh.BILLBOARDMODE_ALL
    q.label.position.set(q.x, q.h + 0.75, q.z)
    pillars.push(q)
    return q
  })

  // --- Sparks of light: embers, dust and signals, one draw call each ------------
  const swarm = (n, material) => {
    const mesh = CreatePlane('swarm', { size: 1 }, scene)
    mesh.material = material
    mesh.alwaysSelectAsActiveMesh = true
    const data = new Float32Array(n * 16)
    mesh.thinInstanceSetBuffer('matrix', data, 16, false)
    return { mesh, n, data }
  }
  const embers = swarm(coarse ? 50 : 100, spots.fire)
  const dust = swarm(coarse ? 40 : 80, spots.teal)
  const signals = swarm(28, spots.teal)
  const burst = swarm(16, spots.red)

  // --- Seam ----------------------------------------------------------------------
  const seam = CreateBox('seam', { width: 0.05, height: 0.03, depth: 60 }, scene)
  seam.material = flat(Color3.White())
  seam.material.fogEnabled = false
  const beam = CreatePlane('beam', { width: 2.6, height: 70 }, scene)
  beam.material = shine(
    paint(256, 4, (c) => {
      const g = c.createLinearGradient(0, 0, 256, 0)
      ;[[0, '#000'], [0.36, '#3a1c08'], [0.49, '#ffb27a'], [0.5, '#fff'], [0.51, '#7fe8ea'], [0.64, '#08282a'], [1, '#000']].forEach((s) => g.addColorStop(...s))
      c.fillStyle = g
      c.fillRect(0, 0, 256, 4)
    }),
  )
  beam.position.set(0, 0, 34)

  // --- The gate --------------------------------------------------------------------
  const gate = new TransformNode('gate', scene)
  gate.position.copyFrom(GATE)
  const rings = [[1.75, 0.1], [2.05, 0.035]].map(([r, thickness]) => {
    const m = CreateTorus('ring', { diameter: r * 2, thickness, tessellation: 6 }, scene)
    m.rotation.z = Math.PI / 2
    m.parent = gate
    m.material = flat(TEAL)
    return m
  })
  const veil = CreateDisc('veil', { radius: 1.7, tessellation: 6 }, scene)
  veil.rotation.y = Math.PI / 2
  veil.parent = gate
  veil.material = flat(TEAL, 0.16)
  const orb = halo(spots.teal, 2)
  const orbs = { allow: spots.teal, block: spots.red, escalate: spots.amber }
  const core = halo(spot(Color3.White()), 0.9)
  const person = halo(spots.amber, 2.8)
  person.position.set(GATE.x, GATE.y + 2.9, GATE.z)

  // --- Assessor: the 38 Annex A controls, a column per group --------------------
  const stations = {}
  const station = (id, [x, y, z], reach) => {
    const node = new TransformNode(id, scene)
    node.position.set(x, y, z)
    node.setEnabled(false)
    stations[id] = { node, reach }
    return node
  }
  const wall = station('assessor', WALL)
  const controls = []
  by.assessor.controlGroups.forEach(([code, n], g) => {
    const x = (g - 4) * 1.18
    for (let k = 0; k < n; k++) controls.push([x, 0.95 + k * 0.62])
    const tag = plaque(code, 1.1, 0.4, { font: '500 150px "JetBrains Mono", monospace' })
    tag.parent = wall
    tag.position.set(x, 0.36, 0)
  })
  const tile = (body, line) =>
    shine(
      paint(128, 64, (c) => {
        c.fillStyle = body
        c.fillRect(0, 0, 128, 64)
        c.strokeStyle = line
        c.lineWidth = 4
        c.strokeRect(2, 2, 124, 60)
      }),
    )
  const board38 = (mat, z) => {
    const m = CreatePlane('control', { width: 1.04, height: 0.52 }, scene)
    m.material = mat
    m.parent = wall
    m.alwaysSelectAsActiveMesh = true
    const data = new Float32Array(controls.length * 16)
    m.thinInstanceSetBuffer('matrix', data, 16, false)
    return { m, data, z }
  }
  const unmet = board38(tile('#030d0e', '#1b5558'), 0)
  const met = board38(tile('#1c7f84', '#9ff5f5'), -0.03)

  // --- Fortess Files: the building ------------------------------------------------
  const building = station('tower', TOWER)
  const edges = (color) => {
    const m = shine(
      paint(256, 64, (c) => {
        c.fillStyle = '#000'
        c.fillRect(0, 0, 256, 64)
        c.strokeStyle = `rgb(${color.r * 255},${color.g * 255},${color.b * 255})`
        c.lineWidth = 3
        c.strokeRect(2, 2, 252, 60)
      }),
    )
    return m
  }
  const edgeOf = { calm: edges(TEAL), breached: edges(RED), defended: edges(hex('#B5FFFF')) }
  const bodyOf = { calm: flat(hex('#0B1322')), breached: flat(hex('#4A1014')), defended: flat(hex('#12585C')) }
  const floor = (code, name, x, k) => {
    const node = new TransformNode('floor', scene)
    node.parent = building
    node.position.set(x, 0.45 + k * 0.92, 0)
    const body = CreateBox('body', { width: 4.1, height: 0.8, depth: 2.6 }, scene)
    const edge = CreateBox('edge', { width: 4.14, height: 0.84, depth: 2.64 }, scene)
    const face = plaque(`${code.padEnd(4)}${name.toUpperCase()}`, 3.9, 0.6, { fill: '#0B1322', size: 44, font: '500 42px "JetBrains Mono", monospace' })
    face.position.z = -1.35
    for (const m of [body, edge, face]) m.parent = node
    return { node, body, edge, face, state: 'calm', since: -9 }
  }
  const towerFloors = by.fortess.tower.map((n, k) => floor(`F${k + 1}`, n, -2.2, k))
  by.fortess.wing.map((n, k) => floor(`G${k + 1}`, n, 2.2, k)).forEach((f) => paintFloor(f))
  towerFloors.forEach((f) => paintFloor(f))
  function paintFloor(f) {
    f.body.material = bodyOf[f.state]
    f.edge.material = edgeOf[f.state]
  }
  const siren = halo(spots.red, 7)
  siren.parent = building

  // --- Saanp Seedhi: the tutorial board and two dice ---------------------------------
  const table = station('board', BOARD)
  const { side } = saanpSeedhi.tutorial
  const Q = 1.7
  const square = (n) => {
    const row = Math.floor((n - 1) / side)
    const c = (n - 1) % side
    return [((row % 2 ? side - 1 - c : c) - (side - 1) / 2) * Q, (row - (side - 1) / 2) * Q]
  }
  const matte = (color, glow = 0.45) => {
    const m = new StandardMaterial('matte', scene)
    m.diffuseColor = hex(color)
    m.emissiveColor = hex(color).scale(glow)
    m.specularColor = Color3.Black()
    return m
  }
  // The board is the game's own art (frame included), painted from its drawing code.
  // `EDGE` is the whole picture's width over the squares' width.
  const EDGE = 912 / 860
  const art = (file, size, y) => {
    const m = flat(new Color3(0.94, 0.94, 0.94))
    m.diffuseTexture = new Texture(`/builds/saanp-seedhi/${file}`, scene)
    m.diffuseTexture.hasAlpha = true
    m.diffuseTexture.anisotropicFilteringLevel = 8
    m.useAlphaFromDiffuseTexture = true
    const g = CreateGround(file, { width: size, height: size }, scene)
    g.position.y = y
    g.material = m
    g.parent = table
    return g
  }
  const frame = CreateBox('frame', { width: side * Q * EDGE - 0.12, depth: side * Q * EDGE - 0.12, height: 0.34 }, scene)
  frame.material = matte('#8A5528')
  frame.position.y = 0.19
  frame.parent = table
  art('board.webp', side * Q * EDGE, 0.37)
  // The snakes' heads float a little above their bodies.
  const heads = art('board-heads.webp', side * Q * EDGE, 0.5)
  // Box faces in Babylon's order (+z -z +x -x +y -y), and the value on each.
  const FACES = [[0, 0, 1, 1], [0, 0, -1, 6], [1, 0, 0, 2], [-1, 0, 0, 5], [0, 1, 0, 3], [0, -1, 0, 4]]
  const die = (file, x) => {
    const m = flat(new Color3(1, 1, 1))
    m.diffuseTexture = new Texture(`/builds/saanp-seedhi/${file}`, scene)
    const box = CreateBox('die', { size: 1.15, faceUV: FACES.map((f) => new Vector4((f[3] - 1) / 6, 0, f[3] / 6, 1)) }, scene)
    box.material = m
    box.parent = table
    box.rotationQuaternion = new Quaternion()
    return { box, x, from: new Quaternion(), to: new Quaternion() }
  }
  const dice = [die('dice-0.webp', -1.1), die('dice-1.webp', 1.1)]
  const face = (d, value) => {
    const f = FACES.find((q) => q[3] === value)
    // Turned to the camera, not up, so the number that counts is the one you see.
    const to = (tall ? new Vector3(0, 0.78, -0.62) : new Vector3(-0.14, 0.6, -0.78)).normalize()
    Quaternion.FromUnitVectorsToRef(new Vector3(f[0], f[1], f[2]), to, d.to)
  }
  dice.forEach((d, k) => face(d, k ? 5 : 3))
  let rolled = -9
  let hop = { path: [1], at: -9 }

  // --- Thela Hustle: Raju's shop in Mumbai, in the game's own pixels ----------------------
  const street = station('street', STREET, 0.95)
  const TH = '/builds/thela-hustle/mumbai-'
  const PX = 0.66 / 34 // one game pixel, in world units
  const paved = (file, w, d, z, y, u, v) => {
    const tex = new Texture(`${TH}${file}.png`, scene, false, true, Texture.TRILINEAR_SAMPLINGMODE)
    tex.anisotropicFilteringLevel = 8
    tex.uScale = u
    tex.vScale = v
    const g = CreateGround(file, { width: w, height: d }, scene)
    g.position.set(0, y, z)
    g.material = matte('#FFFFFF', 0.62)
    g.material.diffuseColor = new Color3(0.3, 0.3, 0.3)
    g.material.diffuseTexture = tex
    g.parent = street
  }
  const RAILS = -6.4
  paved('road', 340 * PX * 6, 504 * PX * 2, 1.6 - 504 * PX, 0.06, 6, 2)
  paved('station', 720 * PX * 3, 156 * PX, RAILS + 0.7, 0.09, 3, 1)

  // The stations' pictures load after the opening is on screen.
  let people = null
  let dabba = null
  let train = null
  let tara = null
  const fragments = []
  let lamp = null
  async function furnish() {
    const numbers = thelaHustle.numbers
    const who = (name) => (thelaHustle.cast.find((c) => c.name === name) || numbers.customers.find((c) => c.name === name)).sprite
    const actor = (name, x, z, flip) => {
      const q = who(name)
      const p = sprite(q.src, q.w, q.h, [x, 0.06, z], { k: 0.66, bright: 0.9, frames: q.frames })
      p.mesh.parent = street
      p.mesh.metadata = { flip, fps: q.fps, frames: q.frames }
      return p
    }
    // Flat, facing the road: the shop, its counter and the chawls beside it.
    const stand = (file, w, h, x, y, z) => {
      const p = sprite(`${TH}${file}.png`, w, h, [x, y, z], { k: 0.66, bright: 0.85 })
      p.mesh.billboardMode = Mesh.BILLBOARDMODE_NONE
      p.mesh.parent = street
      return p
    }
    // The game looks down at the counter, so the shop and Raju stand higher behind it.
    stand('shop', 432, 192, 0, 94 * PX, 1.1)
    stand('counter', 424, 184, 0, 0.08, 0.3)
    const HOUSE = { a: 482, b: 444, c: 476, d: 444 }
    ;[['d', -14.55], ['c', -11.63], ['b', -8.71], ['d', -5.79], ['a', 5.79], ['b', 8.71], ['c', 11.63], ['d', 14.55]].forEach(([id, x]) => stand(`chawl-${id}`, 150, HOUSE[id], x, 0.07, 1.2))
    // Rooftops behind the shop.
    ;[['b', -4.35], ['c', -1.45], ['d', 1.45], ['b', 4.35]].forEach(([id, x]) => stand(`chawl-${id}`, 150, HOUSE[id], x, 0.07, 3))
    const local = (file, w, h, x, y, z, fps) => {
      const p = sprite(`${TH}${file}.png`, w, h, [x, y, z], { k: 0.66, bright: 0.9, frames: 8 })
      p.mesh.parent = street
      p.mesh.metadata = { flip: false, fps, frames: 8 }
      return p
    }
    dabba = local('dabba', 66, 126, -8, 0.06, -3.4, 9)
    people = [local('raju', 68, 122, 0.1, 84 * PX, 0.7, 7), local('commuter', 64, 114, -2.4, 0.06, -1.3, 7), actor('Aunty-ji', 2.2, -1.1, true), local('sheru', 36, 58, 4.3, 0.06, -1.6, 6), dabba]
    train = stand('train', 256 * 3, 96, -40, 0.12, RAILS)
    train.tex.wrapU = Texture.WRAP_ADDRESSMODE
    train.tex.uScale = 3
    ;[[-9.8, 0.4], [-3.9, 1.2], [-8, 6.6]].forEach(([x, z]) => {
      const f = sprite('prop_ashen_fragment.png', 26, 29, [x, 0.25, z], { bright: 1 })
      f.glow = halo(spots.fire, 2.2)
      f.glow.position.set(x, 0.7, z)
      f.at = [x, z]
      fragments.push(f)
    })
    lamp = sprite('prop_diya_lamp.png', 33, 32, [-7.4, 0, 1.2], { bright: 0.45 })
    lamp.glow = halo(spots.fire, 4)
    lamp.glow.position.set(-7.4, 0.8, 1.1)
    // Tara is a vector drawing: paint her into a texture at a useful size.
    const img = new Image(256, 256)
    img.src = saanpSeedhi.cast[0].src
    await img.decode().catch(() => {})
    if (scene.isDisposed) return
    const t = new DynamicTexture('tara', { width: 256, height: 256 }, scene, true)
    if (img.naturalWidth) t.getContext().drawImage(img, 0, 0, 256, 256)
    t.update()
    t.hasAlpha = true
    const m = flat(new Color3(0.9, 0.9, 0.9))
    m.diffuseTexture = t
    m.emissiveColor = Color3.Black()
    m.emissiveTexture = t
    m.useAlphaFromDiffuseTexture = false
    const p = CreatePlane('tara', { size: 2.1 }, scene)
    p.material = m
    p.parent = table
    p.billboardMode = Mesh.BILLBOARDMODE_ALL
    tara = p
    redraw()
  }

  // --- Time ---------------------------------------------------------------------------
  const scale = new Vector3()
  const where = new Vector3()
  const turn = new Quaternion()
  const m4 = new Matrix()
  const write = (data, k, x, y, z, s, facing = Quaternion.Identity(), sy = s) => {
    scale.set(s, sy, s)
    where.set(x, y, z)
    Matrix.ComposeToRef(scale, facing, where, m4)
    m4.copyToArray(data, k * 16)
  }

  let t = still ? 20 : 0
  let stop = 0
  let wanted = 0
  let built = false
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  let call = null // { verdict, at, decided, ok }

  function moveCamera() {
    const k = Math.min(STOPS.length - 2, Math.max(0, Math.floor(stop)))
    const u = smooth(clamp(stop - k))
    const [a, b] = [STOPS[k], STOPS[k + 1]].map((s) => (tall ? s.tall : s))
    const at = (key, n) => mix(a[key][n], b[key][n], u)
    const far = Math.abs(b.eye[0] - a.eye[0])
    camera.position.set(at('eye', 0) + pointer.x * 0.7, at('eye', 1) - pointer.y * 0.35 + Math.sin(Math.PI * u) * Math.min(2.5, far * 0.1), at('eye', 2))
    where.set(at('look', 0), at('look', 1), at('look', 2))
    camera.setTarget(where)
  }

  // The worlds grow into each other: stone on the lab side, lattice on the other.
  let merged = -1
  function merge(m) {
    if (Math.abs(m - merged) < 0.002) return
    merged = m
    // The seam closes, and light reaches both halves.
    seam.scaling.x = beam.scaling.x = Math.max(0.001, 1 - smooth(m))
    sky.intensity = 0.42 + 0.45 * m
    const g = (d) => out(ramp(m, d * 0.65, d * 0.65 + 0.35))
    for (const { mesh, list, data } of tiles) {
      list.forEach((q, k) => q.merge && write(data, k, q.x, q.y - (1 - g(q.d)) * 4, q.z, m > 0 && g(q.d) > 0 ? 1 : 0))
      mesh.thinInstanceBufferUpdated('matrix')
    }
    cells.forEach((q, k) => q.merge && write(cellData, k, q.x, q.y, q.z, m > 0 ? g(q.d) : 0))
    cell.thinInstanceBufferUpdated('matrix')
  }

  function drawStations() {
    for (const q of Object.values(stations)) q.node.setEnabled(near(q.node.name, q.reach))
    const place = near('board') ? [-66, 7, 3] : near('street') ? [-38, 6, -1] : [-8, 5, -1]
    lantern.position.set(...place)
    lantern.intensity = near('board') || near('street') ? 0.9 : 0

    if (stations.assessor.node.isEnabled()) {
      const lit = ramp(stop, AT.assessor - 0.55, AT.assessor - 0.02) * controls.length
      controls.forEach(([x, y], k) => {
        write(unmet.data, k, x, y, unmet.z, 1)
        write(met.data, k, x, y, met.z, out(clamp(lit - k)))
      })
      unmet.m.thinInstanceBufferUpdated('matrix')
      met.m.thinInstanceBufferUpdated('matrix')
    }

    if (stations.tower.node.isEnabled()) {
      const hot = towerFloors.find((f) => f.state === 'breached')
      siren.setEnabled(Boolean(hot))
      if (hot) {
        siren.position.set(hot.node.position.x - 1.6, hot.node.position.y, -2)
        siren.scaling.setAll(0.7 + 0.3 * Math.sin(t * 6))
      }
      for (const f of towerFloors) {
        const kick = Math.max(0, 1 - (t - f.since) / 0.6)
        f.node.position.x = -2.2 + (f.state === 'breached' ? Math.sin(t * 60) * 0.12 * kick : 0)
        f.node.position.z = f.state === 'breached' ? -0.35 * out(clamp((t - f.since) / 0.4)) : 0
      }
    }

    if (stations.board.node.isEnabled()) {
      heads.position.y = 0.5 + Math.sin(t * 1.8) * 0.04
      const v = clamp((t - rolled) / (ROLL_MS / 1000))
      dice.forEach((d, k) => {
        const spin = (1 - out(v)) * (9 + k * 2)
        Quaternion.RotationYawPitchRollToRef(spin, spin * 1.3, spin * 0.7, d.from)
        d.from.multiplyToRef(d.to, d.box.rotationQuaternion)
        const bounce = v < 1 ? Math.abs(Math.sin(v * Math.PI * 2.5)) * (1 - v) * 2.2 : 0
        d.box.position.set(d.x * 1.1, 0.95 + bounce, 5.8)
      })
      if (tara) {
        const step = Math.min(hop.path.length - 1, Math.max(0, (t - hop.at) / (HOP_MS / 1000)))
        const n = Math.floor(step)
        const u = step - n
        const a = square(hop.path[n])
        const b = square(hop.path[Math.min(n + 1, hop.path.length - 1)])
        tara.position.set(mix(a[0], b[0], smooth(u)), 1.45 + Math.sin(u * Math.PI) * 0.8, mix(a[1], b[1], smooth(u)) - 0.2)
      }
    }

    if (people && stations.street.node.isEnabled()) {
      people.forEach(({ mesh, tex }) => {
        const { flip, fps, frames } = mesh.metadata
        const f = Math.floor(t * fps) % frames
        tex.uScale = (flip ? -1 : 1) / frames
        tex.uOffset = (flip ? f + 1 : f) / frames
      })
      dabba.mesh.position.x = -9 + ((t * 0.9 + 6) % 18)
      // The local train comes through every so often.
      train.mesh.position.x = still ? -40 : -26 + ((t * 6.5) % 110)
    }

    const playing = near('aghori', 0.9)
    fragments.forEach((f, k) => {
      const on = playing && !f.taken
      f.mesh.setEnabled(on)
      f.glow.setEnabled(on)
      if (!on) return
      f.mesh.position.y = 0.75 + Math.sin(t * 2 + k) * 0.12
      f.glow.scaling.setAll(0.8 + 0.2 * Math.sin(t * 3 + k * 2))
    })
    if (lamp) {
      const lit = fragments.length > 0 && fragments.every((f) => f.taken)
      lamp.mesh.setEnabled(playing || stop > AT.aghori)
      lamp.glow.setEnabled(lit && lamp.mesh.isEnabled())
      lamp.mesh.material.emissiveColor.set(lit ? 1 : 0.45, lit ? 1 : 0.45, lit ? 1 : 0.45)
      lamp.glow.scaling.setAll(0.9 + 0.1 * Math.sin(t * 9))
    }
  }

  // The Aghori paces the courtyard by himself until the visitor takes over.
  const steer = { x: -9, z: 2.4, tx: -2, tz: 2.4, left: false, moving: true, held: false }
  function walk(dt) {
    if (!near('aghori', 0.75) && steer.held) Object.assign(steer, { held: false, tx: -2, tz: 2.4 })
    const [dx, dz] = [steer.tx - steer.x, steer.tz - steer.z]
    const far = Math.hypot(dx, dz)
    steer.moving = far > 0.05
    if (steer.moving) {
      const step = Math.min(far, dt * (steer.held ? 3.6 : 0.56))
      steer.x += (dx / far) * step
      steer.z += (dz / far) * step
      if (Math.abs(dx) > 0.05) steer.left = dx < 0
      // Around the fire, not through it.
      const [fx, fz] = [steer.x - DHUNI[0], steer.z - DHUNI[2] + 0.2]
      const r = Math.hypot(fx, fz)
      if (r < 1.5) {
        // Slide sideways, so a straight walk into the fire still gets past it.
        const push = (1.5 - r) / (r || 1)
        steer.x += fx * push + (fz >= 0 ? 1 : -1) * Math.sign(dx || 1) * 0.02
        steer.z += fz * push + (Math.abs(fz) < 0.2 ? -0.03 : 0)
      }
    } else if (!steer.held) {
      steer.tx = steer.tx > -5 ? -9.5 : -2
      steer.tz = 2.4
    }
    if (near('aghori', 0.75) && steer.held) {
      for (const f of fragments) {
        if (f.taken || Math.hypot(f.at[0] - steer.x, f.at[1] - steer.z) > 1.1) continue
        f.taken = true
        onEvent('fragment', fragments.filter((q) => q.taken).length)
      }
    }
  }
  const goTo = (x, z) => {
    steer.held = true
    steer.tx = clamp(x, -11, -1.6)
    steer.tz = clamp(z, -3, 8)
    if (!still) return
    for (let k = 0; k < 400 && (k === 0 || steer.moving); k++) walk(0.05)
    draw()
  }

  function buildIn() {
    const p = (d) => out(ramp(t, 0.3 + d * 1.5, 1.3 + d * 1.5))
    for (const { mesh, list, data } of tiles) {
      list.forEach((q, k) => {
        if (q.merge) return
        const g = p(q.d)
        write(data, k, q.x, q.y - (1 - g) * 5, q.z, g > 0 ? 1 : 0)
      })
      mesh.thinInstanceBufferUpdated('matrix')
    }
    cells.forEach((q, k) => {
      if (q.merge) return
      const g = p(q.d)
      write(cellData, k, q.x, (1 - g) * 4, q.z, g > 0 ? 1 : 0)
    })
    cell.thinInstanceBufferUpdated('matrix')
    props.forEach((q, k) => {
      const g = Math.max(0.001, out(ramp(t, 1.5 + k * 0.12, 2.3 + k * 0.12)))
      q.mesh.scaling.setAll(g)
      q.mesh.position.y = q.base * g
    })
    for (const q of pillars) {
      const g = Math.max(0.001, out(ramp(t, 0.8 + q.d, 1.8 + q.d)))
      q.box.scaling.y = g
      q.box.position.set(q.x, (q.h / 2) * g, q.z)
      q.cap.position.set(q.x, q.h * g, q.z)
    }
    walker.mesh.scaling.setAll(Math.max(0.001, out(ramp(t, 2.2, 2.8))))
    const g = out(ramp(t, 0, 1))
    seam.scaling.z = Math.max(0.001, g)
    seam.position.set(0, 0.03, -20 + 30 * g)
    beam.scaling.y = Math.max(0.001, g)
    built = t > 5
  }

  function drawCall() {
    const s = call ? t - call.at : -1
    const here = near('gate')
    gate.setEnabled(here)
    core.setEnabled(false)
    orb.setEnabled(false)
    person.setEnabled(false)
    burst.mesh.setEnabled(false)
    let tint = TEAL
    if (here && call) {
      const { verdict } = call
      const hit = s - TRAVEL
      const place = (x, y, z = GATE.z) => {
        core.setEnabled(true)
        core.position.set(x, y, z)
        orb.setEnabled(hit >= 0)
        orb.position.set(x, y, z)
      }
      if (hit < 0) place(GATE.x - 7 * (1 - s / TRAVEL), GATE.y)
      else {
        let fate = verdict
        let since = hit
        if (verdict === 'escalate') {
          tint = AMBER
          orb.material = orbs.escalate
          const up = smooth(ramp(hit, 0, 0.5))
          person.setEnabled(!call.decided)
          person.scaling.setAll(0.8 + 0.12 * Math.sin(t * 4))
          if (!call.decided) place(GATE.x, GATE.y + up * 2.9)
          fate = call.decided ? (call.ok ? 'allow' : 'block') : null
          since = call.decided ? t - call.decided : 0
        }
        if (fate) {
          tint = fate === 'block' ? RED : TEAL
          orb.material = orbs[fate]
          const y0 = verdict === 'escalate' ? 2.9 : 0
          if (fate === 'allow' && since < 1.6) place(GATE.x + since * 9, GATE.y + y0 * (1 - smooth(ramp(since, 0, 0.6))))
          if (fate === 'block' && since < 0.8) {
            burst.mesh.setEnabled(true)
            for (let k = 0; k < burst.n; k++) {
              const a = (k / burst.n) * Math.PI * 2
              const r = out(ramp(since, 0, 0.8)) * (1.4 + hash(k, 2) * 1.2)
              write(burst.data, k, GATE.x - 0.2 - r * 0.6, GATE.y + y0 + Math.sin(a) * r, GATE.z + Math.cos(a) * r, 1.1 * (1 - since / 0.8), turn)
            }
            burst.mesh.thinInstanceBufferUpdated('matrix')
          }
          // The gate keeps the colour of its verdict for a moment.
          if (since > 1.6) tint = Color3.Lerp(tint, TEAL, ramp(since, 1.6, 2.4))
        }
      }
    }
    rings.forEach((r, k) => tint.scaleToRef(k ? 0.8 : 1.15, r.material.emissiveColor))
    rings[1].rotation.x = t * 0.3
    veil.material.emissiveColor.copyFrom(tint)
  }

  function draw() {
    moveCamera()
    if (!built) buildIn()
    if (built) merge(ramp(stop, AT.end - 0.62, AT.end - 0.02))
    drawStations()
    for (const q of road) q.label.setEnabled(near('career', 0.8))
    scene.updateTransformMatrix(true)
    Quaternion.FromRotationMatrixToRef(camera.getWorldMatrix().getRotationMatrix(), turn)

    const flick = 0.85 + 0.15 * Math.sin(t * 11) * Math.sin(t * 4.3) + 0.06 * Math.sin(t * 23)
    fire.intensity = 1.9 * flick * ramp(t, 1.6, 3)
    hearth.scaling.setAll(Math.max(0.001, flick * ramp(t, 1.6, 2.6)))

    walker.mesh.position.x = steer.x
    walker.mesh.position.z = steer.z
    const frame = steer.moving ? Math.floor(t * (steer.held ? 13 : 9)) % 8 : 0
    walker.tex.uRotationCenter = 0
    walker.tex.uScale = (steer.left ? -1 : 1) / 8
    walker.tex.uOffset = (steer.left ? frame + 1 : frame) / 8

    for (let k = 0; k < embers.n; k++) {
      const v = (t / (3.2 + hash(k, 1) * 3) + hash(k, 2)) % 1
      const wide = k % 3 === 0
      const x = (wide ? -hash(k, 3) * 18 : DHUNI[0] + (hash(k, 3) - 0.5) * 0.7) + Math.sin(t * 1.3 + k) * 0.35 * v + v * v * 1.4 * (hash(k, 5) - 0.3)
      const z = wide ? hash(k, 4) * 16 - 4 : DHUNI[2] + (hash(k, 4) - 0.5) * 0.4
      write(embers.data, k, x, 0.9 + v * (3 + hash(k, 6) * 4), z, 0.2 * Math.sin(Math.PI * v) * ramp(t, 2, 3) * (0.6 + hash(k, 7)), turn)
    }
    embers.mesh.thinInstanceBufferUpdated('matrix')
    const cx = Math.max(12, camera.position.x)
    for (let k = 0; k < dust.n; k++) write(dust.data, k, cx + (hash(k, 11) - 0.5) * 34, 0.3 + ((hash(k, 12) * 7 + t * 0.12) % 7), hash(k, 13) * 20 - 4, 0.14 * (0.5 + 0.5 * Math.sin(t * 1.7 + k)) * ramp(t, 1, 2), turn)
    dust.mesh.thinInstanceBufferUpdated('matrix')
    for (let k = 0; k < signals.n; k++) {
      const v = (t * (0.05 + hash(k, 5) * 0.05) + hash(k, 6)) % 1
      write(signals.data, k, (1 - v) * 96, 0.12, Math.floor(hash(k, 1) * 10) * 2 - 4, 0.9 * Math.sin(Math.PI * v) * ramp(t, 2, 3), turn)
    }
    signals.mesh.thinInstanceBufferUpdated('matrix')
    for (let k = 0; k < LIT; k++) {
      const beat = t * 0.35 + hash(k, 21)
      const n = Math.floor(beat)
      const q = cells[Math.floor(hash(k * 7.3, n) * labCells)]
      write(litData, k, q.x, 0.01, q.z, built ? Math.min(1, Math.sin(Math.PI * (beat - n)) * 2) : 0)
    }
    lit.thinInstanceBufferUpdated('matrix')

    drawCall()
    scene.render()
  }

  // --- Loop -----------------------------------------------------------------------------
  let slow = 0
  const loop = () => {
    const dt = Math.min(0.05, engine.getDeltaTime() / 1000)
    t += dt
    stop += (wanted - stop) * (1 - Math.exp(-dt * 5))
    walk(dt)
    pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 3))
    pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 3))
    draw()
    // If the device keeps missing 40 fps, draw fewer pixels.
    slow = dt > 0.025 ? slow + 1 : Math.max(0, slow - 1)
    if (built && slow > 45 && quality > 0.8) {
      quality *= 0.8
      engine.setHardwareScalingLevel(1 / quality)
      slow = 0
    }
  }
  const redraw = () => still && draw()
  const resize = () => {
    engine.resize()
    tall = engine.getRenderWidth() < engine.getRenderHeight() * 0.95
    camera.fov = tall ? 0.98 : 0.72
    redraw()
  }

  await scene.whenReadyAsync()
  resize()
  furnish()

  let running = false
  return {
    start() {
      if (still || running) return
      running = true
      engine.runRenderLoop(loop)
    },
    stop() {
      running = false
      engine.stopRenderLoop(loop)
    },
    resize,
    setStop(n) {
      wanted = n
      if (!still || Math.round(n) === stop) return
      stop = Math.round(n)
      draw()
    },
    setPointer(x, y) {
      pointer.tx = x
      pointer.ty = y
    },
    // A call flies at the gate and meets its verdict: allow, block or escalate.
    send(verdict) {
      call = { verdict, at: still ? t - TRAVEL - 0.6 : t }
      if (still && verdict === 'block') call.at = t - TRAVEL - 0.3
      redraw()
    },
    // Fortess Files: a tower floor goes from calm to breached to defended.
    setFloor(k, state) {
      for (const f of towerFloors) if (f.state === 'breached') f.state = 'calm'
      Object.assign(towerFloors[k], { state, since: still ? t - 9 : t })
      towerFloors.forEach(paintFloor)
      redraw()
    },
    roll(a, b) {
      face(dice[0], a)
      face(dice[1], b)
      rolled = still ? -99 : t
      redraw()
    },
    // Tara goes square by square; a ladder or snake is one long hop at the end.
    hop(path) {
      hop = { path, at: still ? -99 : t }
      redraw()
    },
    step(dx, dz) {
      const from = steer.held && steer.moving ? [steer.tx, steer.tz] : [steer.x, steer.z]
      goTo(from[0] + dx, from[1] + dz)
    },
    // A tap on the ground, in canvas pixels, sends the Aghori there.
    tap(x, y) {
      if (!near('aghori', 0.6)) return
      const ray = scene.createPickingRay(x, y, Matrix.Identity(), camera)
      if (ray.direction.y > -0.02) return
      const d = -ray.origin.y / ray.direction.y
      goTo(ray.origin.x + ray.direction.x * d, ray.origin.z + ray.direction.z * d)
    },
    restart() {
      for (const f of fragments) f.taken = false
      redraw()
    },
    // A person's answer to an escalated call.
    decide(ok) {
      if (!call) return
      call.decided = t - (still ? 0.3 : 0)
      call.ok = ok
      redraw()
    },
    stats: () => ({ fps: Math.round(engine.getFps()), quality, meshes: scene.getActiveMeshes().length }),
    destroy() {
      engine.stopRenderLoop()
      scene.dispose()
      engine.dispose()
    },
  }
}
