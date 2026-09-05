import { getPrice, type Locale, type PricingKey } from '../config/pricing'
import { serviceCategories } from '../config/services'
import type { Translation } from '../i18n/translations'

const priceKeys: PricingKey[][] = [
  ['metaSetup', 'metaManagement'],
  ['googleAdsSetup', 'googleAdsManagement'],
]
const serviceIds = ['meta-setup', 'google-ads-setup']
const allServices = serviceCategories.flatMap((category) => category.services)

export function AdsSection({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <section className="section ads-section" id="ads">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow"><span aria-hidden="true" />{t.ads.eyebrow}</p>
          <div><h2>{t.ads.title}</h2></div>
        </header>
        <div className="ads-flow reveal">{t.ads.flow.map((item, index) => <span key={item}><b>{item}</b>{index < t.ads.flow.length - 1 && <i aria-hidden="true">→</i>}</span>)}</div>
        <div className="ads-grid">
          {t.ads.channels.map((channel, index) => {
            const service = allServices.find((item) => item.id === serviceIds[index])
            return (
            <article className="ad-card reveal" key={channel.name}>
              <div className="ad-card-title"><div><span>0{index + 1}</span><h3>{channel.name}</h3></div><b>{channel.platform}</b></div>
              <div className="card-copy"><span>{t.ads.suitable}</span><p>{channel.suitableText}</p></div>
              <dl>{channel.prices.map((label, priceIndex) => <div key={label}><dt>{label}</dt><dd>{getPrice(priceKeys[index][priceIndex], locale)}</dd></div>)}</dl>
              {service ? (
                <div className="ad-card-details">
                  <div><strong>{t.serviceGuide.labels.how}</strong><p>{service.how[locale]}</p></div>
                  <div><strong>{t.serviceGuide.labels.includes}</strong><ul className="check-list">{service.includes.map((item) => <li key={item[locale]}>{item[locale]}</li>)}</ul></div>
                  <div><strong>{t.serviceGuide.labels.outcome}</strong><p>{service.outcome[locale]}</p></div>
                  <a className="detail-link" href={`#guide-${service.id}`}>{t.serviceGuide.open}<span aria-hidden="true">→</span></a>
                </div>
              ) : null}
            </article>
            )
          })}
        </div>
        <div className="ads-result reveal"><div><strong>{t.ads.see}</strong><ul className="check-list">{t.ads.points.map((point) => <li key={point}>{point}</li>)}</ul></div><p>{t.ads.note}</p></div>
      </div>
    </section>
  )
}
