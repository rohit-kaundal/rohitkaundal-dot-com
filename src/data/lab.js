// The Builder's Log: what got built, decided, learned or broken.
//
// To add an entry, prepend an object to `entries`:
//   {
//     date: 'YYYY-MM-DD' (or 'YYYY-MM' when only the month is known),
//     category: one of the keys in `categories` below,
//     kind: one of the keys in `kinds` below,
//     title: 'Short, specific headline',
//     body: 'Two or three sentences. What was tried, what happened.',
//     href: optional link (repo, write-up, demo); internal paths like '/games' work,
//     linkLabel: optional link text,
//   }
//
// Rule: log only what actually happened. Failures and lessons belong here too.

export const categories = {
  security: { label: 'Cybersecurity', note: 'Security tools, products and the decisions behind them.' },
  games: { label: 'Game Development', note: 'Worlds, mechanics, art pipelines and what broke along the way.' },
  ai: { label: 'AI & Experiments', note: 'Agents, prototypes and ideas tried to see what happens.' },
  independent: { label: 'Building Independently', note: 'Notes on building products on my own terms.' },
}

// What kind of entry it is, coloured like a build console.
export const kinds = {
  shipped: 'Shipped',
  decision: 'Decision',
  release: 'Open source',
  lesson: 'Lesson',
  failed: "Didn't work",
  milestone: 'Milestone',
}

export const entries = [
  {
    date: '2026-12-18',
    category: 'games',
    kind: 'shipped',
    title: 'Thela Hustle 3.5: redrawn, and twice as long',
    body: 'A week after launch, the browser game has a second city, Old Delhi, with raids, wedding processions and a rival, plus an Endless mode. Every character, house and comic has been redrawn in one cartoon style. Mumbai is built too, and comes with the phone apps.',
    href: '/games#thela-hustle',
    linkLabel: 'See the numbers and the new trailer',
  },
  {
    date: '2026-12-18',
    category: 'games',
    kind: 'shipped',
    title: 'Saanp Seedhi is live',
    body: 'Snakes and ladders where you roll two dice and keep one. Three boards, computer rivals, and online rooms for two to four players. Free to play in the browser; the Android and iOS apps come next.',
    href: 'https://aifortess.link/saanpseedhi',
    linkLabel: 'Play it',
  },
  {
    date: '2026-12-11',
    category: 'games',
    kind: 'shipped',
    title: 'Thela Hustle is out on itch.io',
    body: 'A hypercasual browser game about Raju, a street hawker with seven days to pay back the moneylender. Weighing and bargaining mini-games, monkey thieves, upgrades, a story in Hinglish or English. Free to play on phone or desktop.',
    href: 'https://aifortess.itch.io/thela-hustle',
    linkLabel: 'Play it on itch.io',
  },
  {
    date: '2026-12-11',
    category: 'games',
    kind: 'lesson',
    title: 'Pixel art only scales by whole numbers',
    body: 'Thela Hustle’s characters looked too small at 1×, so I tried 1.5× and 1.75×. Nearest-neighbour scaling at those sizes doubled some pixel rows and not others, and every walk cycle wobbled. The fix was to regenerate all five characters smaller and draw them at exactly 2×.',
  },
  {
    date: '2026-12-05',
    category: 'games',
    kind: 'shipped',
    title: 'Aghori: Chapter One is playable from start to finish',
    body: 'Mission 1, “First Embers”, works end to end: read the stone tablet, gather three Ashen Fragments, light the shrine lamp. Four enemies fight on a side-on battle screen; defeated spirits are bound, constructs crumble. Progress saves after every step.',
    href: '/games',
    linkLabel: 'See the game',
  },
  {
    date: '2026-12-05',
    category: 'games',
    kind: 'lesson',
    title: 'The release build shipped a blank stone tablet',
    body: 'The lore read fine in the editor and was empty in the exported game. Godot 4.7.2’s export was silently dropping strings that contained escaped quotes. The content now uses typographic quotes, and a test fails the build if it ever happens again.',
  },
  {
    date: '2026-12-05',
    category: 'games',
    kind: 'lesson',
    title: 'A whole soundtrack, generated and not yet heard',
    body: 'Every sound in Aghori comes from one Python script: 37 effects, 3 ambience loops and 5 music pieces, from a tanpura drone to a tabla-style battle cycle. I verified them by measurement (clipping, DC offset, loop seams), not by ear. The mix still needs a human listen.',
  },
  {
    date: '2026-11-28',
    category: 'security',
    kind: 'shipped',
    title: 'Fortess Files: AI security incidents you can play',
    body: 'Launched a 2D game where each office floor is an AI incident: prompt injection, a poisoned inbox, a backdoored dataset, a taped STOP sign and an AI agent with too many permissions. You attack each system first, then defend it. The poisoning and STOP-sign floors train real models in your browser.',
    href: 'https://fortessfiles.app',
    linkLabel: 'Play it',
  },
  {
    date: '2026-11-27',
    category: 'ai',
    kind: 'shipped',
    title: 'Hacker Cam: from a script to cross-platform installers in one day',
    body: 'Started the morning as a single Python script piping frames to a virtual camera. By evening it was a menu-bar app with installers for macOS, Windows and Linux built by GitHub Actions, opt-in telemetry, and v1.0.4 on GitHub Releases.',
    href: 'https://github.com/rohit-kaundal/HackerCamFilter',
    linkLabel: 'Source',
  },
  {
    date: '2026-07-23',
    category: 'security',
    kind: 'decision',
    title: 'Vertias v1 design locked: MCP proxy, Cedar, fail closed',
    body: 'Settled the decisions the rest of the product hangs on: intercept at the MCP layer so no agent code changes, use Cedar as the policy engine, escalate to a human when no policy matches, and write every decision to a hash-chained audit log.',
    href: 'https://vertias.ai',
    linkLabel: 'vertias.ai',
  },
  {
    date: '2026-06-22',
    category: 'ai',
    kind: 'shipped',
    title: 'Handler v0.1: a local-first day planner, installable as an app',
    body: 'Built the briefing, execution and debrief loop as a PWA with no backend, no account and no network calls. Everything stays in the browser on your own device.',
  },
  {
    date: '2025-12-18',
    category: 'security',
    kind: 'shipped',
    title: 'Assessor v2.16: gap analysis rebuilt',
    body: 'Reworked gap analysis to merge organisation-level and AI system-level gaps into a single list ordered by priority, with an owner, target date and progress for each remediation.',
    href: 'https://aifortess.com/assessor.html',
    linkLabel: 'Product page',
  },
  {
    date: '2025-12',
    category: 'independent',
    kind: 'milestone',
    title: 'Started AIFortess in Dubai',
    body: 'Set up my own company to build AI security and governance products: Assessor for ISO 42001 audits, AI agents for security work with a person approving anything consequential, and Vertias for deciding what autonomous agents are allowed to do.',
    href: 'https://aifortess.com',
    linkLabel: 'aifortess.com',
  },
  {
    date: '2025-07-19',
    category: 'ai',
    kind: 'release',
    title: 'digitalocean-mcp-server',
    body: 'An MCP server in Go that gives AI agents 48 tools across seven DigitalOcean services, from droplets and firewalls to Kubernetes. Writing it showed exactly how much infrastructure an agent can be handed through one interface.',
    href: 'https://github.com/rohit-kaundal/digitalocean-mcp-server',
    linkLabel: 'Source',
  },
  {
    date: '2025-07-15',
    category: 'security',
    kind: 'release',
    title: 'k8s-scanner',
    body: 'A Kubernetes misconfiguration scanner in Go, checking clusters against the CIS Kubernetes Benchmark and NIST SP 800-190. Rules live in JSON, so new checks need no code change.',
    href: 'https://github.com/rohit-kaundal/k8s-scanner',
    linkLabel: 'Source',
  },
]
