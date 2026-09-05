import { ArrowIcon } from '../components/ArrowIcon'
import { getPrice, type Locale, type PricingKey } from '../config/pricing'
import type { Translation } from '../i18n/translations'

const prices: PricingKey[] = ['landingPage', 'telegramBasic', 'metaSetup']
const links = ['#websites', '#automation', '#ads']

export function ServicesSection({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <section className="section needs-section" id="needs">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow"><span aria-hidden="true" />{t.needs.eyebrow}</p>
          <div><h2>{t.needs.title}</h2><p>{t.needs.text}</p></div>
        </header>
        <div className="needs-grid">
          {t.needs.cards.map((card, index) => (
            <article className="need-card reveal" key={card.title}>
              <div className="card-index">0{index + 1}</div>
              <div className="need-card-head"><h3>{card.title}</h3><strong>{getPrice(prices[index], locale)}</strong></div>
              <p>{card.description}</p>
              <span className="mini-label">{t.needs.result}</span>
              <ul className="check-list">{card.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <a className="card-link" href={links[index]}>{card.cta}<ArrowIcon /></a>
            </article>
          ))}
        </div>
        <div className="needs-guide reveal">
          <div>
            <strong>{t.needs.guideTitle}</strong>
            <p>{t.needs.guideText}</p>
          </div>
          <a className="button button--primary" href="#service-guide">
            {t.needs.guideCta}
            <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  )
}
