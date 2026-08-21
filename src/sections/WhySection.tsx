import type { Translation } from '../i18n/translations'

export function WhySection({ t }: { t: Translation }) {
  return (
    <section className="section why-section" id="why">
      <div className="container">
        <header className="section-head reveal"><p className="eyebrow"><span aria-hidden="true" />{t.why.eyebrow}</p><div><h2>{t.why.title}</h2></div></header>
        <div className="why-grid">{t.why.items.map(([title, text], index) => <article className="why-card reveal" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>
  )
}
