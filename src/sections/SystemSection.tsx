import type { Translation } from '../i18n/translations'
import { SectionHeading } from '../components/SectionHeading'

export function SystemSection({ t }: { t: Translation }) {
  return (
    <section className="section system-section" id="system">
      <div className="container">
        <SectionHeading eyebrow={t.system.eyebrow} title={t.system.title} text={t.system.text} />
        <div className="system-layout">
          <ol className="system-flow" aria-label="Customer journey">
            {t.system.flow.map((step, index) => (
              <li key={step} className="reveal">
                <span className="flow-index">{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong>
                {index < t.system.flow.length - 1 && <span className="flow-connector" aria-hidden="true" />}
              </li>
            ))}
          </ol>
          <aside className="system-explanation reveal">
            <span className="technical-label">DATA FLOW / CUSTOMER JOURNEY</span>
            <h3>{t.system.explainTitle}</h3>
            <p>{t.system.explainText}</p>
            <div className="result-box"><span>{t.system.result}</span><p>{t.system.resultText}</p></div>
          </aside>
        </div>
      </div>
    </section>
  )
}
