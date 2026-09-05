import type { Translation } from '../i18n/translations'

export function ProcessSection({ t }: { t: Translation }) {
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <header className="section-head section-head--compact reveal"><p className="eyebrow eyebrow--light"><span aria-hidden="true" />{t.process.eyebrow}</p><div><h2>{t.process.title}</h2></div></header>
        <ol className="process-grid reveal">{t.process.steps.map((step, index) => <li key={step.title}><span>0{index + 1}</span><div><strong>{step.title}</strong><p>{step.text}</p></div></li>)}</ol>
        <div className="process-start reveal"><strong>{t.process.start}</strong><ul className="check-list">{t.process.startPoints.map((point) => <li key={point}>{point}</li>)}</ul></div>
      </div>
    </section>
  )
}
