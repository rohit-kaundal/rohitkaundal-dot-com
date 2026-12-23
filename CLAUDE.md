# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev`
- **Build for production**: `npm run build`
- **Lint code**: `npm run lint`
- **Preview production build**: `npm run preview`

## Architecture Overview

Personal site of Rohit Kaundal, positioned as an **Independent Technology Builder** across two equal worlds: **cybersecurity & AI security** (World 01, founder of AIFortess, maker of Fortess Files) and **indie game development** (World 02, Aghori: The Path Beyond). AI, automation and experimentation connect them. React SPA, three pages.

### Tech Stack
- React 19 + Vite, Tailwind CSS 3, Framer Motion (entrance/reveal only), Lucide icons, Babylon.js (`@babylonjs/core`, home page only, always by deep per-file imports: the barrel import is several times larger)
- Fonts: Space Grotesk (text), JetBrains Mono (`.label` / `.rune` metadata register), Instrument Serif (`.voice`, one italic word per headline in the lab world; full serif headlines in the games world)

### Routing
- `src/router.jsx`: a tiny history router (`RouterProvider`, `usePath`, `<Link to>`). `to` accepts `/games`, `/#contact` or `#log`; hashes scroll once the (lazy) page has mounted.
- `src/App.jsx` maps `/` → `pages/Home`, `/security` → `pages/Security`, `/games` → `pages/Games` (the latter two are lazy chunks).
- `vercel.json` rewrites extensionless paths to `index.html`, so deep links work on Vercel.

### Structure
- `src/data/` holds every fact the site states. Edit content here, not in components.
  - `projects.js`: the security-side builds (Assessor, Vertias, Fortess Files, Handler, Hacker Cam). `repo.public: false` renders "Source · private". Fortess Files also carries `topics` and `frameworks`.
  - `games.js`: `saanpSeedhi` (released on the web and the App Store; source of truth is the game repo `~/Work/Projects/GameDev/SaanmpSeedhi`, docs/GDD.md; play link https://aifortess.link/saanpseedhi), `thelaHustle` (released; source of truth is the game repo `~/Work/Projects/GameDev/Thela-Hustle`, docs/GDD.md and src/data/*.json, which `numbers` copies; play link https://aifortess.link/thelahustle; the owner wants it described as out on Google Play, the App Store and in the browser, with Mumbai in the phone apps only; no itch.io links or mentions on the site; its pixel art was generated with PixelLab, never call it hand-drawn) and Aghori facts, lore, moves, element chart, bestiary, sprites, progress and prototypes. Source of truth is the game repo (`~/Work/Projects/MISC/aghori-the-path-beyond`: README, PROJECT_STATUS.md, data/*.tres). Never mark something done that PROJECT_STATUS.md doesn't.
  - `lab.js`: the Builder's Log. `category` (security · games · ai · independent) + `kind` (shipped, lesson, decision, release, failed, milestone). Instructions at the top of the file.
  - `evolution.js`: career phases + credentials, sourced from the 2026 professional profile.
  - `site.js`: email, socials, PGP.
- `src/pages/`
  - `Home.jsx`: `journey/Journey` (the 3D journey through both worlds), `home/BuildersLog`, `home/About`, `Contact`.
  - `Security.jsx`: `SecurityHero` (the Phaser lattice editor in `hero/`, Phaser only here), AIFortess, products (Fortess Files feature + `Lab.jsx` `Chapter`s), security engineering, experiments (OSS, Handler, `HackerCamChapter`), `Evolution`, `Thread`.
  - `Games.jsx`: hero, Saanp Seedhi (01), Thela Hustle (02: trailer, screens, `games/ThelaNumbers` infographics, cast sprites, story panels, play link), Aghori + teaser, world, characters (`games/SpriteStrip`, `games/Bestiary`), combat + element chart, progress, expandable prototypes.
- `src/components/journey/`: the home page's 3D journey. `Journey.jsx` is ordinary page text in `data-stop` sections; `world.js` is the Babylon.js scene behind it, a lazy chunk loaded after the text. Scroll position drives the camera along `STOPS`, which must match the `data-stop` sections in number and order; each stop has a `tall` pose for portrait screens. The canvas fills the screen, so it must never capture touches (`doNotHandleTouchAction`): test phones with real swipes, not `scrollTo`. The Saanp Seedhi board and dice (`public/builds/saanp-seedhi/board*.webp`, `dice-*.webp`) and Raju's Mumbai shop (`public/builds/thela-hustle/mumbai-*.png`) are the games' own art, exported from their repos; `square(n)` must keep matching the board picture. Interactive cards: `PolicyGate` (Vertias), `FloorBreach` (Fortess Files), `DiceBoard` (Saanp Seedhi's tutorial board and rules), `EmberWalk` (Aghori's first mission). The cards own the logic and the words; the scene only follows, so everything but the walk works without WebGL (`public/journey/poster*.webp` stands in). Pauses off-screen; still frames under reduced motion; draws fewer pixels on slow devices.
- `home/HomeHero`, `home/Worlds`, `home/NowBuilding`, `home/WorldsCanvas`, `home/worldsScene.js`: the previous home page, no longer used.
- Lab-world components: `Blueprint.jsx` (unbuilt → built reveal), `LevelLoad.jsx`, `Inspector.jsx` (values only from `projects.js`), instruments in `components/instruments/`, `Navigation.jsx` (editor toolbar; ember accents on /games), `BuildCursor.jsx` (not shown on /games).
- `src/ambience.js` + `components/AmbienceToggle.jsx`: the background music switch in the toolbar. On by default: it is fetched and starts at the visitor's first click or key press (browsers block sound before that), and turning it off is remembered; silent during trailers and in hidden tabs. The track (`public/audio/`, made with Suno, facts in `site.js` `AMBIENCE`) is a baked loop: a new file needs new `loopStart` / `loopEnd`.
- `public/builds/hackercam/`: real frames from the HackerCamFilter repo. `public/builds/thela-hustle/`: trailer, screens, sprite strips, produce and story panels exported from the Thela Hustle repo. `public/builds/aghori/`: real game art (`v01/` code-generated set, `v11/` current painted set) and the teaser video.
- Motion rules: every reveal fires once, no scroll-jacking, no sound except the background music (which must always have its switch), video never autoplays; under reduced motion everything renders already built.

### Colour tokens (tailwind.config.js)
Lab world: `rahu.*` backgrounds, `varuna` aquamarine (primary / "allowed"), `saturn` secondary text, `veil` primary text, `signal` amber ("escalated", in-progress), `alarm` red ("blocked", status labels only), `dharma` gold (carried-forward ideas).
Games world: `ash.*` warm-black backgrounds, `ember` firelight accent, `bone` text, `river` sparing cool accent. Surfaces use `.hearth` (not `.panel`), labels `.rune` (not `.label`), and no Blueprint wireframes.

### Content rules
- Both worlds get equal weight. Builder first; never read like a consulting/services page. No pricing, no Calendly, no sales offers.
- Never invent features, users, metrics, testimonials, release dates or experiments. Every claim must trace to a repo, the profile PDF, a live site, or the owner's own brief.
- Fortess Files is played at https://fortessfiles.app (info page: https://aifortess.com/fortess-files).
- Vertias AI is pre-launch: in build (UI prototype + v1 design done, launch by Feb 2027).
- Aghori: in development, no release date. Keep the disclaimer that it is fiction, not a claim about authentic Aghori practice. Don't describe the v1.1 art as hand-drawn.
- The Builder's Log logs only things that happened; empty categories show a reserved empty state.
- Contact is email-first: rohit@aifortess.com.
- Do not showcase the website's own tech stack on the site.

### Lint note
ESLint's core `no-unused-vars` cannot see lower-case JSX member usage (`<motion.div>`), so components alias to capitalised names (`const MotionDiv = motion.div`).
