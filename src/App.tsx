import { useEffect, useState } from 'react'
import { animate, inView } from 'motion'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { PageCodeField } from './components/PageCodeField'
import { ScrollProgress } from './components/ScrollProgress'
import type { Locale } from './config/pricing'
import { getTranslation } from './i18n/translations'
import { NotFound } from './pages/NotFound'
import { CaseStudySection } from './sections/CaseStudySection'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { FaqSection } from './sections/FaqSection'
import { PackagesSection } from './sections/PackagesSection'
import { ProcessSection } from './sections/ProcessSection'
import { ServicesSection } from './sections/ServicesSection'
import { JourneySection } from './sections/SystemSection'
import { WhySection } from './sections/WhySection'
import { WebsitesSection } from './sections/WebsitesSection'
import { AutomationSection } from './sections/AutomationSection'
import { AdsSection } from './sections/AdsSection'
import { ServiceGuideSection } from './sections/ServiceGuideSection'
import { TermsSection } from './sections/TermsSection'

const initialLocale = (): Locale => {
  const saved = localStorage.getItem('blackvolt-language')
  return saved === 'en' || saved === 'ru' ? saved : 'ru'
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const t = getTranslation(locale)
  const isKnownPath = ['/', '/index.html'].includes(window.location.pathname)

  useEffect(() => {
    if (!isKnownPath) return

    let frame = 0
    const scrollToHash = () => {
      const rawHash = window.location.hash.slice(1)
      if (!rawHash) return

      let id = rawHash
      try { id = decodeURIComponent(rawHash) } catch { /* Keep the literal hash when it is malformed. */ }

      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (!target) return
        if (target instanceof HTMLDetailsElement) target.open = true
        const root = document.documentElement
        const previousBehavior = root.style.scrollBehavior
        root.style.scrollBehavior = 'auto'
        target.scrollIntoView({ block: 'start' })
        root.style.scrollBehavior = previousBehavior
      })
    }

    scrollToHash()
    window.addEventListener('hashchange', scrollToHash)
    window.addEventListener('popstate', scrollToHash)
    window.addEventListener('pageshow', scrollToHash)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', scrollToHash)
      window.removeEventListener('popstate', scrollToHash)
      window.removeEventListener('pageshow', scrollToHash)
    }
  }, [isKnownPath])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = t.meta.title
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', t.meta.description)
    localStorage.setItem('blackvolt-language', locale)
  }, [locale, t.meta.description, t.meta.title])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (reduced) {
      elements.forEach((element) => {
        element.style.opacity = '1'
        element.style.transform = 'none'
      })
      return
    }

    const stopObservers = elements.map((element) => inView(element, () => {
      animate(element, { opacity: 1, transform: 'translateY(0px)' }, {
        duration: 0.62,
        delay: element.classList.contains('reveal--delay') ? 0.12 : 0,
        ease: [0.22, 1, 0.36, 1],
      })
    }, { amount: 0.08 }))

    return () => stopObservers.forEach((stop) => stop())
  }, [locale])

  if (!isKnownPath) return <NotFound t={t} />

  return (
    <>
      <a className="skip-link" href="#main">{t.a11y.skip}</a>
      <Header locale={locale} onLocaleChange={setLocale} t={t} />
      <ScrollProgress />
      <PageCodeField />
      <main id="main">
        <HeroSection locale={locale} t={t} />
        <CaseStudySection t={t} />
        <ServicesSection locale={locale} t={t} />
        <JourneySection t={t} />
        <WebsitesSection locale={locale} t={t} />
        <AutomationSection locale={locale} t={t} />
        <AdsSection locale={locale} t={t} />
        <ServiceGuideSection locale={locale} t={t} />
        <PackagesSection locale={locale} t={t} />
        <ProcessSection t={t} />
        <TermsSection t={t} />
        <WhySection t={t} />
        <FaqSection t={t} />
        <ContactSection locale={locale} t={t} />
      </main>
      <Footer t={t} />
    </>
  )
}
