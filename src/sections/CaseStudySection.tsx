import { ArrowIcon } from '../components/ArrowIcon'
import { siteConfig } from '../config/site'
import type { Translation } from '../i18n/translations'
import desktopHome from '../assets/portfolio/andrew-stone/desktop-homepage.jpg'
import desktopGallery from '../assets/portfolio/andrew-stone/desktop-gallery.jpg'
import mobileHome from '../assets/portfolio/andrew-stone/mobile-homepage.jpg'

export function CaseStudySection({ t }: { t: Translation }) {
  return (
    <section className="section case-section" id="portfolio">
      <div className="container">
        <header className="case-heading reveal">
          <div><p className="eyebrow eyebrow--light"><span aria-hidden="true" />{t.caseStudy.eyebrow}</p><h2>{t.caseStudy.title}</h2><p>{t.caseStudy.type}</p></div>
          <a className="button button--light" href={siteConfig.portfolio.andrewStone.url} target="_blank" rel="noreferrer">{t.caseStudy.link}<ArrowIcon /></a>
        </header>
        <div className="portfolio-visual reveal">
          <img className="portfolio-desktop" src={desktopHome} alt={t.caseStudy.imageAlt} width="1440" height="900" loading="lazy" />
          <img className="portfolio-gallery" src={desktopGallery} alt="" width="1200" height="1200" loading="lazy" aria-hidden="true" />
          <img className="portfolio-mobile" src={mobileHome} alt="" width="390" height="844" loading="lazy" aria-hidden="true" />
        </div>
        <div className="case-facts reveal">
          <div><span>{t.caseStudy.taskLabel}</span><p>{t.caseStudy.task}</p></div>
          <div><span>{t.caseStudy.doneLabel}</span><ul className="check-list">{t.caseStudy.done.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
      </div>
    </section>
  )
}
