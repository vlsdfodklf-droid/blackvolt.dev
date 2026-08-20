import { SectionHeading } from '../components/SectionHeading'
import type { Translation } from '../i18n/translations'

export function ProcessSection({ t }: { t: Translation }) {
  return (
    <section className="section section--graphite process-section" id="process">
      <div className="container">
        <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} text={t.process.text} inverse />
        <ol className="process-grid">
          {t.process.steps.map(([title, text], index) => (
            <li className="process-step reveal" key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
