import type { Translation } from '../i18n/translations'

export function TermsSection({ t }: { t: Translation }) {
  return (
    <section className="section terms-section" id="terms">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow"><span aria-hidden="true" />{t.terms.eyebrow}</p>
          <div><h2>{t.terms.title}</h2><p>{t.terms.text}</p></div>
        </header>
        <ol className="terms-grid">
          {t.terms.items.map(([title, text], index) => (
            <li className="term-card reveal" key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
