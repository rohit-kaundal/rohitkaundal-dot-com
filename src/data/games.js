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

// Thela Hustle: source of truth is the game's repository
// (~/Work/Projects/GameDev/Thela-Hustle: docs/GDD.md, src/data/*.json). Art in
// public/builds/thela-hustle/ is exported straight from the game. The pixel
// art was generated with PixelLab, so never describe it as hand-drawn.
// Mumbai is in the Android and iOS apps, not in the browser version. The owner
// asked for the apps to be described as out (store release: late December 2026).

const TH = '/builds/thela-hustle'

// Sprite strips: [file, frame width, frame height, frames, frames a second].
const strip = (who, w, h, frames, fps) => ({ src: `${TH}/go-${who}.png`, w, h, frames, fps })

export const thelaHustle = {
  name: 'Thela Hustle',
  kind: 'Hypercasual browser game',
  engine: 'Phaser 3 · TypeScript',
  version: '3.5.0',
  status: { label: 'Out now · on Google Play, the App Store and in the browser', tone: 'live' },
  play: 'https://aifortess.link/thelahustle',
  pitch:
    'Raju has a borrowed thela, a street full of customers and a loan to pay back to Seth-ji, the moneylender. Weigh the sabzi, haggle with Aunty-ji, hide from the inspector, and take a creaky cart from Rampur to Old Delhi, then a shop in Mumbai.',
  loop:
    'Tap a customer, pick from the cart, stop the tarazu needle in the green and hand it over. Days last three minutes. Stock goes stale, the mandi is a walk away, and happy customers in a row build a combo. Next stop is Mumbai, where Raju gets a shop of his own: 14 more days, in the phone apps.',
  facts: [
    'A 14-day story in the browser: Rampur, then Old Delhi',
    'Endless mode, with a card to pick and a goal to chase each day',
    'Raids, wedding processions, a rival, a monkey and a cow',
    'Cart upgrades, a digital scale, UPI, and Chotu to run deliveries',
    'English or Hinglish',
    'Phone or desktop, one thumb',
    'On Google Play and the App Store, with 14 more days in Mumbai',
  ],
  craft: [
    'Pixel art generated with PixelLab; the whole cast, every house and every comic redrawn for v3.2',
    'Music made with Suno; the 30 sound effects are synthesized by the project’s own code',
    'Balance tuned with a bot that plays seeded test days, inside a suite of 346 tests',
  ],
  trailer: { src: `${TH}/trailer.mp4`, poster: `${TH}/trailer-poster.jpg`, length: '1:00' },
  screens: [
    { src: `${TH}/play-rampur.webp`, caption: 'Rampur, day 5. Restocking at the market while the clock runs.' },
    { src: `${TH}/play-mumbai.webp`, caption: 'Mumbai, day 7. A queue at the counter, and buckets from the balconies. In the Android and iOS apps.' },
  ],
  cast: [
    { name: 'Raju', note: 'The hawker', sprite: strip('raju', 71, 126, 8, 9) },
    { name: 'Chotu', note: 'Runs deliveries', sprite: strip('chotu', 53, 107, 8, 9) },
    { name: 'Bandar', note: 'Steals bananas', sprite: strip('monkey', 37, 66, 8, 10) },
    { name: 'Gauri', note: 'Eats the spinach', sprite: strip('cow', 152, 127, 6, 5) },
    { name: 'Inspector', note: 'Cover the cart!', sprite: strip('inspector', 85, 118, 8, 9) },
    { name: 'Pappu', note: 'The rival', sprite: strip('pappu', 101, 119, 7, 8) },
    { name: 'The crow', note: 'Mumbai’s thief', sprite: strip('crow', 68, 70, 6, 10) },
  ],
  // From the game's src/data: days.json, customers.json, produce.json (v3.5.0).
  numbers: {
    cities: [
      {
        id: 'rampur',
        name: 'Rampur',
        note: 'The borrowed cart',
        days: [
          { target: 500, weather: 'Sunny', event: 'Learning the cart' },
          { target: 600, weather: 'Rain', event: 'Aunty-ji starts to haggle' },
          { target: 700, weather: 'Sunny', event: 'Cricket in the lane' },
          { target: 800, weather: 'Sunny', event: 'The monkey arrives' },
          { target: 900, weather: 'Sunny', event: 'Office-goers, and a hungry cow' },
          { target: 1000, weather: 'Heatwave', event: 'Produce spoils fast' },
          { target: 1200, weather: 'Festive', event: 'The Haat Mela' },
        ],
      },
      {
        id: 'delhi',
        name: 'Old Delhi',
        note: 'Bigger crowds, and a rival',
        days: [
          { target: 1600, weather: 'Sunny', event: 'Halwai-ji’s first big order' },
          { target: 1700, weather: 'Sunny', event: 'The first raid' },
          { target: 1700, weather: 'Rain', event: 'A raid in the rain' },
          { target: 1900, weather: 'Sunny', event: 'A wedding procession' },
          { target: 1900, weather: 'Sunny', event: 'Pappu turns up, and so does the inspector' },
          { target: 1900, weather: 'Heatwave', event: 'A procession, and Pappu' },
          { target: 2100, weather: 'Festive', event: 'Diwali bazaar: everything at once' },
        ],
      },
      {
        id: 'mumbai',
        name: 'Mumbai',
        note: 'His own shop · in the phone apps',
        days: [
          { target: 2200, weather: 'Sunny', event: 'Opening day' },
          { target: 2400, weather: 'Sunny', event: 'The local train brings a rush' },
          { target: 2600, weather: 'Sunny', event: 'The Dabbawala, and crows' },
          { target: 2700, weather: 'Sunny', event: 'Pappu hangs a CLOSED sign' },
          { target: 2900, weather: 'Rain', event: 'Pull the awning before it pours' },
          { target: 3200, weather: 'Rain', event: 'Corn is in' },
          { target: 3300, weather: 'Sunny', event: 'The Sunday crowd' },
          { target: 3400, weather: 'Heatwave', event: 'Produce spoils fast' },
          { target: 3500, weather: 'Sunny', event: 'Two trains' },
          { target: 3800, weather: 'Rain', event: 'It pours twice' },
          { target: 3900, weather: 'Sunny', event: 'No trains, so orders come by bucket' },
          { target: 4000, weather: 'Sunny', event: 'Pappu is up to no good, twice' },
          { target: 4200, weather: 'Rain', event: 'Festival eve' },
          { target: 4200, weather: 'Festive', event: 'The festival: everything at once' },
        ],
      },
    ],
    customers: [
      { name: 'Office-goer', note: 'One item, right now', seconds: 14, sprite: strip('office', 61, 112, 8, 7) },
      { name: 'Commuter', note: 'Off the train · Mumbai', seconds: 16, sprite: strip('commuter', 60, 120, 8, 9) },
      { name: 'Dabbawala', note: 'Tips double · Mumbai', seconds: 22, sprite: strip('dabba', 64, 123, 8, 9) },
      { name: 'Neighbour', note: 'No fuss, no haggling', seconds: 25, sprite: strip('normal', 67, 125, 8, 9) },
      { name: 'Aunty-ji', note: 'Loves to haggle', seconds: 40, sprite: strip('aunty', 85, 117, 6, 5) },
      { name: 'Halwai-ji', note: 'Big orders · Old Delhi', seconds: 45, sprite: strip('halwai', 74, 119, 8, 7) },
      { name: 'Shanta Tai', note: 'The landlady · Mumbai', seconds: 45, sprite: strip('shanta', 67, 117, 8, 7) },
    ],
    // decay: points of freshness (out of 100) lost a minute on the first cart.
    produce: [
      { name: 'Apples', unit: 'a kilo', buy: 80, sell: 140, decay: 10, src: `${TH}/produce-seb.png` },
      { name: 'Bananas', unit: 'a dozen', buy: 30, sell: 60, decay: 28, src: `${TH}/produce-kela.png` },
      { name: 'Onions', unit: 'a kilo', buy: 25, sell: 45, decay: 6, src: `${TH}/produce-pyaaz.png` },
      { name: 'Tomatoes', unit: 'a kilo', buy: 20, sell: 40, decay: 22, src: `${TH}/produce-tamatar.png` },
      { name: 'Coconuts', unit: 'each', buy: 20, sell: 40, decay: 3, src: `${TH}/produce-nariyal.png` },
      { name: 'Potatoes', unit: 'a kilo', buy: 15, sell: 30, decay: 4, src: `${TH}/produce-aloo.png` },
      { name: 'Spinach', unit: 'a bunch', buy: 10, sell: 25, decay: 40, src: `${TH}/produce-palak.png` },
    ],
  },
  story: [
    { src: `${TH}/story-intro-1.webp`, caption: 'Papa’s old thela breaks.' },
    { src: `${TH}/story-intro-2.webp`, caption: 'Guddi gets into college. The fees are due.' },
    { src: `${TH}/story-intro-3.webp`, caption: 'Seth-ji lends a rusty cart. “Interest is daily, beta!”' },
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
  status: { label: 'Out now · on the App Store and in the browser', tone: 'live' },
  play: 'https://aifortess.link/saanpseedhi', // sends each visitor to their app store
  pitch:
    'Snakes and ladders where you get a say: roll two dice, see where each one lands, and keep one. Climb the virtues, dodge the vices, and race friends or the computer to Moksha.',
  loop:
    'It goes back to Moksha Patam, the old Indian board where good deeds lift you and bad ones pull you down. Clay pots hold powers: a flute that sends every snake to sleep, and a swap that trades places with the player ahead.',
  // The game's 5 × 5 tutorial board, from src/data/boards.json. The home page plays it.
  tutorial: { side: 5, ladders: [[6, 13]], snakes: [[17, 8], [22, 11]] },
  cover: { src: `${SS}/ghats.webp`, caption: 'River Ghats · 64 squares' },
  facts: [
    'Three boards of 49, 64 and 100 squares, plus a tutorial',
    'Private rooms for 2 to 4 players, by code or link',
    'Quick match with whoever is around',
    'Computer rivals at three levels, with the same honest dice',
    'On the App Store for iPhone and iPad',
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
