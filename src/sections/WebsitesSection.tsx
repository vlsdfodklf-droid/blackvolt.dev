import { getPrice, type Locale, type PricingKey } from '../config/pricing'
import { serviceCategories } from '../config/services'
import type { Translation } from '../i18n/translations'

const prices: PricingKey[] = ['landingPage', 'businessWebsite', 'premiumWebsite']
const serviceIds = ['landing', 'business-site', 'premium-site', 'ecommerce']
const ecommerceService = serviceCategories
  .find((category) => category.id === 'websites')
  ?.services.find((service) => service.id === 'ecommerce')

export function WebsitesSection({ locale, t }: { locale: Locale; t: Translation }) {
  const cards = [
    ...t.websites.cards.map((card, index) => ({ ...card, price: prices[index] })),
    ...(ecommerceService
      ? [{
          name: t.websites.ecommerce,
          forText: ecommerceService.fit[locale],
          points: [t.websites.ecommerceText, ...ecommerceService.includes.slice(2).map((point) => point[locale])],
          afterText: ecommerceService.outcome[locale],
          price: ecommerceService.price,
        }]
      : []),
  ]

  return (
    <section className="section websites-section" id="websites">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow"><span aria-hidden="true" />{t.websites.eyebrow}</p>
          <div><h2>{t.websites.title}</h2><p>{t.websites.text}</p></div>
        </header>
        <div className="website-grid">
          {cards.map((card, index) => (
            <article className="website-card reveal" key={card.name}>
              <span className="card-index">0{index + 1}</span>
              <div className="website-card-title"><h3>{card.name}</h3></div>
              <div className="website-card-price"><strong className="display-price">{getPrice(card.price, locale)}</strong></div>
              <div className="card-copy website-card-audience"><span>{t.websites.forLabel}</span><p>{card.forText}</p></div>
              <div className="card-copy website-card-benefits"><span>{t.websites.receive}</span><ul className="check-list">{card.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
              <div className="outcome-box website-card-result">
                <span>{t.websites.after}</span>
                <p>{card.afterText}</p>
                <a className="outcome-link" href={`#guide-${serviceIds[index]}`}>{t.serviceGuide.open}<b aria-hidden="true">→</b></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
