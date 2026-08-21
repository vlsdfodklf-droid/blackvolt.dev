import { AnimatedBackground } from 'animated-backgrounds'
import { useReducedMotion } from 'motion/react'
import { ArrowIcon } from '../components/ArrowIcon'
import type { Locale } from '../config/pricing'
import type { Translation } from '../i18n/translations'

export function HeroSection({ t }: { locale: Locale; t: Translation }) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero" id="top">
      <div className="hero-storm" aria-hidden="true">
        {!reduceMotion && (
          <AnimatedBackground
            animationName="electricStorm"
            theme="presentation"
            fps={10}
            adaptivePerformance
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.34, pointerEvents: 'none' }}
          />
        )}
      </div>
      <div className="container hero-layout">
        <div className="hero-copy reveal">
          <p className="eyebrow eyebrow--light"><span aria-hidden="true" />{t.hero.eyebrow}</p>
          <h1>{t.hero.title}</h1>
          <p className="hero-text">{t.hero.text}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#contact">{t.hero.primary}<ArrowIcon /></a>
            <a className="button button--ghost" href="#portfolio">{t.hero.secondary}<ArrowIcon /></a>
          </div>
          <ul className="hero-note">{t.hero.note.map((label) => <li key={label}>{label}</li>)}</ul>
        </div>
        <div className="hero-flow-panel reveal reveal--delay" aria-label={t.hero.flowLabel}>
          <div className="hero-flow-head"><span>01</span><strong>{t.hero.flowLabel}</strong></div>
          <ol className="hero-flow">
            {t.hero.flow.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong></li>)}
          </ol>
        </div>
      </div>
    </section>
  )
}
