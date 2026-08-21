import type { Translation } from '../i18n/translations'

export function FaqSection({ t }: { t: Translation }) {
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <header className="faq-heading reveal">
          <p className="eyebrow"><span aria-hidden="true" />{t.faq.eyebrow}</p>
          <h2>{t.faq.title}</h2>
          <p>{t.faq.text}</p>
        </header>
        <div className="faq-list">
          {t.faq.items.map(([question, answer], index) => (
            <details className="faq-item reveal" key={question} open={index === 0}>
              <summary><span>{String(index + 1).padStart(2, '0')}</span><strong>{question}</strong><i aria-hidden="true">+</i></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
