import { useEffect, useState } from 'react'
import { animate, inView } from 'motion'
import { motion } from 'motion/react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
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
import { ExtrasSection } from './sections/ExtrasSection'
import { TermsSection } from './sections/TermsSection'

const initialLocale = (): Locale => {
  const saved = localStorage.getItem('blackvolt-language')
  return saved === 'en' || saved === 'ru' ? saved : 'ru'
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const [showMobileCta, setShowMobileCta] = useState(false)
  const t = getTranslation(locale)
  const isKnownPath = ['/', '/index.html'].includes(window.location.pathname)

  useEffect(() => {
    const updateMobileCta = () => setShowMobileCta(window.scrollY > window.innerHeight * 0.8)
    updateMobileCta()
    window.addEventListener('scroll', updateMobileCta, { passive: true })
    return () => window.removeEventListener('scroll', updateMobileCta)
  }, [])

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
      <Header locale={locale} onLocaleChange={setLocale} t={t} />
      <ScrollProgress />
      <main id="main">
        <HeroSection locale={locale} t={t} />
        <CaseStudySection t={t} />
        <ServicesSection locale={locale} t={t} />
        <JourneySection t={t} />
        <WebsitesSection locale={locale} t={t} />
        <AutomationSection locale={locale} t={t} />
        <AdsSection locale={locale} t={t} />
        <PackagesSection locale={locale} t={t} />
        <ExtrasSection locale={locale} t={t} />
        <ProcessSection t={t} />
        <TermsSection t={t} />
        <WhySection t={t} />
        <FaqSection t={t} />
        <ContactSection locale={locale} t={t} />
      </main>
      <motion.a
        className="mobile-sticky-cta"
        href="#contact"
        initial={false}
        animate={showMobileCta ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: showMobileCta ? 'auto' : 'none' }}
      >
        {t.nav.cta}
      </motion.a>
      <Footer t={t} />
    </>
  )
}
