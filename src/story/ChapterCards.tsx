import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { onContactCtaFlash } from './contactFlash'
import { openWorkPanel } from './workPanelBus'
import { scrollToProgress } from '../scroll/scrollStore'
import { CHAPTER_WEIGHTS, THEME_ACCENT, type Chapter, type ChapterAction } from '../data/chapters'
import { cardOpacity, cardOpacityWindowed, progressFromPos } from '../timeline'
import { heroFlips, heroLive, subscribeHeroes } from '../three/owned3d'
import { registerCamRig } from '../canvas/camRig'
import type { WorldMode } from '../three/worldMode'
import { useLang } from '../i18n/useLang'
import { STRINGS } from '../i18n/strings'
import styles from './ChapterCards.module.css'

/**
 * A chapter's optional CTA. For an outbound article (http) it's a plain quiet
 * link. For the contact finale (mailto:) the address is shown in full and
 * selectable, `mailto:` opens the visitor's mail client, AND a Copy button
 * puts it on the clipboard — so it works even where no mail client is set up.
 * No form, no backend, no data leaves the page (Martin's email-only, no-GDPR
 * contact — D1).
 */
function Cta({ cta }: { cta: NonNullable<Chapter['cta']> }) {
  const lang = useLang()
  const ui = STRINGS[lang]
  const isHttp = cta.href.startsWith('http')
  const isMail = cta.href.startsWith('mailto:')
  const email = isMail ? cta.href.slice('mailto:'.length).split('?')[0] : ''
  const [copied, setCopied] = useState(false)

  // The "you have arrived" pulse (nav Contact while already at the finale).
  // A timeout, not animationend — under reduced motion the animation never
  // runs (the class falls back to a static highlight) yet must still clear.
  const [flash, setFlash] = useState(false)
  const flashTimer = useRef(0)
  useEffect(() => {
    if (!isMail) return
    const off = onContactCtaFlash(() => {
      window.clearTimeout(flashTimer.current)
      setFlash(false)
      // Next frame, so a repeated click restarts the CSS animation.
      requestAnimationFrame(() => setFlash(true))
      flashTimer.current = window.setTimeout(() => setFlash(false), 1400)
    })
    return () => {
      off()
      window.clearTimeout(flashTimer.current)
    }
  }, [isMail])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked (older browser / insecure context): the visible
      // address and the mailto link still carry the contact.
    }
  }

  return (
    <span className={styles.ctaRow}>
      <a
        className={`${styles.cta} ${flash ? styles.ctaFlashOn : ''}`}
        href={cta.href}
        // mailto: must open the mail client in place — a blank tab is the
        // classic dead-page annoyance. New tabs are for http.
        target={isHttp ? '_blank' : undefined}
        rel={isHttp ? 'noopener noreferrer' : undefined}
      >
        {cta.label}
      </a>
      {isMail && (
        <button
          type="button"
          className={`${styles.copyBtn} ${copied ? styles.copied : ''}`}
          onClick={copy}
          aria-label={copied ? ui.emailCopied : `${ui.copyEmail}: ${email}`}
        >
          {copied ? ui.emailCopied : ui.copyEmail}
        </button>
      )}
      {isMail && (
        // Screen readers don't announce the button's own label change —
        // an always-mounted status region carries the "Copied ✓".
        <span className={styles.srStatus} role="status">
          {copied ? ui.emailCopied : ''}
        </span>
      )}
    </span>
  )
}

/**
 * The intro card's quick paths — two quiet HUD pills for the visitor who came
 * for the WORK, not the life story: `work` opens the projects dialog the nav
 * owns, `offer` teleports to chapter 09 (the flight plan). Both are real
 * buttons (they act on the page, they don't navigate), labelled from the
 * chapter data so the copy stays bilingual.
 */
function CardActions({ actions, chapters }: { actions: readonly ChapterAction[]; chapters: Chapter[] }) {
  // Land just INSIDE the mission chapter: the "Your flight plan" card is up
  // and panel 01 has just risen at its waypoint (offerMath.wpOffset(0) ≈ -0.01)
  // — not the empty chart that precedes them.
  const offerIndex = chapters.findIndex((c) => c.id === 'offer-mission')
  const offerProgress = progressFromPos(offerIndex + 0.03, CHAPTER_WEIGHTS)

  // Deterministic tap feedback, exactly as the nav does it: a quick tap can
  // end before `:active` ever paints, and the UA's blue flash is off
  // (ADR-068), so a restartable animation guarantees one visible pulse.
  const tapFlash = (el: HTMLElement) => {
    el.classList.remove(styles.tapped)
    void el.offsetWidth
    el.classList.add(styles.tapped)
  }

  return (
    <div className={styles.actionRow}>
      {actions.map((a) => (
        <button
          key={a.id}
          type="button"
          className={styles.action}
          {...(a.id === 'work' ? { 'aria-haspopup': 'dialog' as const } : {})}
          onClick={(e) => {
            tapFlash(e.currentTarget)
            if (a.id === 'work') openWorkPanel()
            else scrollToProgress(offerProgress, { immediate: true })
            // A pointer tap must not leave a sticky focus highlight (SiteNav).
            if (e.detail > 0) e.currentTarget.blur()
          }}
        >
          {a.label}
        </button>
      ))}
    </div>
  )
}

/**
 * All chapter text cards, stacked centered. Each fades in as its chapter nears
 * center and out as it passes — driven purely by the continuous `pos`. Text is
 * real DOM (good for SEO/a11y); titles/bodies are our own authored HTML —
 * already in the active language (Story passes `chaptersFor(lang)`).
 *
 * A chapter whose HERO is 3D-live may carry its own card window for that
 * state (`cardFull3d` — the climb text rides the 3D scene's fade); the pick
 * re-evaluates on every scroll render AND the moment a hero goes live, so a
 * reader who stands still while the models arrive keeps the text.
 */
export function ChapterCards({
  pos,
  chapters,
  worldMode = '2d',
}: {
  pos: number
  chapters: Chapter[]
  worldMode?: WorldMode
}) {
  useSyncExternalStore(subscribeHeroes, heroFlips, heroFlips)
  // Landscape phones (short viewports): cards taller than the viewport cap to
  // it and scroll natively (ChapterCards.module.css) — keep in lockstep with
  // that media query so the wheel can reach them there (the OfferPanels
  // process/proof pattern). Desktop/portrait never scroll internally.
  const [short, setShort] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-height: 480px)')
    const update = () => setShort(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  // The engine's shake + micro-parallax and the ballet depth mask ride this
  // plane (canvas/camRig.ts) — written per element, never on the root.
  const planeRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = planeRef.current
    return el ? registerCamRig(el, true) : undefined
  }, [])
  return (
    <main ref={planeRef} className={styles.cards}>
      {chapters.map((ch, i) => {
        const full3d = worldMode === '3d' && ch.cardFull3d && heroLive(ch.sky)
        const o = full3d
          ? cardOpacityWindowed(pos, i, ch.cardFull3d!, ch.cardEase3d ?? ch.cardEase)
          : ch.cardFull
            ? cardOpacityWindowed(pos, i, ch.cardFull, ch.cardEase)
            : cardOpacity(pos, i)
        // Cards rise a touch as they fade in, settle at center when focused.
        const rise = (1 - o) * 12
        const Title = i === 0 ? 'h1' : 'h2'
        // A `.t-late` word in the title fades in over its own scroll window
        // (the "Bitcoin" reveal at 88 %); 1 everywhere else.
        let late = 1
        if (ch.lateWord) {
          const u = Math.min(
            1,
            Math.max(0, (pos - (i + ch.lateWord[0])) / (ch.lateWord[1] - ch.lateWord[0])),
          )
          late = u * u * (3 - 2 * u)
        }
        // Horizontal placement comes from the class (data-driven per chapter,
        // centered again on narrow viewports) — the inline transform only
        // carries the vertical settle, via the class's --tx.
        const alignClass =
          ch.align === 'left' ? styles.alignLeft : ch.align === 'right' ? styles.alignRight : ''
        const compactClass = ch.compact ? styles.compact : ''
        const centerClass = ch.centerBody ? styles.centerBody : ''
        return (
          <article
            key={ch.id}
            // Chapter ids double as anchors (the skip-link lands on
            // #contact-now and focuses its email CTA).
            id={ch.id}
            className={`${styles.card} ${alignClass} ${compactClass} ${centerClass}`}
            {...(short ? { 'data-lenis-prevent': '' } : {})}
            style={{
              opacity: o,
              // `--ty` (default -50%, the vertical centre anchor) is overridable
              // per chapter in CSS — used only on mobile to nudge cards off the
              // centre of action (desktop keeps the centred default).
              transform: `translate(var(--tx), calc(var(--ty, -50%) + ${rise}px))`,
              // Hide fully-faded cards from AT/tab order without unmounting them.
              visibility: o < 0.02 ? 'hidden' : 'visible',
              ['--accent' as string]: THEME_ACCENT[ch.theme],
              ['--late' as string]: late,
            }}
          >
            {ch.num && <p className={styles.num}>{ch.num}</p>}
            <Title
              className={styles.title}
              dangerouslySetInnerHTML={{ __html: ch.title }}
            />
            {ch.body && (
              <p
                className={styles.body}
                dangerouslySetInnerHTML={{ __html: ch.body }}
              />
            )}
            {ch.actions && <CardActions actions={ch.actions} chapters={chapters} />}
            {ch.ctaEyebrow && <p className={styles.ctaEyebrow}>{ch.ctaEyebrow}</p>}
            {ch.cta && <Cta cta={ch.cta} />}
            {ch.ctaHint && <p className={styles.ctaHint}>{ch.ctaHint}</p>}
          </article>
        )
      })}
    </main>
  )
}
