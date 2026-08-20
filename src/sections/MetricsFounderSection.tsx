import { SectionHeading } from '../components/SectionHeading'
import type { Translation } from '../i18n/translations'

export function MetricsFounderSection({ t }: { t: Translation }) {
  return (
    <>
      <section className="section metrics-section">
        <div className="container metrics-layout">
          <SectionHeading eyebrow={t.metrics.eyebrow} title={t.metrics.title} text={t.metrics.text} inverse />
          <dl className="metrics-list">
            {t.metrics.items.map(([term, definition]) => <div key={term} className="reveal"><dt>{term}</dt><dd>{definition}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="section founder-section">
        <div className="container founder-layout">
          <div className="founder-ident reveal"><p className="eyebrow"><span aria-hidden="true" />{t.founder.eyebrow}</p><h2>{t.founder.name}</h2><span>{t.founder.role}</span></div>
          <div className="founder-copy reveal"><blockquote>{t.founder.statement}</blockquote><p>{t.founder.quote}</p></div>
        </div>
      </section>
    </>
  )
}
