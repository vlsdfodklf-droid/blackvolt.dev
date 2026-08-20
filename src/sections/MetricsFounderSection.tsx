import type { Translation } from '../i18n/translations'

export function FounderSection({ t }: { t: Translation }) {
  return (
    <section className="section founder-section">
      <div className="container founder-layout reveal">
        <div><p className="eyebrow"><span aria-hidden="true" />{t.founder.eyebrow}</p><h2>{t.founder.name}</h2></div>
        <p>{t.founder.text}</p>
      </div>
    </section>
  )
}
