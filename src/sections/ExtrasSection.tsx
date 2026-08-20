import { getPrice, type Locale, type PricingKey } from '../config/pricing'
import type { Translation } from '../i18n/translations'

type PriceItem = { key: PricingKey; extra?: PricingKey }
const groupPrices: PriceItem[][] = [
  [{ key: 'googleBusiness' }, { key: 'googleBusinessFull' }, { key: 'basicSeo' }, { key: 'localSeo' }],
  [{ key: 'api' }, { key: 'crm' }, { key: 'analyticsSetup' }, { key: 'dashboardSetup', extra: 'dashboardSupport' }],
  [{ key: 'creativeOne' }, { key: 'creativeFive' }, { key: 'creativeTen' }, { key: 'supportBasic' }, { key: 'supportBusiness' }, { key: 'supportPremium' }],
  [{ key: 'digitalAudit' }, { key: 'technicalAudit' }],
]

export function ExtrasSection({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <section className="section extras-section" id="extras">
      <div className="container extras-layout">
        <header className="extras-heading reveal"><p className="eyebrow"><span aria-hidden="true" />{t.extras.eyebrow}</p><h2>{t.extras.title}</h2><p>{t.extras.text}</p></header>
        <div className="extras-list reveal">
          {t.extras.groups.map((group, groupIndex) => (
            <details className="extra-group" key={group.title}>
              <summary><strong>{group.title}</strong><span>{t.extras.open}</span><i aria-hidden="true">+</i></summary>
              <dl>{group.items.map((item, itemIndex) => { const price = groupPrices[groupIndex][itemIndex]; return <div key={item}><dt>{item}</dt><dd>{getPrice(price.key, locale)}{price.extra ? ` + ${getPrice(price.extra, locale)}` : ''}</dd></div> })}</dl>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
