import { ArrowIcon } from '../components/ArrowIcon'
import { siteConfig } from '../config/site'
import type { Translation } from '../i18n/translations'
import desktopHome from '../assets/portfolio/andrew-stone/desktop-homepage.jpg'
import desktopHome480 from '../assets/portfolio/andrew-stone/desktop-homepage-480.webp'
import desktopHome800 from '../assets/portfolio/andrew-stone/desktop-homepage-800.webp'
import desktopHome1200 from '../assets/portfolio/andrew-stone/desktop-homepage-1200.webp'
import mobileHome from '../assets/portfolio/andrew-stone/mobile-homepage.jpg'
import mobileHome250 from '../assets/portfolio/andrew-stone/mobile-homepage-250.webp'
import mobileHome390 from '../assets/portfolio/andrew-stone/mobile-homepage-390.webp'

export function CaseStudySection({ t }: { t: Translation }) {
  return (
    <section className="section case-section" id="portfolio">
      <div className="container case-layout">
        <div className="case-copy reveal">
          <p className="eyebrow eyebrow--light"><span aria-hidden="true" />{t.caseStudy.eyebrow}</p>
          <h2>{t.caseStudy.title}</h2>
          <p className="case-intro">{t.caseStudy.intro}</p>
          <div className="case-detail">
            <span>{t.caseStudy.taskLabel}</span>
            <p>{t.caseStudy.task}</p>
          </div>
          <div className="case-detail">
            <span>{t.caseStudy.approachLabel}</span>
            <p>{t.caseStudy.approach}</p>
          </div>
          <div className="case-detail">
            <span>{t.caseStudy.doneLabel}</span>
            <ul className="check-list">{t.caseStudy.done.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <ul className="case-proof" aria-label={t.caseStudy.eyebrow}>
            {t.caseStudy.proof.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a className="button button--light case-link" href={siteConfig.portfolio.andrewStone.url} target="_blank" rel="noreferrer">{t.caseStudy.link}<ArrowIcon /></a>
        </div>
        <div className="case-media reveal reveal--delay">
          <figure className="portfolio-desktop-frame">
            <picture>
              <source
                type="image/webp"
                srcSet={`${desktopHome480} 480w, ${desktopHome800} 800w, ${desktopHome1200} 1200w`}
                sizes="(max-width: 800px) calc(100vw - 34px), (max-width: 1440px) 55vw, 760px"
              />
              <img src={desktopHome} alt={t.caseStudy.imageAlt} width="1440" height="900" loading="lazy" decoding="async" />
            </picture>
          </figure>
          <figure className="portfolio-mobile-frame">
            <picture>
              <source type="image/webp" srcSet={`${mobileHome250} 250w, ${mobileHome390} 390w`} sizes="(max-width: 800px) 250px, 18vw" />
              <img src={mobileHome} alt="" width="390" height="844" loading="lazy" decoding="async" aria-hidden="true" />
            </picture>
          </figure>
        </div>
      </div>
    </section>
  )
}
