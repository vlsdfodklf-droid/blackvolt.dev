import { SectionHeading } from '../components/SectionHeading'
import type { Translation } from '../i18n/translations'

export function WhySection({ t }: { t: Translation }) {
  return (
    <section className="section why-section">
      <div className="container">
        <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} />
        <div className="why-grid">
          {t.why.items.map(([title, text], index) => (
            <article className="why-card reveal" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </div>
    </section>
  )
}
