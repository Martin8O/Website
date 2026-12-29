/**
 * The site's own build history — this repo's milestones, read off the real
 * GitHub history (Martin: "podle GitHub historie"). Rendered in the About
 * panel's quiet "Changelog" popover, the Credits popup's twin.
 *
 * SCOPE: **this website only.** Sister projects that merely touch it (the
 * Vertie player) stay out until they are finished in their own right —
 * Martin's call: "vše ostatní jsou jen přílepky z projektu Vertie, který
 * ještě není dokončen".
 *
 * Every entry anchors to something PUBLIC and verifiable: a commit in
 * `Martin8O/Website`, or the live address of the project itself. No invented links, no milestones that never happened —
 * the same rule the Work cards live by. Newest first: adding a milestone = one
 * object at the TOP of the list (+ its CS overlay below).
 */

import type { Lang } from '../i18n/langStore'

const REPO = 'https://github.com/Martin8O/Website'

export type ChangelogEntry = {
  /** Stable unique id — the key, and the join for the CS copy overlay. */
  id: string
  /** ISO day of the anchoring commit (`YYYY-MM-DD`). */
  date: string
  /** Release badge — set only where Martin names a version. */
  version?: string
  title: string
  body: string
  /** The public artefact this milestone points at (commit / package). */
  link?: { href: string; display: string }
}

export const CHANGELOG: readonly ChangelogEntry[] = [
  {
    id: 'eponk',
    date: '2026-12-29',
    title: 'From a room plan to the cutting list',
    body: 'ePonk: a program for cabinet makers. One design drives the 3D view, the parts list, the cutting plan, the drawings, the price and a realistic picture for the customer. The link opens it right in the browser, with invented jobs and a guided tour of 48 stops; only backups, the hand-over to Optimik and pictures through Blender need the installed program. Built in eight days.',
    link: { href: 'https://eponk.svobodamartin.dev/', display: 'eponk.svobodamartin.dev' },
  },
  {
    id: 'games',
    date: '2026-12-29',
    // The Bouřky split: the Czech title carries the name, the English one
    // the function (`changelog.test.ts` asserts the CS overlay differs).
    title: 'Eleven islands of games in the clouds',
    body: 'Game Islands: 40+ games, 650+ levels, 10 languages. Eleven 3D islands in the browser for children and adults, from toy trains and a race through a city at night to chess and logic puzzles. Free, no ads, no accounts. Seven days from the first commit.',
    link: { href: 'https://games.svobodamartin.dev', display: 'games.svobodamartin.dev' },
  },
  {
    id: 'alexstudy',
    date: '2026-12-10',
    // The Bouřky split: the Czech title carries the name, the English one
    // the function (`changelog.test.ts` asserts the CS overlay differs).
    title: 'A language tutor’s website, in three languages',
    body: 'AlexStudy: the new website of a tutor who teaches English and Russian online, replacing her old WordPress site — in Czech, English and Russian, with a free adaptive English level test in the browser. Twelve days from the first commit to the launch on its own domain.',
    link: { href: `${REPO}/commit/fdb7448fc3413103a02992d42748ef015d13d031`, display: 'fdb7448' },
  },
  {
    id: 'trellis',
    date: '2026-11-22',
    // The Bouřky split: the Czech title carries the name, the English one
    // the function (`changelog.test.ts` asserts the CS overlay differs).
    title: 'One photo in, a 3D model out',
    body: "Trellis-2-local: a textured 3D model and a print-ready file from a single photo, locally on one GPU and fully offline. Its own GUI adds five quality levels, three tries side by side, re-making one part of a model without touching the rest, and batches of several models in a row, overnight if need be. Built on the open-source foundations of Microsoft's TRELLIS.2. Eight days from the first commit to a public release.",
    link: { href: `${REPO}/commit/db345e3a8bdbda03c45adf2ba3d04aaef152fe66`, display: 'db345e3' },
  },
  {
    id: 'talksubs',
    date: '2026-11-21',
    title: 'Lecture subtitles, made on your own PC',
    body: 'TalkSubs: a Windows app that turns English lecture recordings into timed subtitles for a translator or finished English ones, with an editor to check and translate them while you listen. Nothing leaves the computer. Four days from the first commit to a public release.',
    link: { href: `${REPO}/commit/15304e6ee8a698ee68c758e99c855ee9ded74f3d`, display: '15304e6' },
  },
  // Same day as TalkSubs above, but built first (10 – 11 Nov, TalkSubs
  // 17 – 20 Nov), so it stands below it.
  {
    id: 'kuchyne',
    date: '2026-11-21',
    // The Bouřky split: the Czech title carries the name, the English one
    // the function (`changelog.test.ts` asserts the CS overlay differs).
    title: 'A kitchen that builds itself',
    body: 'Kuchyně: a demo website for a joinery workshop that opens on the kitchen assembling itself in an empty room, rendered in Blender, with every part checked to land exactly. Two days from the first commit.',
    link: { href: `${REPO}/commit/15304e6ee8a698ee68c758e99c855ee9ded74f3d`, display: '15304e6' },
  },
  {
    id: 'rodokmen',
    date: '2026-10-30',
    // The Bouřky split: the Czech title carries the name, the English one
    // the function (`changelog.test.ts` asserts the CS overlay differs).
    title: 'A family tree that cites its sources',
    body: 'Rodokmen: a family history built from Czech and Moravian parish registers, every fact with its level of evidence and a citation to the page of the register, drawn as a family chart, a fan of ancestors, a map and a timeline. The real family stays private; the public demo shows an invented one. Three days from the first commit.',
    link: { href: `${REPO}/commit/597edd296ecc305d4946af7f3efdd6dfa30ee09b`, display: '597edd2' },
  },
  {
    id: 'edmultitool',
    date: '2026-10-15',
    // The Bouřky split: the Czech title carries the name, the English one
    // the function (`changelog.test.ts` asserts the CS overlay differs).
    title: 'A Swiss Army knife for a space game',
    body: 'ED Multitool: routes, trade, services, gear, politics, stats, earnings and missions for Elite Dangerous, across a faithful copy of the Milky Way. Five days from the first commit to a public release.',
    link: { href: `${REPO}/commit/243c9a6a8f248762b752ded395fcaa3ef7db3e8f`, display: '243c9a6' },
  },
  {
    id: 'rrfyzio',
    date: '2026-10-12',
    // The Bouřky split: the Czech title carries the name, the English one
    // the function (`changelog.test.ts` asserts the CS overlay differs).
    title: 'A clinic’s website, rebuilt from scratch',
    body: 'RR Fyzio centrum: a physiotherapy clinic in Kolín under a new name, on a new site that replaces the one I built for it in 2022 — a drawing of the body that answers “where does it hurt?”, every therapy on its own page, and not one old address lost.',
    link: { href: `${REPO}/commit/9abdb14a22ca8cb94d490956b923bfce45473b99`, display: '9abdb14' },
  },
  {
    id: 'kiteseason',
    date: '2026-09-26',
    // The Bouřky split again: the Czech title carries the name, the English
    // one the function (`changelog.test.ts` asserts the CS overlay differs).
    title: 'A kite forecast that picks the kite',
    body: 'Kite Season: six weather models averaged into one verdict for a Sicilian lagoon, with the kite chosen from your own bag, an hour-by-hour forecast up to three days ahead and the whole week at a glance. A single HTML file, no backend.',

    link: { href: `${REPO}/commit/fcedcdb5c023458ec6e4bf451bfba1dd99aeb426`, display: 'fcedcdb' },
  },
  {
    id: 'out-of-their-minds',
    date: '2026-09-08',
    // Same split as the two rows above: the Czech title carries the name — the
    // repository's own Czech rendering of it — and the English one the
    // function, because `changelog.test.ts` asserts the CS overlay differs.
    title: 'A third novel, and the first written in Russian',
    body: 'A third AI-written novel: 108,423 words of Harry Potter romantic comedy, written natively in Russian across thirty-five chapters, each one read end to end by a reviewer who did not write it.',
    link: { href: `${REPO}/commit/1873fb821a007677ad3d5c5aa5928d2c0f2db848`, display: '1873fb8' },
  },
  {
    id: 'den-ktery-se-nestal',
    date: '2026-08-26',
    // Name or function, never "the list grew again" (Martin's rule, set with
    // the Bouřky row). The Czech row carries the name — a book title does not
    // translate — so the English one carries the function, the same split
    // Bouřky uses.
    title: 'A second novel, written in Czech',
    body: 'A second AI-written novel: 53,470 words of original Czech science fiction, written in two days on the machinery Unplottable proved.',
    link: { href: `${REPO}/commit/7ff8f712887fc391179a052534bc2c6468a8c724`, display: '7ff8f71' },
  },
  {
    id: 'bourky',
    date: '2026-08-02',
    title: 'Storm warnings for a Czech town',
    body: 'Bouřkový hlídač — storm and flash-flood warnings from seven forecast models and the weather radar as two separate sources. Notifications on Telegram.',
    link: { href: `${REPO}/commit/eb9cee3805e47e4ca48d5ba8ed9ffca7c04f19ac`, display: 'eb9cee3' },
  },
  {
    id: 'unplottable',
    date: '2026-08-02',
    title: 'The work list outgrows the five apps',
    body: 'Unplottable: a 124,642-word novel an AI wrote inside a system built for it, in English and Russian.',
    link: { href: `${REPO}/commit/b28708dcb0592e7295a708557b0205e1cdb9f0ff`, display: 'b28708d' },
  },
  {
    id: 'v2',
    date: '2026-07-16',
    version: 'v2.0',
    title: 'The 3D version lands',
    body: 'Real GLB aircraft start flying over the 2D world — the climb, the one-circle ballet, the Bagram base ops, the airshow pass and the dusk landing break — with the 2D world still the complete fallback underneath. Six more days after v1.0.',
    link: { href: `${REPO}/commit/98b548dfc5dd39319c6c7d3108b3f18d205eb7cc`, display: '98b548d' },
  },
  {
    id: 'v1',
    date: '2026-07-08',
    version: 'v1.0',
    title: 'The 2D world goes live',
    // "procedurally drawn", never "hand-drawn": every scene is COMPUTED by a
    // render function each frame — no illustrations, no scrubbed video. The
    // award-material factsheet flags the same ambiguity and picks this word.
    body: 'Procedurally drawn canvas chapters from the school desk to the contact galaxy, bilingual EN/CZ, keyboard-accessible, code-split and hardened — four days from the first commit to a live production site.',
    link: { href: `${REPO}/commit/0ad018427efd54d0ea9ce5c4527b86a1919b3652`, display: '0ad0184' },
  },
  {
    id: 'first-commit',
    date: '2026-07-05',
    title: 'First commit',
    body: 'An empty folder becomes a project. The Vite + React + TypeScript scaffold, the Lenis scroll engine and the first production deploy all land on day one.',
    link: { href: `${REPO}/commit/3ab2bee5317f626556cd7c45f1404d0ed4073c89`, display: '3ab2bee' },
  },
]

/** Czech copy overlay, merged by id (the chapters/projects pattern). `link` only
 *  where the Czech visitor has an address of their own. */
const CHANGELOG_COPY_CS: Record<string, Pick<ChangelogEntry, 'title' | 'body' | 'link'>> = {
  'first-commit': {
    title: 'První commit',
    body: 'Z prázdné složky je projekt. Kostra Vite + React + TypeScript, scroll engine Lenis a první produkční nasazení – všechno hned první den.',
  },
  v1: {
    title: 'Finalizace 2D verze',
    body: 'Canvas kapitoly kreslené kódem od školní lavice až po kontaktní galaxii, dvojjazyčně CZ/EN, ovladatelné klávesnicí, rozdělené do chunků a zabezpečené – od prvního commitu na živý produkční web za čtyři dny.',
  },
  v2: {
    title: 'Upgrade na 3D verzi',
    body: 'Nad 2D světem začínají létat skutečné GLB stroje – stoupání, vzdušný souboj, letecký provoz na základně Bagram, airshow a přistání dvojice za soumraku – a 2D svět pod nimi zůstává kompletní záložní verzí. Šest dní po v1.0.',
  },
  unplottable: {
    title: 'Seznam prací přerostl pět aplikací',
    body: 'Unplottable: román o 124 642 slovech, který napsala AI uvnitř systému postaveného přesně pro to, anglicky i rusky.',
  },
  bourky: {
    title: 'Hlídač bouřek',
    body: 'Varování před bouřkami a přívalovými dešti nad jedním českým městem – sedm předpovědních modelů a radar ČHMÚ jako dva samostatné zdroje. Oznámení na Telegram.',
  },
  'den-ktery-se-nestal': {
    title: 'Den, který se nestal',
    body: 'Druhý román od AI: 53 470 slov původní české sci-fi, napsaných za dva dny na stroji, který prověřila Unplottable.',
  },
  'out-of-their-minds': {
    title: 'Nejsou při smyslech',
    body: 'Třetí román od AI: 108 423 slov romantické komedie ze světa Harryho Pottera, napsané rovnou rusky v pětatřiceti kapitolách, z nichž každou od začátku do konce přečetl recenzent, který ji nepsal.',
  },
  kiteseason: {
    title: 'Kite Season',
    body: 'Předpověď pro kitesurfing. Ze šesti meteorologických modelů pro lagunu na Sicílii složí jednu jasnou odpověď: kdy vyrazit a s jakým kitem z vlastní výbavy. Nabídne i předpověď hodinu po hodině až na tři dny dopředu a přehled celého týdne. Vejde se do jediného souboru HTML a nepotřebuje server.',
  },
  rrfyzio: {
    title: 'RR Fyzio centrum',
    body: 'Web fyzioterapeutického centra v Kolíně, které dostalo nový název. Nahradil web, který jsem mu postavil v roce 2022: kresba těla odpoví na otázku „Kde vás to bolí?“, každá terapie má vlastní stránku a žádná stará adresa se neztratila.',
  },
  rodokmen: {
    title: 'Rodokmen',
    body: 'Rodokmen postavený z českých a moravských matrik: každý údaj s mírou doložení a odkazem na stránku matriky, a k tomu schéma rodiny, vějíř předků, mapa i časová osa. Skutečná rodina zůstává soukromá; veřejná ukázka předvádí vymyšlenou. Od prvního commitu za tři dny.',
  },
  talksubs: {
    title: 'TalkSubs',
    body: 'Aplikace pro Windows, která z nahrávek anglických přednášek udělá časované titulky pro překladatele i hotové anglické, s editorem, ve kterém je při poslechu zkontrolujete a přeložíte. Nic neopustí počítač. Od prvního commitu k veřejnému vydání za čtyři dny.',
  },
  kuchyne: {
    title: 'Kuchyně',
    body: 'Ukázkový web pro truhlářství, který začíná animací: v prázdné místnosti se sama složí kuchyň, vyrenderovaná v Blenderu, a každý díl dosedne přesně na své místo. Od prvního commitu za dva dny.',
  },
  trellis: {
    title: 'Trellis-2-local',
    body: 'Z jediné fotky otexturovaný 3D model a soubor pro 3D tisk, lokálně na jedné GPU a zcela offline. Vlastní GUI přidává pět úrovní kvality, tři pokusy vedle sebe, předělání jedné části modelu beze změny zbytku a dávky více modelů za sebou, třeba přes noc. Staví na open-source základech TRELLIS.2 od Microsoftu. Od prvního commitu k veřejnému vydání za osm dní.',
  },
  alexstudy: {
    title: 'AlexStudy',
    body: 'Nový web lektorky, která online učí angličtinu a ruštinu, místo jejího starého webu na WordPressu – česky, anglicky a rusky, s bezplatným adaptivním testem úrovně angličtiny přímo v prohlížeči. Od prvního commitu ke spuštění na vlastní doméně za dvanáct dní.',
  },
  games: {
    title: 'Souostroví her',
    body: '40+ her, 650+ úrovní, 10 jazyků. Jedenáct 3D ostrovů v prohlížeči pro děti i dospělé, od vláčků a závodů nočním městem po šachy a logické hlavolamy. Zdarma, bez reklam a bez registrace. Od prvního commitu za sedm dní.',
    link: { href: 'https://hry.svobodamartin.dev', display: 'hry.svobodamartin.dev' },
  },
  eponk: {
    title: 'ePonk',
    body: 'Program pro truhláře. Z jednoho návrhu vychází 3D pohled, kusovník, řezný plán, výkresy, cena i realistický obrázek pro zákazníka. Odkaz ho otevře přímo v prohlížeči, s vymyšlenými zakázkami a průvodcem o 48 zastaveních; jen zálohy, předávání do Optimiku a obrázky přes Blender potřebují instalaci. Postaveno za osm dní.',
  },
  edmultitool: {
    title: 'ED Multitool',
    body: 'Švýcarský nůž pro vesmírnou hru Elite Dangerous: trasy, obchod, služby, vybavení, politika, statistiky, výnosy i mise napříč věrnou kopií Mléčné dráhy. Od prvního commitu k veřejnému vydání za pět dní.',
  },
}

const LOCALIZED: Partial<Record<Lang, readonly ChangelogEntry[]>> = { en: CHANGELOG }

/** The milestones in the requested language (EN canonical, CS overlaid). */
export function changelogFor(lang: Lang): readonly ChangelogEntry[] {
  return (LOCALIZED[lang] ??= CHANGELOG.map((e) => ({ ...e, ...CHANGELOG_COPY_CS[e.id] })))
}

const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/**
 * `YYYY-MM-DD` → the locale's short date. Pure string work on purpose: no
 * `Date`, so no timezone can shift a milestone by a day (the dates ARE the
 * point of a changelog), and it stays trivially testable.
 */
export function formatChangelogDate(lang: Lang, iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return lang === 'cs' ? `${d}. ${m}. ${y}` : `${d} ${EN_MONTHS[m - 1]} ${y}`
}
