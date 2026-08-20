import { getPrice, type Locale, type PricingKey } from '../config/pricing'
import type { Translation } from '../i18n/translations'

const priceKeys: PricingKey[][] = [
  ['metaSetup', 'metaLaunch', 'metaManagement'],
  ['googleAdsSetup', 'googleAdsManagement'],
]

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
          {t.ads.channels.map((channel, index) => (
            <article className="ad-card reveal" key={channel.name}>
              <div className="ad-card-title"><div><span>0{index + 1}</span><h3>{channel.name}</h3></div><b>{channel.platform}</b></div>
              <div className="card-copy"><span>{t.ads.suitable}</span><p>{channel.suitableText}</p></div>
              <dl>{channel.prices.map((label, priceIndex) => <div key={label}><dt>{label}</dt><dd>{getPrice(priceKeys[index][priceIndex], locale)}</dd></div>)}</dl>
            </article>
          ))}
        </div>
        <div className="ads-result reveal"><div><strong>{t.ads.see}</strong><ul className="check-list">{t.ads.points.map((point) => <li key={point}>{point}</li>)}</ul></div><p>{t.ads.note}</p></div>
      </div>
    </section>
  )
}
