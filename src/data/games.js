// Game development: Aghori: The Path Beyond and the prototypes around it.
//
// Source of truth: the game's own repository (README.md, PROJECT_STATUS.md,
// TECHNICAL_ARCHITECTURE.md, data/*.tres). Update this file when the
// project status changes. Never describe a feature as done unless
// PROJECT_STATUS.md marks it done, and never show art that isn't in the game.
//
// Art lives in public/builds/aghori/ (v01 = the first art set, drawn by the
// project's own Python generator; v11 = the current painted set).

const ART = '/builds/aghori'

export const aghori = {
  name: 'Aghori: The Path Beyond',
  kind: 'Indie game · isometric 2D RPG',
  engine: 'Godot 4.7.2',
  chapter: 'Chapter One · Smashan Bhoomi',
  status: { label: 'In development · first playable', tone: 'build' },
  pitch:
    'An isometric 2D adventure inspired by Indian spiritual and tantric themes. One ascetic walks the cremation ground at night, reads what the dead left behind, and fights the spirits that never left.',
  disclaimer:
    'A fictional fantasy. Its mechanics and imagery are not claims about authentic Aghori religious practice.',
  teaser: { src: `${ART}/teaser.mp4`, poster: `${ART}/teaser-poster.jpg`, seconds: 22 },
  // Lines that appear in the teaser and in the game itself.
  lore: {
    tablet: [
      'The tablet is worn smooth by ash and rain. A few lines can still be read:',
      '“Where the fires of the dead burn low, Ashen Fragments gather.”',
      '“Bring three to the shrine lamp, and the path beyond will be lit.”',
    ],
    completion: 'The shrine lamp burns again. Somewhere beyond the cremation ground, the path stirs.',
    teaser: ['Where the river remembers the fire…', 'One ascetic. One path beyond.', 'Uncover what was forgotten.'],
  },
  mission: {
    title: 'First Embers',
    brief: 'Smashan Bhoomi lies cold. Wake the shrine lamp.',
    steps: ['Read the stone tablet', 'Gather 3 Ashen Fragments', 'Light the shrine lamp'],
  },
}

// The Aghori fights alone, turn by turn, with focus as the resource.
// Values from data/combat/*.tres.
export const moves = [
  { name: 'Trishul Strike', element: null, focus: 0, note: 'A swift thrust of the trishul. Costs no focus.' },
  { name: 'Nada Pulse', element: 'nada', focus: 3, power: 55, note: 'A wave of sacred sound. Cracks stone.' },
  { name: 'Dhuni Flame', element: 'agni', focus: 3, power: 55, note: 'Fire from the dhuni. Burns away illusions.' },
  { name: 'Bhasma Veil', element: 'ward', focus: 2, note: 'Sacred ash halves incoming harm for two turns.' },
]

// The element chart from scripts/combat/battle_math.gd. Anything not listed is ×1.
export const elements = {
  agni: { label: 'Agni · fire', vs: { Maya: 1.5, Shila: 0.5 } },
  nada: { label: 'Nada · sound', vs: { Shila: 1.5, Maya: 0.75 } },
}

export const bestiary = [
  {
    id: 'wandering_spirit',
    name: 'Wandering Spirit',
    element: 'Maya',
    hp: 45,
    speed: 12,
    fate: 'Bound on defeat',
    moves: ['Mournful Wail', 'Spirit Orb'],
    idle: `${ART}/v11/enemy_wandering_spirit_idle.png`,
    action: `${ART}/v11/enemy_wandering_spirit_attack.png`,
  },
  {
    id: 'illusion_wraith',
    name: 'Illusion Wraith',
    element: 'Maya',
    hp: 52,
    speed: 14,
    fate: 'Bound on defeat',
    moves: ['Shadow Lash', 'Mirage'],
    idle: `${ART}/v11/enemy_illusion_wraith_idle.png`,
    action: `${ART}/v11/enemy_illusion_wraith_dash.png`,
  },
  {
    id: 'corrupted_guardian',
    name: 'Corrupted Guardian',
    element: 'Shila',
    hp: 75,
    speed: 6,
    fate: 'Crumbles',
    moves: ['Gilded Cleave', 'Iron Fist'],
    idle: `${ART}/v11/enemy_corrupted_guardian_idle.png`,
    action: `${ART}/v11/enemy_corrupted_guardian_swing.png`,
  },
  {
    id: 'stone_golem',
    name: 'Stone Golem',
    element: 'Shila',
    hp: 85,
    speed: 4,
    fate: 'Crumbles',
    moves: ['Rune Slam', 'Boulder Fist'],
    idle: `${ART}/v11/enemy_stone_golem_idle.png`,
    action: `${ART}/v11/enemy_stone_golem_slam.png`,
  },
]

// The Aghori's battle poses (v1.1 art).
export const poses = [
  { label: 'Idle', src: `${ART}/v11/player_idle.png` },
  { label: 'Lunge', src: `${ART}/v11/player_lunge.png` },
  { label: 'Strike', src: `${ART}/v11/player_attack_01.png` },
  { label: 'Cast', src: `${ART}/v11/player_cast.png` },
  { label: 'Hurt', src: `${ART}/v11/player_hurt.png` },
]

// Things you find on the cremation ground.
export const props = [
  { name: 'Banyan', src: `${ART}/v11/env_tree_banyan.png` },
  { name: 'Dhuni', src: `${ART}/v11/prop_dhuni_fire.png` },
  { name: 'Bell gateway', src: `${ART}/v11/env_bell_gateway.png` },
  { name: 'Puja altar', src: `${ART}/v11/prop_puja_altar.png` },
  { name: 'Ruined pillar', src: `${ART}/v11/env_pillar_ruined.png` },
  { name: 'Old chest', src: `${ART}/v11/prop_chest.png` },
  { name: 'Ancient relic', src: `${ART}/v11/prop_ancient_relic.png` },
  { name: 'Ashen Fragment', src: `${ART}/v11/prop_ashen_fragment.png` },
  { name: 'Knowledge Scroll', src: `${ART}/v11/prop_knowledge_scroll.png` },
  { name: 'Stone tablet', src: `${ART}/v11/prop_stone_tablet_b.png` },
  { name: 'Diya', src: `${ART}/v11/prop_diya_lamp.png` },
]

// Sprite strips for the animated characters: frames laid out horizontally.
export const sprites = {
  walkE: { src: `${ART}/v11/player_aghori_walk_e.png`, frames: 8, size: 112, fps: 10 },
  idleS: { src: `${ART}/v11/player_aghori_idle_s.png`, frames: 4, size: 112, fps: 4 },
  v01WalkSE: { src: `${ART}/v01/player_aghori_walk_se.png`, frames: 8, size: 96, fps: 10 },
  v01IdleSE: { src: `${ART}/v01/player_aghori_idle_se.png`, frames: 4, size: 96, fps: 4 },
  v01Dhuni: { src: `${ART}/v01/prop_dhuni_fire.png`, frames: 6, w: 64, h: 80, fps: 8 },
}

// Development progress, as PROJECT_STATUS.md records it (2026-12-05).
// state: done | partial | next
export const progress = [
  { area: 'Isometric world', state: 'done', note: '8-direction movement, collision, depth sorting, follow camera.' },
  { area: 'Mission 1 · First Embers', state: 'done', note: 'Playable start to finish: tablet, fragments, shrine lamp.' },
  { area: 'Turn-based battles', state: 'done', note: 'Four enemies, speed-ordered turns, elements, focus, spirit binding.' },
  { area: 'Saving · title · pause', state: 'done', note: 'Autosave after every step, backup copy, corrupt-save recovery.' },
  { area: 'Sound and music', state: 'done', note: '37 effects, 3 ambience loops, 5 music pieces. All synthesized.' },
  { area: 'Builds', state: 'partial', note: 'macOS build runs. Web, iOS and Android exports exist but are untested on real devices.' },
  { area: 'Items and party', state: 'next', note: 'The satchel is empty for now. Bound spirits are recorded but do not fight yet.' },
]

// Prototypes and experiments. Every entry is real work, most of it inside
// the Aghori project. `image` is optional.
export const prototypes = [
  {
    id: 'reference-pack',
    title: 'Visual reference pack v0.1',
    tag: 'Art pipeline',
    body: 'The first art set was drawn entirely in code: a Python generator lays out the isometric tiles, the banyan, the shrine and the dhuni, and renders the Aghori in eight directions. No hand-drawn pixels, so every asset can be regenerated at a new size.',
    detail: ['8 directions · idle and walk', '64 × 32 ground tiles', 'Props with pivots for depth sorting'],
    image: `${ART}/reference-pack-v01.png`,
  },
  {
    id: 'three-art-sets',
    title: 'One map, three art sets',
    tag: 'Godot experiment',
    body: 'The same isometric test map runs on three art sets, chosen at launch with a flag. Mission objects are placed in every set, so the whole test suite runs against each one.',
    detail: ['v0.1 · pack01 · v1.1', '23 tests per art set', 'Generated from an ASCII layout'],
  },
  {
    id: 'blended-ground',
    title: 'Blended ground shader',
    tag: 'Isometric environments',
    body: 'Repeated tiles showed a grid of diamonds. The ground is now one continuous surface drawn by a shader: seamless world-space textures, noise-wobbled borders between terrains, a damp riverbank and gently moving water. The tile map stays underneath for collision.',
    detail: ['Grass · earth · stone · water', 'Soft map-edge fade', '~119 FPS on a Mac'],
    image: `${ART}/v11/ground_stone.png`,
  },
  {
    id: 'sprite-slicing',
    title: 'Sprite slicing and keying',
    tag: 'Character animation',
    body: 'The v1.1 sheets arrived as flat images with baked backgrounds and no transparency. A slicing tool keys out the background, cuts every pose and frame, and writes a report. Where a frame could not be cleaned, the game falls back to one that could.',
    detail: ['8-frame walk cycle', 'Battle poses and enemy frames', 'Mirrored where the art allows'],
  },
  {
    id: 'battle-system',
    title: 'Turn-based battle rules',
    tag: 'Game mechanics',
    body: 'Battle logic is pure rules with no rendering: speed and priority order, focus cost and regeneration, accuracy, elements, the ash veil and flee odds. Seeded tests guard the balance: nothing one-shots, and a spirit needs four or more hits to fell you.',
    detail: ['Agni · Nada · Maya · Shila', 'Capture vs crumble', 'Seeded unit tests'],
  },
  {
    id: 'synth-audio',
    title: 'Synthesized soundtrack',
    tag: 'Audio',
    body: 'Every sound is generated by a script, with no samples: a tanpura drone and bansuri-like flute for exploring, a tabla-style 16-beat cycle with harmonium and shankh for battle, footsteps that change on stone and grass. Checked by measurement for clipping and loop seams.',
    detail: ['37 effects', '3 ambience loops', '5 music pieces'],
  },
  {
    id: 'fortess-files',
    title: 'Fortess Files',
    tag: 'Game · AI security',
    body: 'A browser game where each office floor is an AI incident: you break the system first, then defend it. It is the other side of my work, built as a game.',
    detail: ['17 incidents · 2 wings', 'Plays in the browser', 'Phaser + React'],
    href: '/security#fortess',
    linkLabel: 'See it in the security lab',
  },
]

// Thela Hustle: the released one. Source of truth is the game's repository
// (~/Work/Projects/GameDev/Hawker: docs/GDD.md, src/data/*.json). Art in
// public/builds/thela-hustle/ is exported straight from the game. The pixel
// art was generated with PixelLab, so never describe it as hand-drawn.

const TH = '/builds/thela-hustle'

export const thelaHustle = {
  name: 'Thela Hustle',
  kind: 'Hypercasual browser game',
  engine: 'Phaser 3 · TypeScript',
  status: { label: 'Out now · free on itch.io', tone: 'live' },
  play: 'https://aifortess.itch.io/thela-hustle',
  pitch:
    'Raju has a borrowed thela, a street full of customers and seven days to pay back Seth-ji, the moneylender. Weigh the sabzi, haggle with Aunty-ji, shoo the monkeys and grow a creaky cart into a proper business.',
  loop:
    'Tap a customer, pick from the cart, stop the tarazu needle in the green and hand it over. Days last three minutes. Stock goes stale, the mandi is a walk away, and happy customers in a row build a combo.',
  facts: [
    '7-day story in Rampur Haat',
    '6 kinds of produce · 3 customer types · monkey thieves',
    'Weighing and bargaining mini-games',
    'Cart and hawker upgrades between days',
    'Hinglish or English',
    'Phone or desktop, one thumb',
  ],
  craft: [
    'Pixel art generated with PixelLab, with walk cycles and a weighing animation',
    'Music and sound effects synthesized in the browser, no audio files',
    'Balance tuned with a bot that plays seeded test days at different skill levels',
  ],
  trailer: { src: `${TH}/trailer.mp4`, poster: `${TH}/trailer-poster.jpg`, seconds: 32 },
  cover: `${TH}/cover.png`,
  cast: [
    { name: 'Raju', note: 'The hawker', sprite: { src: `${TH}/raju-walk-s.png`, frames: 6, size: 56, fps: 10 } },
    { name: 'Raju at the tarazu', note: 'Weighing', sprite: { src: `${TH}/raju-weigh-s.png`, frames: 6, size: 76, fps: 8 } },
    { name: 'Aunty-ji', note: 'Bargains', sprite: { src: `${TH}/aunty-walk-s.png`, frames: 6, size: 56, fps: 10 } },
    { name: 'Babu-ji', note: 'In a hurry', sprite: { src: `${TH}/office-walk-s.png`, frames: 6, size: 56, fps: 10 } },
    { name: 'Bandar', note: 'Steals bananas', sprite: { src: `${TH}/monkey-run-e.png`, frames: 6, size: 36, fps: 14 } },
  ],
  story: [
    { src: `${TH}/story-intro-1.png`, caption: 'Papa’s old thela breaks.' },
    { src: `${TH}/story-intro-2.png`, caption: 'Guddi gets into college. The fees are due.' },
    { src: `${TH}/story-intro-3.png`, caption: 'Seth-ji lends a rusty cart. “Interest is daily, beta!”' },
  ],
}

// Saanp Seedhi: source of truth is the game's repository
// (~/Work/Projects/GameDev/SaanmpSeedhi: docs/GDD.md, src/data/boards.json). Art in
// public/builds/saanp-seedhi/ is exported from the game. Characters, snakes and
// ladders are vector art drawn in code; PixelLab made two backdrops and the logo.

const SS = '/builds/saanp-seedhi'

export const saanpSeedhi = {
  kind: 'Multiplayer board game',
  engine: 'Phaser 3 · TypeScript',
  status: { label: 'Out now · free in the browser', tone: 'live' },
  play: 'https://saanpseedhi.aifortess.com/',
  about: 'https://rohit-kaundal.github.io/saanp-seedhi/',
  pitch:
    'Snakes and ladders where you get a say: roll two dice, see where each one lands, and keep one. Climb the virtues, dodge the vices, and race friends or the computer to Moksha.',
  loop:
    'It goes back to Moksha Patam, the old Indian board where good deeds lift you and bad ones pull you down. Clay pots hold powers: a flute that sends every snake to sleep, and a swap that trades places with the player ahead.',
  cover: { src: `${SS}/ghats.webp`, caption: 'River Ghats · 64 squares' },
  facts: [
    'Three boards of 49, 64 and 100 squares, plus a tutorial',
    'Private rooms for 2 to 4 players, by code or link',
    'Quick match with whoever is around',
    'Computer rivals at three levels, with the same honest dice',
    'Android and iOS apps coming soon',
  ],
  craft: [
    'Characters, snakes and ladders are vector art drawn in code; PixelLab made two backdrops and the logo',
    'Online rooms run on Cloudflare Workers and Durable Objects, and the server rolls the dice',
    'Match length, fairness and powers tuned with thousands of simulated matches',
  ],
  cast: [
    { name: 'Tara', note: 'Makes kites', src: `${SS}/tara-joy.svg` },
    { name: 'Bhola', note: 'A potter', src: `${SS}/bhola-joy.svg` },
    { name: 'Dadi', note: 'Knows every rule', src: `${SS}/dadi-joy.svg` },
    { name: 'Gopi', note: 'Plays the flute', src: `${SS}/gopi-joy.svg` },
  ],
  boards: [
    { src: `${SS}/garden.webp`, caption: 'Ashram Garden. One easy rival.' },
    { src: `${SS}/moksha.webp`, caption: 'Moksha Patam. The flute is playing, so the snakes are asleep.' },
  ],
}
