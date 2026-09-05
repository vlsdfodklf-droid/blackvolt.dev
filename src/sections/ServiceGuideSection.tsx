import { ArrowIcon } from '../components/ArrowIcon'
import { getPrice, type Locale } from '../config/pricing'
import { serviceCategories } from '../config/services'
import { siteConfig } from '../config/site'
import type { Translation } from '../i18n/translations'

type ServiceGuideSectionProps = {
  locale: Locale
  t: Translation
}

export function ServiceGuideSection({ locale, t }: ServiceGuideSectionProps) {
  const guide = t.serviceGuide

  return (
    <section className="section service-guide-section" id="service-guide">
      <div className="container service-guide-content">
        <header className="section-heading service-guide-heading reveal">
          <p className="eyebrow">{guide.eyebrow}</p>
          <h2>{guide.title}</h2>
          <p>{guide.text}</p>
        </header>

        <aside className="service-guide-contact reveal" aria-labelledby="service-guide-contact-title">
          <div>
            <h3 id="service-guide-contact-title">{guide.contactTitle}</h3>
            <p>{guide.contactText}</p>
            <small>{guide.callNote}</small>
          </div>
          <div className="service-guide-contact__actions">
            <a
              className="button button--primary"
              href={siteConfig.contacts.whatsapp.url}
              target="_blank"
              rel="noreferrer"
            >
              {guide.whatsapp}
              <ArrowIcon />
            </a>
            <a
              className="button button--secondary button--on-light"
              href={siteConfig.contacts.telegram.url}
              target="_blank"
              rel="noreferrer"
            >
              {guide.telegram}
              <ArrowIcon />
            </a>
          </div>
        </aside>

        <div className="service-glossary reveal" aria-labelledby="service-glossary-title">
          <h3 id="service-glossary-title">{guide.glossaryTitle}</h3>
          <div className="service-glossary__grid">
            {guide.glossary.map((item) => (
              <article key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <nav className="service-guide-nav reveal" aria-label={guide.navLabel}>
          <strong>{guide.navLabel}</strong>
          <div>
            {serviceCategories.map((category) => (
              <a key={category.id} href={`#service-category-${category.id}`}>
                {category.title[locale]}
              </a>
            ))}
          </div>
        </nav>

        <div className="service-guide-categories">
          {serviceCategories.map((category, categoryIndex) => (
            <section
              className="service-guide-category reveal"
              id={`service-category-${category.id}`}
              key={category.id}
            >
              <header className="service-guide-category__heading">
                <span>{String(categoryIndex + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{category.title[locale]}</h3>
                  <p>{category.intro[locale]}</p>
                </div>
              </header>

              <div className="service-guide-category__client-note">
                <strong>{guide.labels.fromYou}</strong>
                <p>{guide.clientNeeds[categoryIndex]}</p>
              </div>

              <div className="service-guide-list">
                {category.services.map((service, serviceIndex) => (
                  <details
                    className="guide-service"
                    id={`guide-${service.id}`}
                    key={service.id}
                    open={categoryIndex === 0 && serviceIndex === 0}
                  >
                    <summary>
                      <span className="guide-service__summary-copy">
                        <small>{guide.fullPlan}</small>
                        <strong>{service.title[locale]}</strong>
                        <span>{service.what[locale]}</span>
                      </span>
                      <span className="guide-service__summary-meta">
                        <b>{getPrice(service.price, locale)}</b>
                        <span aria-hidden="true">+</span>
                      </span>
                    </summary>

                    <div className="guide-service__body">
                      <div className="guide-service__facts">
                        <div>
                          <strong>{guide.labels.fit}</strong>
                          <p>{service.fit[locale]}</p>
                        </div>
                        <div>
                          <strong>{guide.labels.how}</strong>
                          <p>{service.how[locale]}</p>
                        </div>
                      </div>

                      <div className="guide-service__includes">
                        <strong>{guide.labels.includes}</strong>
                        <ul>
                          {service.includes.map((item) => (
                            <li key={item[locale]}>{item[locale]}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="guide-service__outcome">
                        <strong>{guide.labels.outcome}</strong>
                        <p>{service.outcome[locale]}</p>
                      </div>

                      {service.note ? (
                        <p className="guide-service__note">
                          <strong>{guide.labels.note}</strong> {service.note[locale]}
                        </p>
                      ) : null}

                      <a className="guide-service__action" href="#contact">
                        {guide.action}
                        <ArrowIcon />
                      </a>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="service-guide-price-note reveal">{guide.priceNote}</p>
      </div>
    </section>
  )
}
