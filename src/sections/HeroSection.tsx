import { ArrowIcon } from '../components/ArrowIcon'
import { getPrice, type Locale, type PricingKey } from '../config/pricing'
import type { Translation } from '../i18n/translations'

const heroPrices: PricingKey[] = ['landingPage', 'telegramBasic', 'metaSetup']

export function HeroSection({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <section className="hero" id="top">
      <div className="container hero-layout">
        <div className="hero-copy reveal">
          <p className="eyebrow eyebrow--light"><span aria-hidden="true" />{t.hero.eyebrow}</p>
          <h1>{t.hero.title}</h1>
          <p className="hero-text">{t.hero.text}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#contact">{t.hero.primary}<ArrowIcon /></a>
            <a className="button button--ghost" href="#packages">{t.hero.secondary}<ArrowIcon /></a>
          </div>
          <p className="hero-note">{t.hero.note.map((label, index) => `${label} ${getPrice(heroPrices[index], locale)}`).join(' • ')}</p>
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
