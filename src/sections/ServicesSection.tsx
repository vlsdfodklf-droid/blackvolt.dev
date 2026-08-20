import type { Locale } from '../config/pricing'
import { getPrice } from '../config/pricing'
import { serviceCategories } from '../config/services'
import type { Translation } from '../i18n/translations'
import { SectionHeading } from '../components/SectionHeading'

type ServicesSectionProps = { locale: Locale; t: Translation }

export function ServicesSection({ locale, t }: ServicesSectionProps) {
  return (
    <section className="section section--dark services-section" id="services">
      <div className="container">
        <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} text={t.services.text} inverse />
        <div className="service-categories">
          {serviceCategories.map((category) => (
            <article className="service-category reveal" key={category.id} id={category.id}>
              <header className="category-header">
                <span>{category.index}</span>
                <div><h3>{category.title[locale]}</h3><p>{category.intro[locale]}</p></div>
              </header>
              <div className="service-list">
                {category.services.map((service) => (
                  <details className="service-item" key={service.id}>
                    <summary>
                      <span className="service-name">{service.title[locale]}</span>
                      <span className="service-price">{getPrice(service.price, locale)}</span>
                      <span className="details-toggle" aria-hidden="true"><i /><i /></span>
                    </summary>
                    <div className="service-detail">
                      <div className="service-facts">
                        <div><span>{t.services.what}</span><p>{service.what[locale]}</p></div>
                        <div><span>{t.services.how}</span><p>{service.how[locale]}</p></div>
                        <div><span>{t.services.outcome}</span><p>{service.outcome[locale]}</p></div>
                        <div><span>{t.services.fit}</span><p>{service.fit[locale]}</p></div>
                      </div>
                      <div className="service-includes">
                        <span>{t.services.includes}</span>
                        <ul>{service.includes.map((item) => <li key={item[locale]}>{item[locale]}</li>)}</ul>
                      </div>
                      {service.extraPrice && <p className="service-extra">{t.services.support}: <strong>{getPrice(service.extraPrice, locale)}</strong></p>}
                      {service.note && <p className="service-note">{service.note[locale]}</p>}
                    </div>
                  </details>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
