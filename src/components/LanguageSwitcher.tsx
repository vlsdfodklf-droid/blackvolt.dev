import type { Locale } from '../config/pricing'

type LanguageSwitcherProps = {
  locale: Locale
  onChange: (locale: Locale) => void
}

export function LanguageSwitcher({ locale, onChange }: LanguageSwitcherProps) {
  return (
    <div className="language-switcher" aria-label="Language">
      {(['ru', 'en'] as const).map((language) => (
        <button
          type="button"
          key={language}
          className={locale === language ? 'is-active' : ''}
          aria-pressed={locale === language}
          onClick={() => onChange(language)}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
