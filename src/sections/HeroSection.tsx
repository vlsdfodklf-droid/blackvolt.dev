import type { Translation } from '../i18n/translations'
import type { Locale } from '../config/pricing'
import { getPrice } from '../config/pricing'
import { ArrowIcon } from '../components/ArrowIcon'
import { Logo } from '../components/Logo'

export function HeroSection({ locale, t }: { locale: Locale; t: Translation }) {
  const stats = [[t.hero.statA, t.hero.statAText], [getPrice('landingPage', locale), t.hero.statBText], [t.hero.statC, t.hero.statCText]]
  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-pulse hero-pulse--one" aria-hidden="true" />
      <div className="hero-pulse hero-pulse--two" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy reveal">
          <p className="hero-code">BV / 001</p>
          <p className="eyebrow eyebrow--light"><span aria-hidden="true" />{t.hero.eyebrow}</p>
          <h1>{t.hero.titleA}<br /><span>{t.hero.titleB}</span></h1>
          <p className="hero-text">{t.hero.text}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#contact">{t.hero.primary}<ArrowIcon /></a>
            <a className="button button--ghost" href="#services">{t.hero.secondary}<ArrowIcon direction="down" /></a>
          </div>
          <p className="hero-note"><span aria-hidden="true" />{t.hero.note}</p>
        </div>
        <div className="hero-visual reveal reveal--delay">
          <div className="hero-logo-panel">
            <span className="panel-index">BLACKVOLT / DIGITAL SYSTEMS</span>
            <Logo />
            <div className="panel-meta"><span>BUILD.</span><span>AUTOMATE.</span><span>GROW.</span></div>
          </div>
          <div className="signal-line" aria-hidden="true"><span /></div>
        </div>
      </div>
      <div className="container hero-stats reveal">
        {stats.map(([value, label]) => <div className="hero-stat" key={value}><strong>{value}</strong><span>{label}</span></div>)}
      </div>
    </section>
  )
}
