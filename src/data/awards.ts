import type { Lang } from '../i18n/langStore'

/**
 * Recognition this site has earned from web-design galleries — rendered in the
 * About panel's Awards mini window. Every row is backed by the gallery's own
 * certificate (the image is that certificate, scaled down) and links the
 * gallery's public page for this site. Data-driven: a new award = one row here
 * plus its image in `public/awards/`.
 *
 * Only real awards belong here — a plain gallery listing (accepted, scored
 * above a threshold, "free winner" archive) is not one.
 */
export type Award = {
  /** The gallery's name, as it writes it. */
  org: string
  /** The award's own name — the gallery's English wording; CZ is a translation. */
  title: Record<Lang, string>
  /** Day awarded, ISO `YYYY-MM-DD` (from the certificate). */
  date: string
  /** The gallery's public page for this site. */
  href: string
  /** The certificate image, served from `public/`. */
  img: string
  /** Intrinsic pixel size of `img` (reserves the box — no layout shift). */
  width: number
  height: number
  /** The jury score, as the gallery's page shows it — omitted where it shows none. */
  score?: Record<Lang, string>
}

export const AWARDS: readonly Award[] = [
  {
    org: 'CSS Winner',
    title: { en: 'Star', cs: 'Star' },
    date: '2026-10-28',
    href: 'https://www.csswinner.com/details/martin-svoboda-scroll-is-time/19488',
    img: '/awards/csswinner-star.jpg',
    width: 282,
    height: 400,
    score: { en: 'Score 7.5 / 10', cs: 'Hodnocení 7,5 / 10' },
  },
  {
    org: 'Design Nominees',
    title: { en: 'Site of the Day', cs: 'Web dne' },
    date: '2026-10-31',
    href: 'https://www.designnominees.com/sites/martin-svoboda-portfolio-story',
    img: '/awards/designnominees-sotd.jpg',
    width: 283,
    height: 400,
  },
  {
    org: 'Astonishing Awards',
    title: { en: 'Project of the Day', cs: 'Projekt dne' },
    date: '2026-11-01',
    href: 'https://astonishingawards.com/nominee/martin-svoboda-scroll-is-time/',
    img: '/awards/astonishing-potd.jpg',
    width: 400,
    height: 283,
    score: {
      en: 'Design 83 · Usability 80 · Technology 84 / 100',
      cs: 'Design 83 · Použitelnost 80 · Technika 84 / 100',
    },
  },
  {
    org: 'CSS Light',
    title: { en: 'Featured of the Day', cs: 'Vybraný web dne' },
    date: '2026-11-03',
    href: 'https://www.csslight.com/website/75732/Martin-Svoboda-Portfolio',
    img: '/awards/csslight-featured.jpg',
    width: 283,
    height: 400,
  },
]

/** "28 Oct 2026" / "28. 10. 2026" — fixed formats, no locale lookup. */
export function formatAwardDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (lang === 'cs') return `${d}. ${m}. ${y}`
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${d} ${MONTHS[m - 1]} ${y}`
}
