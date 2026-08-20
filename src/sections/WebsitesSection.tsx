import { getPrice, type Locale, type PricingKey } from '../config/pricing'
import type { Translation } from '../i18n/translations'

const prices: PricingKey[] = ['landingPage', 'businessWebsite', 'premiumWebsite']

export function WebsitesSection({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <section className="section websites-section" id="websites">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow"><span aria-hidden="true" />{t.websites.eyebrow}</p>
          <div><h2>{t.websites.title}</h2><p>{t.websites.text}</p></div>
        </header>
        <div className="website-grid">
          {t.websites.cards.map((card, index) => (
            <article className={`website-card reveal${index === 1 ? ' website-card--featured' : ''}`} key={card.name}>
              <span className="card-index">0{index + 1}</span>
              <h3>{card.name}</h3><strong className="display-price">{getPrice(prices[index], locale)}</strong>
              <div className="card-copy"><span>{t.websites.forLabel}</span><p>{card.forText}</p></div>
              <div className="card-copy"><span>{t.websites.receive}</span><ul className="check-list">{card.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
              <div className="outcome-box"><span>{t.websites.after}</span><p>{card.afterText}</p></div>
            </article>
          ))}
        </div>
        <div className="ecommerce-strip reveal"><div><strong>{t.websites.ecommerce}</strong><span>{t.websites.ecommerceText}</span></div><b>{getPrice('ecommerce', locale)}</b></div>
      </div>
    </section>
  )
}
