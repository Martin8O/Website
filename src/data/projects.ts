/**
 * The Work items — the single typed source of truth for Martin's real
 * projects (C1). The story surfaces the CLIMAX five (the Claude-Code month)
 * as the floating windows in the `dev` scene: this file drives both their
 * canvas chrome (`src/canvas/scenes/dev.ts` → `DEV_PROJECTS`) and the
 * clickable outbound anchors laid over them (`src/story/DevWindowLinks.tsx`).
 * Adding / reordering a window is one edit here — a project with a `window`
 * block automatically gets a painted panel AND a real link.
 *
 * The pre-Claude era is recorded too (the "before" context — his first web
 * builds, the Bitcoin explainer, the Lovable trio); those aren't rendered as
 * windows yet, they set up the "five real apps in ~a month" velocity and are
 * the catalog a later Work list / nav can draw from.
 *
 * Real links + real shots only (Martin's rule): every URL here was verified
 * live (C1). All the publishable repos are now public (Phase P) — ClearFeed,
 * BrainQuest, Registrace, Website, strc-check and RL Lab. RL Lab links to its
 * public GitHub repo (it runs locally — there is no hosted demo).
 */

import type { Lang } from '../i18n/langStore'
import { PROJECT_COPY_CS } from './projects.cs'

// The dev-scene neon accents (mirror the scene palette in
// `canvas/scenes/dev.ts`; kept here so the per-project tint lives in one place
// and both the canvas and the DOM anchors read it).
const CYAN = '#25e3ff'
const VIOLET = '#a24dff'
const MAGENTA = '#e0459b'
const CORAL = '#ff6f8f'
const MINT = '#3dffb4'

/** UI motif that previews what a Claude-month app IS — drawn behind its real
 *  hero shot in the dev scene as the pre-decode fallback ('graph' = the
 *  living BrainQuest network, 'anim' = the RL Lab agent filmstrips). */
export type WinKind = 'blocklist' | 'fund' | 'form' | 'chart' | 'graph' | 'anim'

export type ProjectEra = 'pre-claude' | 'claude'

export type Project = {
  /** Stable unique id (keys, tests). */
  id: string
  /** Display name — the dev-scene window title + the link's aria-label. */
  name: string
  /** One-line "what it solves". */
  tagline: string
  /** Tech, most-defining first. */
  stack: string[]
  era: ProjectEra
  /** The app's real home: `href` is the outbound URL, `display` the
   *  protocol-less label shown on the window's link strip. */
  link: { href: string; display: string }
  /** Public source repo, when it lives somewhere OTHER than `link` (a hosted
   *  app whose code is also on GitHub). Rendered as a compact "GitHub ↗"
   *  next to the live link. Omitted when `link` already points at the repo
   *  (ClearFeed / RL Lab / BrainQuest) or when there is no public repo (the
   *  first websites + the article). Language-agnostic → EN-only. */
  repo?: string
  /** Whether `link.href` is publicly reachable right now. Private repos read
   *  false — the link still renders (Martin's "link every repo" policy), this
   *  just flags the ones that 404 to the public until he publishes them. */
  live: boolean
  /** Short status note for private / not-yet-shipped work. */
  status?: string
  /** Collaboration disclaimer chip in the window title bar (honest solo-dev
   *  framing: Těnovice was built WITH a friends' org). */
  badge?: string
  /** Real build stats from the GitHub snapshot (`local/ode mne/solodev/
   *  github-stats.json` → buildTimes: activeDays = distinct commit days).
   *  Rendered at the bottom of the Work card; absent for the pre-GitHub
   *  work (first websites, the article). */
  build?: { days: number; commits: number }
  /** Work-panel display order within the era (ascending; array order is the
   *  fallback). The PROJECTS array itself must NOT be reordered — for the
   *  Claude era it is the dev-scene window slot contract. */
  workOrder?: number
  /** Present only for the five Claude-month apps that float as windows in the
   *  `dev` scene — the canvas rendering hints. `DEV_PROJECTS` (filtered +
   *  ordered from this array) is the window slot order. */
  window?: {
    tint: string
    kind: WinKind
    /** DEV_SHOTS key (baked repo hero); omitted = motif-only (BrainQuest). */
    shot?: string
    /** Cover-crop bias (0 = keep the left / top edge; default centre). */
    cropX?: number
    cropY?: number
    /** Panel height ÷ width; default 0.66, RL Lab runs wide at 0.58. */
    aspect?: number
  }
}

export const PROJECTS: Project[] = [
  // --- Era A — pre-Claude: the first web builds -------------------------------
  {
    id: 'moje-cesta',
    name: 'My Healing Journey',
    tagline:
      'The site documenting how I healed myself from ulcerative colitis — my first real web build. Created in 2015.',
    stack: ['Web'],
    era: 'pre-claude',
    link: { href: 'https://mojecestakezdravi.cz/', display: 'mojecestakezdravi.cz' },
    live: true,
    workOrder: 1,
  },
  // Its successor, RR Fyzio centrum, took over the domain in Oct 2026 and
  // rrcentrumpolabi.cz now 301s to rrfyzio.cz — so the live link would show
  // the new site under the 2022 card. It points at the Wayback Machine's last
  // capture of the original instead (11 Apr 2026, verified 200).
  {
    id: 'rrcentrum',
    name: 'RR Centrum Polabí',
    tagline:
      'A website for a regeneration & rehabilitation centre run by two physiotherapists. Created in 2022, replaced in 2026 by RR Fyzio centrum — the link opens the archived original.',
    stack: ['Web'],
    era: 'pre-claude',
    link: {
      href: 'https://web.archive.org/web/20260411212207/https://rrcentrumpolabi.cz/',
      display: 'web.archive.org',
    },
    live: true,
    workOrder: 2,
  },
  {
    id: 'bitcoin-article',
    name: 'Discover Bitcoin',
    tagline: 'A detailed introduction to Bitcoin — the (r)evolution in the world of money.',
    stack: ['Writing'],
    era: 'pre-claude',
    link: {
      href: 'https://medium.com/@shadovv_50954/discover-bitcoin-the-r-evolution-in-the-world-of-money-9de1272b9b13',
      display: 'medium.com',
    },
    live: true,
    // Swapped with Wealth-Deck (Martin) — the article sits 5th, deck 3rd.
    workOrder: 5,
  },
  {
    id: 'due-deck',
    name: 'Due-Deck',
    tagline:
      "A warranties, insurance-renewal, contract & appointment tracker that runs fully in your browser; your data never leaves your device.",
    stack: ['Lovable', 'Web', 'localStorage'],
    era: 'pre-claude',
    link: { href: 'https://duedeck.lovable.app', display: 'duedeck.lovable.app' },
    repo: 'https://github.com/Martin8O/Due-Deck',
    live: true,
    build: { days: 6, commits: 48 },
    workOrder: 4,
  },
  {
    id: 'wealth-deck',
    name: 'Wealth-Deck',
    tagline:
      'A suite of personal-finance calculators (mortgage, savings, pension, investment growth and yield) with instant charts to model any money decision. Runs fully in your browser; your data never leaves your device.',
    stack: ['Lovable', 'Web'],
    era: 'pre-claude',
    link: { href: 'https://wealthdeck.lovable.app', display: 'wealthdeck.lovable.app' },
    repo: 'https://github.com/Martin8O/Wealth-Deck',
    live: true,
    build: { days: 6, commits: 110 },
    workOrder: 3,
  },
  {
    id: 'rand-pulse',
    name: 'Rand-Pulse',
    tagline: 'A sleek random generator for quick decisions and inspiration.',
    stack: ['Lovable', 'Web'],
    era: 'pre-claude',
    link: { href: 'https://randpulse.lovable.app', display: 'randpulse.lovable.app' },
    repo: 'https://github.com/Martin8O/Rand-Pulse',
    live: true,
    build: { days: 4, commits: 17 },
    workOrder: 6,
  },
  {
    id: 'strc-check',
    name: 'STRC Risk Monitor',
    tagline:
      "An experimental risk dashboard for Strategy's STRC “Stretch” variable-rate preferred: tracks price vs. par, dividend yield and amplification.",
    stack: ['Lovable', 'Web', 'Finnhub'],
    era: 'pre-claude',
    link: { href: 'https://strc-check.lovable.app', display: 'strc-check.lovable.app' },
    repo: 'https://github.com/Martin8O/strc-check',
    live: true,
    build: { days: 1, commits: 31 },
    workOrder: 7,
  },

  // --- Era B — the Claude-Code month: "five real apps in ~a month" -----------
  // Array order 1..5 = the dev-scene window slot order (do not shuffle).
  {
    id: 'clearfeed',
    name: 'ClearFeed',
    tagline:
      "A Chrome extension (MV3) that quietly mutes the topics you'd rather not see: politics, gossip, spoilers, sports, crypto, across news sites and feeds. 16 languages, 100% local, zero tracking.",
    stack: ['JavaScript', 'Chrome MV3'],
    era: 'claude',
    link: { href: 'https://github.com/Martin8O/ClearFeed', display: 'github.com/Martin8O/ClearFeed' },
    live: true,
    status: 'Not yet in the store',
    build: { days: 3, commits: 19 },
    workOrder: 20,
    window: { tint: CYAN, kind: 'blocklist', shot: 'clearfeed', cropX: 0.08 },
  },
  {
    id: 'tenovice',
    name: 'Těnovice',
    tagline:
      'A bilingual fundraising app for the Těnovice Buddhist retreat centre — a live pledge calculator that shows your impact on the goal, anonymous public pledges and account-based editing, all on a serverless AWS stack.',
    // Cognito verified in the public repo (cdk/src/constructs/cognito.py —
    // user pool + JWT authorizer on the API).
    stack: ['AWS CDK', 'Cognito', 'DynamoDB', 'Serverless'],
    era: 'claude',
    link: { href: 'https://www.one-tenovice.cz', display: 'one-tenovice.cz' },
    repo: 'https://github.com/AnnaRozumova/Tenovice_fund_page',
    live: true,
    badge: 'COLLAB',
    build: { days: 11, commits: 53 },
    workOrder: 10,
    window: { tint: VIOLET, kind: 'fund', shot: 'tenovice', cropY: 0.13 },
  },
  {
    id: 'registrace',
    name: 'Registrace',
    tagline:
      'A bilingual (CZ/EN) event-registration platform for 25 Buddhist centres: server-side pricing, self-service sign-up, emailed confirmations and a role-scoped admin.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma 7', 'Supabase', 'Tailwind v4'],
    era: 'claude',
    link: { href: 'https://registrace.online', display: 'registrace.online' },
    repo: 'https://github.com/Martin8O/Registrace',
    live: true,
    build: { days: 27, commits: 109 },
    workOrder: 13,
    window: { tint: MAGENTA, kind: 'form', shot: 'registrace' },
  },
  {
    id: 'rl-lab',
    name: 'RL Lab + Data Lab',
    // Counts from the repo's own hero (9 algorithms, 100+ environments).
    tagline:
      'Train, watch & play against AI: from CartPole to Atari, physics, Doom and board games. 9 algorithms across 100+ environments; Data Lab adds research-grade metrics, seed sweeps and one-click exports.',
    stack: ['Python', 'FastAPI', 'PyTorch', 'React 19', 'TypeScript', 'Vite'],
    era: 'claude',
    link: { href: 'https://github.com/Martin8O/RL-Lab', display: 'github.com/Martin8O/RL-Lab' },
    live: true,
    status: 'Runs locally — no hosted demo',
    build: { days: 27, commits: 122 },
    workOrder: 7,
    window: { tint: CORAL, kind: 'anim', shot: 'rllab', aspect: 0.58 },
  },
  {
    id: 'brainquest',
    name: 'BrainQuest + dev-brain',
    tagline:
      'Turns an Obsidian knowledge vault into a Duolingo-style learning game: spaced repetition (FSRS), a skill-tree of concepts and an AI tutor.',
    stack: ['Next.js', 'Capacitor', 'FSRS', 'LLM'],
    era: 'claude',
    link: { href: 'https://github.com/Martin8O/BrainQuest', display: 'github.com/Martin8O/BrainQuest' },
    live: true,
    status: 'Porting to Android',
    build: { days: 10, commits: 42 },
    workOrder: 16,
    window: { tint: MINT, kind: 'graph' },
  },
  // No `window` block — the dev scene keeps its five windows; this one IS the
  // site around them. (The Work panel is where it becomes legible.)
  {
    id: 'this-site',
    name: 'This Site',
    tagline:
      'The scrollytelling site you are travelling through right now — from an empty folder to a live production deployment in 4 days, then a full 3D version (with its own animation studio) in 6 more.',
    stack: ['React', 'TypeScript', 'Vite', 'Canvas 2D', 'Lenis'],
    era: 'claude',
    link: { href: 'https://svobodamartin.dev', display: 'svobodamartin.dev' },
    repo: 'https://github.com/Martin8O/Website',
    live: true,
    build: { days: 4, commits: 32 },
    workOrder: 11,
  },
  // The Claude month's outlier: not an app at all, but a novel — written by an
  // AI inside a system built for it. No `window` block (the dev scene keeps its
  // five app windows); the Work panel is where it belongs, sitting just ahead
  // of ClearFeed. `build` covers BOTH editions as one body of work: 3½ days of
  // elapsed build for the English novel (20–24 Jul 2026) plus ~1 day for the
  // Russian edition — NOT the 7 distinct commit days the other cards count,
  // which would read as seven days of work for what was one long weekend. It
  // deliberately stops before the 31 Jul / 1 Aug repo housekeeping and the
  // Russian ch04/ch05 style re-test — that is upkeep, not the build.
  {
    id: 'unplottable',
    name: 'Unplottable',
    tagline:
      'A 124,642-word novel set in the Harry Potter universe, written by an AI. We built the machinery first — a reference book of that world, a table pairing every planted hint with the chapter that pays it off, and a check no chapter could skip. English in 54 prompts, Russian in one background run of 83 agents. Non-commercial fan work.',
    stack: ['Claude Code', 'Markdown', 'Python', 'Pandoc', 'LaTeX'],
    era: 'claude',
    link: {
      href: 'https://github.com/Martin8O/Unplottable',
      display: 'github.com/Martin8O/Unplottable',
    },
    live: true,
    build: { days: 4.5, commits: 70 },
    workOrder: 17,
  },
  // The first one that has to be right about the real world: it warns a town
  // about weather that is either coming or isn't. No `window` block (the dev
  // scene keeps its five app windows) — it sits in the Work panel between
  // BrainQuest and Kite Season.
  {
    id: 'bourky',
    name: 'Storm Watch Kolín',
    tagline:
      'Warnings about thunderstorms and flash floods over one Czech town, up to three hours ahead — a web page and notifications through a Telegram bot. Seven forecast models and the national weather radar as two separate sources.',
    stack: ['Supabase', 'Deno', 'PostgreSQL', 'Telegram Bot API', 'Vanilla JS'],
    era: 'claude',
    link: { href: 'https://kolin-bourky.vercel.app', display: 'kolin-bourky.vercel.app' },
    repo: 'https://github.com/Martin8O/Bourky',
    live: true,
    build: { days: 3, commits: 41 },
    workOrder: 14,
  },
  // Storm Watch's small sibling: the same many-models-one-honest-number idea,
  // turned from warning a town to telling one rider whether to go out, and on
  // which kite. A single HTML file, no backend. No `window` block (the dev
  // scene keeps its five app windows); it sits right after Storm Watch in the
  // Work panel. `build` = the one day it was built on (14 Sep 2026) and the
  // four commits that carry it, stopping before the README — the same rule
  // the book cards follow.
  {
    id: 'kiteseason',
    name: 'Kite Season',
    tagline:
      'Should I go kiting today, and on which kite? Six weather models averaged into one sentence for a lagoon in Sicily — the window, the wind and the kite from your own bag, sized to your weight, board and level. Behind it, an hour-by-hour forecast from 24 hours to three days, the whole week at a glance, and a warning for offshore wind and gusts. One HTML file, no backend.',
    stack: ['HTML', 'Vanilla JS', 'SVG', 'Open-Meteo'],
    era: 'claude',
    link: { href: 'https://kiteseason.vercel.app', display: 'kiteseason.vercel.app' },
    repo: 'https://github.com/Martin8O/kiteseason',
    live: true,
    build: { days: 1, commits: 4 },
    workOrder: 15,
  },
  // A clinic's own site, rebuilt from scratch after a rebrand, replacing the
  // 2022 site that sits in the pre-Claude list (`rrcentrum`). Czech-only, so
  // one shot. The repo is private (the content belongs to the clinic) → no
  // `repo`. No `window` block; it sits second in the Work panel, right after
  // Trellis-2-local.
  // `build` = the 15 author-local days it was built on (3 Sep – 8 Oct 2026)
  // and the 69 commits that carry it, stopping before the README — the same
  // rule the Kite Season and book cards follow.
  {
    id: 'rrfyzio',
    name: 'RR Fyzio centrum',
    tagline:
      'The new website of a physiotherapy and massage clinic in Kolín, after a new name, logo and domain — rebuilt from scratch to replace the site I made for it in 2022, without losing a single address search engines already knew. A drawing of the body answers “where does it hurt?” with the therapies and the people for it; every therapy has its own page, and gift vouchers are ordered by form. Static and fast, with no cookies and no tracking.',
    stack: ['Astro', 'TypeScript', 'Cloudflare Workers', 'CSS'],
    era: 'claude',
    link: { href: 'https://rrfyzio.cz', display: 'rrfyzio.cz' },
    live: true,
    build: { days: 15, commits: 69 },
    workOrder: 4,
  },
  // A plugin for a game, not a web app: it runs inside EDMarketConnector next
  // to Elite Dangerous and opens its big window as a local browser page. The
  // repo link IS the home (releases live there) → no separate `repo`. Two
  // shots, both from the project's own README: the banner, then four of its
  // nine tabs. The app is English-only → one set for both languages.
  // `build` = all 5 author-local days (11 – 15 Oct 2026) and 59 commits up to
  // and including the first public release — here the README landed mid-build
  // and features kept coming after it, so the rule "stop before the README"
  // would have cut off a third of the work.
  {
    id: 'edmultitool',
    name: 'ED Multitool',
    tagline:
      'A Swiss Army knife for the space game Elite Dangerous: routes, trade, services, gear, politics, stats, earnings and missions — across a faithful, full-scale copy of a simulated Milky Way.',
    stack: ['Python', 'EDMC plugin', 'JavaScript', 'Spansh API'],
    era: 'claude',
    link: { href: 'https://github.com/Martin8O/ED-Multitool', display: 'github.com/Martin8O/ED-Multitool' },
    live: true,
    build: { days: 5, commits: 59 },
    workOrder: 12,
  },
  // The Claude month's second novel — and the harder of the two, because
  // nothing about its world was already known: Unplottable borrowed a canon,
  // this one had to invent every rule it then had to obey. Written natively in
  // Czech, never through an English draft. No `window` block (the dev scene
  // keeps its five app windows); it sits beside its sibling in the Work panel.
  // `build` = the two days the book was actually written on (3–4 Aug 2026) and
  // the six commits that carry it, deliberately stopping before the later
  // publication housekeeping — the same rule the Unplottable card follows.
  {
    id: 'den-ktery-se-nestal',
    name: 'Den, který se nestal',
    tagline:
      'An original science-fiction novel of 53,470 words, written by an AI natively in Czech — two days, three prompts. Bureaucratic SF: a verifier at the Institute of Retrospection measures what the past can prove, until the only thing that disagrees with the record is a memory of her own. Unplottable borrowed a world; this one had to invent every rule it then had to obey, and the repository ships the whole machine that kept it honest.',
    stack: ['Claude Code', 'Markdown', 'Python', 'Pandoc', 'LaTeX'],
    era: 'claude',
    link: {
      href: 'https://github.com/Martin8O/Den-ktery-se-nestal',
      display: 'github.com/Martin8O/Den-ktery-se-nestal',
    },
    live: true,
    build: { days: 2, commits: 6 },
    workOrder: 18,
  },
  // The Claude month's third novel, and the one written in a language the
  // repository never translates out of: Russian from the first sentence. Where
  // Unplottable borrowed a world and Den had to invent one, this one had to be
  // FUNNY on demand — the genre law is written into the style guide as a
  // machine-checkable rule the gate refuses to pass without. No `window` block
  // (the dev scene keeps its five app windows); it sits beside its two siblings
  // in the Work panel. `build` = the four days the book was actually written on
  // (4, 5, 7 and 8 Sep 2026) and the fourteen commits that carry it,
  // deliberately stopping before the two publication-housekeeping commits — the
  // same rule the Unplottable and Den cards follow.
  {
    id: 'out-of-their-minds',
    name: 'Out of Their Minds',
    tagline:
      '«Не в своём уме» — a 108,423-word romantic comedy set in the Harry Potter world, written by an AI natively in Russian, never translated, using the terminology of the Russian editions. Two foster children mistranslate an old rite, and by that summer nobody in Britain is in their own body. Thirty-five chapters, each read end to end by an independent reviewer before it was allowed to stay. Non-commercial fan work.',
    stack: ['Claude Code', 'Markdown', 'Python', 'Pandoc', 'LaTeX'],
    era: 'claude',
    link: {
      href: 'https://github.com/Martin8O/out-of-their-minds',
      display: 'github.com/Martin8O/out-of-their-minds',
    },
    live: true,
    build: { days: 4, commits: 14 },
    workOrder: 19,
  },
  // A family history built from parish registers. The real family stays in a
  // private repo; what the public sees is a separate copy of the engine with
  // an invented family generated from a seed (only the villages are real) —
  // so the link is that demo and the repo link is the public copy. Czech-only
  // site → one shot, the README's own home picture. No `window` block; it
  // sits sixth in the Work panel, after RL Lab.
  // `build` = 3 days, the ELAPSED time from the first commit (27 Oct, 22:33)
  // to the finished demo (30 Oct, ~21:00), not the 4 calendar days the other
  // cards count: day one was a 40-minute evening, so four would overstate it
  // (the Unplottable rule). 125 commits of the private repo, the demo
  // included — the public copy is an export of it.
  {
    id: 'rodokmen',
    name: 'Rodokmen',
    tagline:
      "A family history pieced together from Czech and Moravian parish registers, gravestones and the family's own memories. Every fact carries its source — for a register, down to the exact page. The family comes alive in a family tree with every ancestor and descendant, a fan of ancestors, a map and a timeline. The real family has its own site, open only to relatives behind a sign-in; the public demo shows an invented one.",
    stack: ['Python', 'Pydantic', 'Astro', 'd3', 'Leaflet', 'Pagefind'],
    era: 'claude',
    link: { href: 'https://rodokmen-demo.pages.dev', display: 'rodokmen-demo.pages.dev' },
    repo: 'https://github.com/Martin8O/rodokmen-genealogy',
    live: true,
    build: { days: 3, commits: 125 },
    workOrder: 8,
  },
  // A desktop app, not a web page: it runs on the user's own Windows PC and
  // opens its window in the browser. The repo IS the home (the download lives
  // in its releases) → no separate `repo`. One shot, the README's dark editor
  // picture (its amber sits on the site's through-line). It sits seventh in the
  // Work panel, after Rodokmen.
  // `build` = the 4 author-local days (17 – 20 Nov 2026) and 32 commits of the
  // private working repo up to and including the public 1.1.0 release — the
  // public repo is a single-commit export of it (the ED Multitool rule).
  {
    id: 'talksubs',
    name: 'TalkSubs',
    tagline:
      'A Windows app that turns English lecture recordings into timed subtitles — a template for a translator or finished English subtitles — entirely on your own PC. A modern speech model times every word, the subtitles keep professional rules for length and reading speed, and a built-in editor with a waveform lets you check, fix and translate them while you listen. Nothing is uploaded, and what the app keeps is encrypted to your Windows account.',
    stack: ['Python', 'ONNX Runtime', 'Parakeet TDT', 'React', 'TypeScript', 'wavesurfer.js'],
    era: 'claude',
    link: { href: 'https://github.com/Martin8O/talksubs', display: 'github.com/Martin8O/talksubs' },
    live: true,
    build: { days: 4, commits: 32 },
    workOrder: 9,
  },
  // A demo website for a small joinery workshop. The business on the public
  // preview is made up (name, phone, e-mail, ID, town) and the site says so;
  // the repo stays private, no `repo`; the preview is not indexed. The DEMO
  // badge says it on the card too. Its card shows the homepage intro
  // itself — the rendered kitchen assembling — as a looping clip, with the
  // finished kitchen as the still (reduced motion, before the clip decodes).
  // Czech-only site → one set for both languages. It sits fifth,
  // after RR Fyzio centrum.
  // `build` = the 2 author-local days (10 – 11 Nov 2026) and all 16 commits.
  {
    id: 'kuchyne',
    name: 'Kuchyně',
    tagline:
      'A demo website for a joinery workshop that makes kitchens to measure; the business on it, its name and contacts are made up. It opens on an animation rendered in Blender: an empty room, then the boards fly in from the edges in four layers and put themselves together into the finished kitchen — every part checked to land exactly and never pass through a wall. Phones get their own upright cut.',
    stack: ['Blender', 'Python', 'Vanilla JS', 'CSS', 'Cloudflare Pages'],
    era: 'claude',
    link: { href: 'https://kuchyne-ukazka.pages.dev', display: 'kuchyne-ukazka.pages.dev' },
    live: true,
    badge: 'DEMO',
    build: { days: 2, commits: 16 },
    workOrder: 5,
  },
  // A language tutor's own website, rebuilt from scratch to replace her old
  // WordPress site. The repo is private (the content, photos and brand belong
  // to her) → no `repo`. Trilingual site → one shot per language, the live
  // home page's first screen. No `window`
  // block; it sits sixth in the Work panel, right after Kuchyně.
  // `build` = the 12 author-local days (4 – 27 Oct 2026) and 47 commits up to
  // and including the launch on its own domain — the later dependency and
  // review upkeep is not the build (the TalkSubs rule).
  {
    id: 'alexstudy',
    name: 'AlexStudy',
    tagline:
      "The new website of a tutor who teaches English and Russian online to adults and companies, replacing her old WordPress site: the same content, a new design, and a site that is fast, secure and found in search. Three languages (Czech, English, Russian) and a free adaptive English level test that runs in the browser; one enquiry form, no cookies, no tracking.",
    stack: ['Astro', 'TypeScript', 'Cloudflare Workers', 'Resend', 'CSS'],
    era: 'claude',
    link: { href: 'https://alexstudy.online', display: 'alexstudy.online' },
    live: true,
    build: { days: 12, commits: 47 },
    workOrder: 6,
  },
  // Microsoft's TRELLIS.2 (photo → textured 3D model) made to run on one
  // 12 GB home graphics card, with its own engine and GUI on top.
  // The repo IS the home (it runs locally — no hosted demo) → no separate
  // `repo`; the tagline names the upstream model it is built on. Its card plays one real result next to the
  // photo it came from: a baroque St Joseph with the young Jesus from a town
  // column, Max quality, 4 min 17 s on the card (peak 11.7 GB). It sits third in
  // the Work panel.
  // `build` = the 8 author-local days (7 – 12, 23, 24 Nov 2026) and 23 commits
  // of the private working repo up to and including the public release — the
  // public repo is a single-commit export of it (the TalkSubs rule).
  {
    id: 'trellis',
    name: 'Trellis-2-local',
    tagline:
      "A textured 3D model and a print-ready file from one photo, locally on one GPU, fully offline. Its own GUI: five quality levels from a one-minute preview to Max (up to 10 minutes), live progress, three tries side by side, re-making one marked part while the rest stays untouched, a light copy for the web, and batches of several models in a row, overnight if need be. Built on the open-source foundations of Microsoft's TRELLIS.2.",
    stack: ['Python', 'PyTorch', 'CUDA', 'Gradio', 'WSL2', 'TRELLIS.2'],
    era: 'claude',
    link: { href: 'https://github.com/Martin8O/Trellis-2-local', display: 'github.com/Martin8O/Trellis-2-local' },
    live: true,
    build: { days: 8, commits: 23 },
    workOrder: 3,
  },
  // The games portal on its own address under this domain. English visitors get
  // `games.`; the Czech card links `hry.`, which opens the same portal in Czech.
  // The source stays private → no `repo`. Its card plays a 35 s cut of the
  // games' own promo with the current counts, one per language. It sits first
  // in the Work panel.
  // Games: nine islands are one game each, the island of inventions holds 29
  // machines (25 outside Czech) and the observatory 11 kinds of puzzle = 49
  // (45), shown as "40+". Levels: 666, shown as "650+".
  // `build` = the 7 author-local days (23 – 29 Dec 2026) and 876 commits up to
  // and including the version that was live when the card was added.
  {
    id: 'games',
    name: 'Game Islands',
    tagline:
      '40+ games, 650+ levels, 10 languages. Eleven 3D islands, played right in the browser: toy trains, a race through a city at night, a rescue in space, a submarine in the deep, a marble run in the clouds, logic puzzles and more than 2 million chess puzzles. Children practise counting, foreign words, telling the time and first coding along the way, and the harder logic games make adults sweat too.\nTouch, keyboard or controller. Free, no ads, no accounts.',
    stack: ['Three.js', 'TypeScript', 'Rapier', 'Blender', 'Cloudflare Workers'],
    era: 'claude',
    link: { href: 'https://games.svobodamartin.dev', display: 'games.svobodamartin.dev' },
    live: true,
    build: { days: 7, commits: 876 },
    workOrder: 1,
  },
  // A program for cabinet makers — the link runs it in the browser
  // on invented jobs, without backups, the hand-over to Optimik and Blender pictures.
  // The repo is private → no `repo`. The program is Czech only; its card plays
  // a clip of it with captions, one per language. It sits second.
  // `build` = the 8 author-local days (19 – 26 Dec 2026) and 316 commits up to
  // the state the web version was built from.
  {
    id: 'eponk',
    name: 'ePonk',
    tagline:
      'A program for cabinet makers that takes a kitchen or a wardrobe from the room plan to the workshop. Change one size and the 3D view, the parts list, the cutting plan, the drawings and the price all follow. It shows how each cabinet goes together step by step and draws a realistic picture for the customer in one click. It works offline. The link opens it right in the browser, in Czech, with invented jobs and a guided tour of 48 stops; only backups, the hand-over to Optimik and pictures through Blender need the installed program.',
    stack: ['Electron', 'React', 'TypeScript', 'Three.js', 'SQLite'],
    era: 'claude',
    link: { href: 'https://eponk.svobodamartin.dev/', display: 'eponk.svobodamartin.dev' },
    live: true,
    build: { days: 8, commits: 316 },
    workOrder: 2,
  },
]

/** The Claude-month apps that float as windows in the `dev` scene, in slot
 *  order — the source for both the canvas chrome and the clickable anchors.
 *  Narrowed so `window` is non-optional for consumers. */
export type DevProject = Project & { window: NonNullable<Project['window']> }
export const DEV_PROJECTS: DevProject[] = PROJECTS.filter(
  (p): p is DevProject => p.window !== undefined,
)

/**
 * The projects in the requested language — EN canonical, CS as a copy overlay
 * merged per id (chapters.ts pattern). Built once per language and cached so
 * consumers get stable identities.
 */
const LOCALIZED: Partial<Record<Lang, Project[]>> = { en: PROJECTS }

export function projectsFor(lang: Lang): Project[] {
  return (LOCALIZED[lang] ??= PROJECTS.map((p) => ({ ...p, ...PROJECT_COPY_CS[p.id] })))
}
