import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AWARDS, formatAwardDate } from '../data/awards'
import { useLang } from '../i18n/useLang'
import { STRINGS } from '../i18n/strings'
import { useModalA11y } from './useModalA11y'
import { ExternalArrow } from './ExternalArrow'
import styles from './AwardsPopup.module.css'

/**
 * The awards mini window — opened from the About panel's foot (between
 * Credits and Changelog) and, like its siblings, REPLACING the About panel so
 * only one dialog stands at a time. Each card shows the gallery's certificate
 * and the whole card links the gallery's public page for this site.
 */
export function AwardsPopup({ onClose }: { onClose: () => void }) {
  const lang = useLang()
  const t = STRINGS[lang]
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])
  useModalA11y(panelRef, onClose)

  return createPortal(
    <div className={styles.overlay} onMouseDown={onClose} data-lenis-prevent>
      <div
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="awards-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className={styles.head}>
          <h2 id="awards-title" className={styles.title}>
            {t.awards}
          </h2>
          <button ref={closeRef} className={styles.close} onClick={onClose} aria-label={t.close}>
            ✕
          </button>
        </header>
        <p className={styles.intro}>{t.awardsBody}</p>
        <ul className={styles.grid}>
          {AWARDS.map((a) => (
            <li key={a.href}>
              <a className={styles.card} href={a.href} target="_blank" rel="noopener noreferrer">
                <span className={styles.frame}>
                  <img
                    src={a.img}
                    alt={`${a.org} — ${a.title.en} certificate`}
                    width={a.width}
                    height={a.height}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className={styles.award}>{a.title[lang]}</span>
                <span className={styles.org}>
                  {a.org}&nbsp;<span aria-hidden="true"><ExternalArrow /></span>
                </span>
                <span className={styles.meta}>
                  <time dateTime={a.date}>{formatAwardDate(a.date, lang)}</time>
                </span>
                {a.score ? <span className={styles.meta}>{a.score[lang]}</span> : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body,
  )
}
