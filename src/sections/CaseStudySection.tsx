import { ArrowIcon } from '../components/ArrowIcon'
import { SectionHeading } from '../components/SectionHeading'
import { siteConfig } from '../config/site'
import type { Translation } from '../i18n/translations'

export function CaseStudySection({ t }: { t: Translation }) {
  return (
    <section className="section case-section" id="work">
      <div className="container">
        <SectionHeading eyebrow={t.caseStudy.eyebrow} title={t.caseStudy.title} />
        <article className="case-card reveal">
          <div className="case-visual" aria-hidden="true">
            <div className="case-blueprint">
              <span className="blueprint-label">PROJECT / AS-001</span>
              <div className="blueprint-building"><i /><i /><i /><i /></div>
              <div className="blueprint-axis blueprint-axis--x" /><div className="blueprint-axis blueprint-axis--y" />
              <span className="blueprint-scale">SCALE 1:100</span>
            </div>
          </div>
          <div className="case-content">
            <p className="case-type">{t.caseStudy.type}</p>
            <div className="case-block"><span>{t.caseStudy.taskLabel}</span><p>{t.caseStudy.task}</p></div>
            <div className="case-block"><span>{t.caseStudy.doneLabel}</span><ul>{t.caseStudy.done.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <p className="case-note">{t.caseStudy.note}</p>
            <a className="text-link" href={siteConfig.portfolio.andrewStone.url} target="_blank" rel="noreferrer">{t.caseStudy.link}<ArrowIcon /></a>
          </div>
        </article>
      </div>
    </section>
  )
}
