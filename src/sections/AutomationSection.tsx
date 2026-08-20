import { getPrice, type Locale, type PricingKey } from '../config/pricing'
import type { Translation } from '../i18n/translations'

const prices: PricingKey[] = ['telegramBasic', 'whatsappAutomation', 'aiFaq']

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
            {t.automation.options.map((option, index) => (
              <details className="automation-option" key={option.name}>
                <summary><div><strong>{option.name}</strong><span>{getPrice(prices[index], locale)}</span></div><i aria-hidden="true">+</i></summary>
                <p>{option.detail}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
