import { useEffect, useRef, useState } from 'react'
import type { Locale } from '../config/pricing'
import type { Translation } from '../i18n/translations'
import { ArrowIcon } from './ArrowIcon'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'

type HeaderProps = {
  locale: Locale
  onLocaleChange: (locale: Locale) => void
  t: Translation
}

export function Header({ locale, onLocaleChange, t }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const close = () => setOpen(false)
    const closeWithKeyboard = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    window.addEventListener('resize', close)
    window.addEventListener('keydown', closeWithKeyboard)
    return () => {
      window.removeEventListener('resize', close)
      window.removeEventListener('keydown', closeWithKeyboard)
    }
  }, [])

  const items = [
    ['needs', t.nav.services],
    ['packages', t.nav.packages],
    ['portfolio', t.nav.portfolio],
    ['process', t.nav.process],
    ['contact', t.nav.contact],
  ]

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label={t.a11y.home} onClick={() => setOpen(false)}>
          <Logo compact />
        </a>
        <button ref={toggleRef} type="button" className="menu-toggle" aria-label={open ? t.nav.close : t.nav.open} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen((current) => !current)}>
          <span /><span />
        </button>
        <nav id="main-navigation" className={`main-navigation${open ? ' is-open' : ''}`} aria-label={t.a11y.navigation}>
          <div className="nav-links">
            {items.map(([href, label]) => <a key={href} href={`#${href}`} onClick={() => setOpen(false)}>{label}</a>)}
          </div>
          <div className="nav-actions">
            <LanguageSwitcher locale={locale} onChange={onLocaleChange} label={t.a11y.language} />
            <a className="button button--small" href="#contact" onClick={() => setOpen(false)}>{t.nav.cta}<ArrowIcon /></a>
          </div>
        </nav>
      </div>
    </header>
  )
}
