import type { Locale } from '../config/pricing'
import { getPrice } from '../config/pricing'
import { packages } from '../config/services'
import type { Translation } from '../i18n/translations'
import { ArrowIcon } from '../components/ArrowIcon'
import { SectionHeading } from '../components/SectionHeading'

export function PackagesSection({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <section className="section packages-section" id="packages">
      <div className="container">
        <SectionHeading eyebrow={t.packages.eyebrow} title={t.packages.title} text={t.packages.text} />
        <div className="packages-grid">
          {packages.map((item, index) => (
            <article className={`package-card reveal${item.featured ? ' package-card--featured' : ''}`} key={item.id}>
              <div className="package-topline"><span>{String(index + 1).padStart(2, '0')} / 05</span>{item.featured && <strong>{t.packages.popular}</strong>}</div>
              <h3>{item.name}</h3>
              <p className="package-description">{item.description[locale]}</p>
              <p className="package-price">{getPrice(item.price, locale)}</p>
              <span className="package-included">{t.packages.included}</span>
              <ul>{item.features.map((feature) => <li key={feature[locale]}>{feature[locale]}</li>)}</ul>
              {item.note && <p className="package-note">{item.note[locale]}</p>}
              <a href="#contact">{t.packages.discuss}<ArrowIcon /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
