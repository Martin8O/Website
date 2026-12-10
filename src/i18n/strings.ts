import type { Lang } from './langStore'

/**
 * Every UI string outside the story data (chapters/projects carry their own
 * copy overlays). One shape, two languages — a missing key is a type error,
 * so the languages can't drift apart silently.
 */
export type UiStrings = {
  docTitle: string
  navLandmark: string
  projectsLandmark: string
  offerLandmark: string
  navHome: string
  navWork: string
  navContact: string
  navAbout: string
  langSwitch: string
  langSwitchLabel: string
  skipToContact: string
  scrollHint: string
  loading: string
  bestOnDesktop: string
  workEyebrow: string
  workTitle: string
  workClaudeHead: string
  workClaudeMonth: string
  workClaudeSub: string
  workBeforeHead: string
  workBeforeSub: string
  workStack: string
  workLoadError: string
  screenshotAlt: string
  /** Alt wording for a Work shot that is NOT a screenshot — the Unplottable
   *  book cover (`ProjectShot.cover`). */
  coverAlt: string
  sourceOnGitHub: string
  close: string
  aboutEyebrow: string
  aboutTitle: string
  aboutCta: string
  profiles: string
  credits: string
  awards: string
  awardsBody: string
  creditsBody: string
  changelog: string
  changelogBody: string
  testsTitle: string
  testsBody: string
  copyEmail: string
  emailCopied: string
  heroLoading: string
  heroReady: string
}

/**
 * The Work card's build-stats line — "22 days of building · 111 commits".
 * Czech needs real pluralization (1 den · 2–4 dny · 5+ dní · zlomky "dne";
 * 1 commit · 2–4 commity · 5+ commitů — Kite Season's 4 commits broke the old
 * "every count is ≥ 5" shortcut). Half days render as "3½".
 */
export function buildLine(lang: Lang, days: number, commits: number): string {
  const d = Number.isInteger(days) ? String(days) : `${Math.floor(days)}½`
  if (lang === 'cs') {
    const unit =
      days === 1 ? 'den' : !Number.isInteger(days) ? 'dne' : days <= 4 ? 'dny' : 'dní'
    const cUnit = commits === 1 ? 'commit' : commits <= 4 ? 'commity' : 'commitů'
    return `${d} ${unit} vývoje · ${commits} ${cUnit}`
  }
  return `${d} ${days === 1 ? 'day' : 'days'} of building · ${commits} ${commits === 1 ? 'commit' : 'commits'}`
}

export const STRINGS: Record<Lang, UiStrings> = {
  en: {
    docTitle: 'Martin Svoboda — Portfolio & Story',
    navLandmark: 'Site',
    projectsLandmark: 'Projects',
    offerLandmark: 'Working together',
    navHome: 'Home — back to the start',
    navWork: 'Projects',
    navContact: 'Contact',
    navAbout: 'About',
    langSwitch: 'CZ',
    langSwitchLabel: 'Přepnout do češtiny',
    skipToContact: 'Skip to contact',
    scrollHint: 'Scroll',
    loading: 'Loading',
    bestOnDesktop: 'For the best experience, use a desktop',
    workEyebrow: 'Projects',
    workTitle: 'Everything I’ve built',
    workClaudeHead: 'The Claude-Code {m}',
    workClaudeMonth: 'era',
    workClaudeSub: '· [[18 projects since June]] — apps, websites, a game add-on and three novels',
    workBeforeHead: 'Before',
    workBeforeSub: '· first builds & experiments',
    workStack: 'Stack',
    workLoadError: 'The Work panel failed to load — please reload the page.',
    screenshotAlt: 'screenshot',
    coverAlt: 'book cover',
    sourceOnGitHub: 'source code on GitHub',
    close: 'Close',
    aboutEyebrow: 'About',
    aboutTitle: 'About me',
    aboutCta: 'Get in touch →',
    profiles: 'Profiles',
    credits: 'Credits',
    awards: 'Awards',
    awardsBody: 'What web-design galleries have awarded this site:',
    creditsBody: '3D aircraft — based on Sketchfab originals (modified), under CC BY 4.0:',
    changelog: 'Changelog',
    changelogBody: 'How this site was built, straight from its GitHub history:',
    testsTitle: 'Automated tests',
    testsBody:
      'Collected from the codebase at build time — every deploy must pass all of them first:',
    copyEmail: 'Copy',
    emailCopied: 'Copied ✓',
    heroLoading: 'Loading the 3D scene',
    heroReady: '3D scene ready',
  },
  cs: {
    docTitle: 'Martin Svoboda – portfolio a příběh',
    navLandmark: 'Web',
    projectsLandmark: 'Projekty',
    offerLandmark: 'Spolupráce',
    navHome: 'Domů – na začátek příběhu',
    navWork: 'Projekty',
    navContact: 'Kontakt',
    navAbout: 'O mně',
    langSwitch: 'EN',
    langSwitchLabel: 'Switch to English',
    skipToContact: 'Přeskočit na kontakt',
    scrollHint: 'Skrolujte',
    loading: 'Načítání',
    bestOnDesktop: 'Nejlepší zážitek na počítači',
    workEyebrow: 'Projekty',
    workTitle: 'Všechno, co jsem postavil',
    workClaudeHead: '{m} s Claude Code',
    workClaudeMonth: 'Éra',
    workClaudeSub: '· [[18 projektů od června]] – aplikace, weby, doplněk do hry a tři romány',
    workBeforeHead: 'Předtím',
    workBeforeSub: '· první weby a experimenty',
    workStack: 'Technologie',
    workLoadError: 'Panel s projekty se nepodařilo načíst – obnovte prosím stránku.',
    screenshotAlt: 'snímek obrazovky',
    coverAlt: 'obálka knihy',
    sourceOnGitHub: 'zdrojový kód na GitHubu',
    close: 'Zavřít',
    aboutEyebrow: 'O mně',
    aboutTitle: 'Kdo jsem',
    aboutCta: 'Ozvěte se →',
    profiles: 'Profily',
    credits: 'Credits',
    awards: 'Awards',
    awardsBody: 'Co tomuhle webu udělily webdesignové galerie:',
    creditsBody: '3D letadla — vychází ze Sketchfab originálů (upraveno), pod CC BY 4.0:',
    changelog: 'Changelog',
    changelogBody: 'Jak tenhle web vznikal – přímo podle jeho historie na GitHubu:',
    testsTitle: 'Automatické testy',
    testsBody:
      'Sesbírané z kódu při buildu – každé nasazení jimi musí nejdřív projít:',
    copyEmail: 'Kopírovat',
    emailCopied: 'Zkopírováno ✓',
    heroLoading: 'Načítá se 3D scéna',
    heroReady: '3D scéna připravena',
  },
}
