import { useEffect, useState } from 'react'
import { ArrowIcon } from '../components/ArrowIcon'
import { getPrice, type Locale, type PricingKey } from '../config/pricing'
import type { Translation } from '../i18n/translations'

const packageIndexes = [0, 1, 4] as const
const prices: PricingKey[] = ['packageStart', 'packageBusiness', 'packageFull']

export function PackagesSection({ locale, t }: { locale: Locale; t: Translation }) {
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia('(min-width: 801px)').matches)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 801px)')
    const updateLayout = () => setIsDesktop(media.matches)

    media.addEventListener('change', updateLayout)
    return () => media.removeEventListener('change', updateLayout)
  }, [])

  return (
    <section className="section packages-section" id="packages">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow"><span aria-hidden="true" />{t.packages.eyebrow}</p>
          <div><h2>{t.packages.title}</h2><p>{t.packages.text}</p></div>
        </header>
        <div className="packages-grid">
          {packageIndexes.map((cardIndex, index) => {
            const card = t.packages.cards[cardIndex]
            return (
            <details className={`package-card reveal${index === 1 ? ' package-card--featured' : ''}`} key={card.name} open={isDesktop}>
              <summary>
                <span className="card-index">0{index + 1}</span>
                {index === 1 && <span className="package-recommended">{t.packages.recommended}</span>}
                <h3>{card.name}</h3><strong className="display-price">{getPrice(prices[index], locale)}</strong>
                <p><b>{t.packages.forLabel}:</b> {card.forText}</p><i aria-hidden="true">+</i>
              </summary>
              <div className="package-body">
                <span className="mini-label">{t.packages.receive}</span>
                <ul className="check-list">{card.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <div className="outcome-box"><span>{t.packages.after}</span><p>{card.afterText}</p></div>
                <p className={`package-timeline${'timelineText' in card && card.timelineText ? '' : ' package-timeline--empty'}`}>
                  {'timelineText' in card && card.timelineText
                    ? <><b>{t.packages.timeline}:</b> {card.timelineText}</>
                    : <span aria-hidden="true">&nbsp;</span>}
                </p>
                <a className="card-link" href="#contact">{t.packages.discuss}<ArrowIcon /></a>
              </div>
            </details>
            )
          })}
        </div>
      </div>
    </section>
  )
}
