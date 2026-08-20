import { useEffect, useState } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import type { Locale } from './config/pricing'
import { getTranslation } from './i18n/translations'
import { NotFound } from './pages/NotFound'
import { CaseStudySection } from './sections/CaseStudySection'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { FounderSection } from './sections/MetricsFounderSection'
import { PackagesSection } from './sections/PackagesSection'
import { ProcessSection } from './sections/ProcessSection'
import { ServicesSection } from './sections/ServicesSection'
import { JourneySection } from './sections/SystemSection'
import { WhySection } from './sections/WhySection'
import { WebsitesSection } from './sections/WebsitesSection'
import { AutomationSection } from './sections/AutomationSection'
import { AdsSection } from './sections/AdsSection'
import { ExtrasSection } from './sections/ExtrasSection'

const initialLocale = (): Locale => {
  const saved = localStorage.getItem('blackvolt-language')
  return saved === 'en' || saved === 'ru' ? saved : 'ru'
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const t = getTranslation(locale)
  const isKnownPath = ['/', '/index.html'].includes(window.location.pathname)

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = t.meta.title
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', t.meta.description)
    localStorage.setItem('blackvolt-language', locale)
  }, [locale, t.meta.description, t.meta.title])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elements = document.querySelectorAll<HTMLElement>('.reveal')
    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [locale])

  if (!isKnownPath) return <NotFound t={t} />

  return (
    <>
      <Header locale={locale} onLocaleChange={setLocale} t={t} />
      <main id="main">
        <HeroSection locale={locale} t={t} />
        <ServicesSection locale={locale} t={t} />
        <JourneySection t={t} />
        <WebsitesSection locale={locale} t={t} />
        <AutomationSection locale={locale} t={t} />
        <AdsSection locale={locale} t={t} />
        <CaseStudySection t={t} />
        <PackagesSection locale={locale} t={t} />
        <ExtrasSection locale={locale} t={t} />
        <ProcessSection t={t} />
        <WhySection t={t} />
        <FounderSection t={t} />
        <ContactSection locale={locale} t={t} />
      </main>
      <a className="mobile-sticky-cta" href="#contact">{t.nav.cta}</a>
      <Footer t={t} />
    </>
  )
}
