import type { Translation } from '../i18n/translations'

export function JourneySection({ t }: { t: Translation }) {
  return (
    <section className="section journey-section" id="journey">
      <div className="container">
        <header className="section-head section-head--compact reveal">
          <p className="eyebrow eyebrow--light"><span aria-hidden="true" />{t.journey.eyebrow}</p>
          <div><h2>{t.journey.title}</h2></div>
        </header>
        <ol className="journey-flow reveal">
          {t.journey.steps.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{step.title}</strong><p>{step.text}</p></div></li>)}
        </ol>
        <p className="journey-note reveal">{t.journey.note}</p>
      </div>
    </section>
  )
}
