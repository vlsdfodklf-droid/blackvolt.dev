import { getPrice, type Locale, type PricingKey } from '../config/pricing'
import { serviceCategories } from '../config/services'
import type { Translation } from '../i18n/translations'

const prices: PricingKey[] = ['telegramBasic', 'whatsappAutomation', 'aiFaq']
const serviceIds = ['telegram-basic', 'whatsapp-automation', 'ai-faq']
const allServices = serviceCategories.flatMap((category) => category.services)

export function AutomationSection({ locale, t }: { locale: Locale; t: Translation }) {
  return (
    <section className="section automation-section" id="automation">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow eyebrow--light"><span aria-hidden="true" />{t.automation.eyebrow}</p>
          <div><h2>{t.automation.title}</h2><p>{t.automation.text}</p></div>
        </header>
        <div className="automation-layout">
          <div className="conversation-flow reveal">
            <div className="conversation-step"><span>{t.automation.client}</span><strong>{t.automation.clientMessage}</strong></div>
            <div className="conversation-step conversation-step--system"><span>{t.automation.system}</span><div>{t.automation.questions.map((question) => <b key={question}>{question}</b>)}</div></div>
            <div className="conversation-step conversation-step--result"><span>{t.automation.owner}</span><strong>{t.automation.ownerMessage}</strong></div>
          </div>
          <div className="automation-options reveal">
            {t.automation.options.map((option, index) => {
              const service = allServices.find((item) => item.id === serviceIds[index])
              return (
              <details className="automation-option" key={option.name} open={index === 0}>
                <summary><div><strong>{option.name}</strong><span>{getPrice(prices[index], locale)}</span></div><i aria-hidden="true">+</i></summary>
                <div className="automation-option-body">
                  <p>{option.detail}</p>
                  {service ? (
                    <>
                      <dl>
                        <div><dt>{t.serviceGuide.labels.fit}</dt><dd>{service.fit[locale]}</dd></div>
                        <div><dt>{t.serviceGuide.labels.how}</dt><dd>{service.how[locale]}</dd></div>
                      </dl>
                      <div className="automation-option-includes">
                        <strong>{t.serviceGuide.labels.includes}</strong>
                        <ul className="check-list">{service.includes.map((item) => <li key={item[locale]}>{item[locale]}</li>)}</ul>
                      </div>
                      <p className="automation-option-outcome"><strong>{t.serviceGuide.labels.outcome}</strong>{service.outcome[locale]}</p>
                      <a className="detail-link" href={`#guide-${service.id}`}>{t.serviceGuide.open}<span aria-hidden="true">→</span></a>
                    </>
                  ) : null}
                </div>
              </details>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
