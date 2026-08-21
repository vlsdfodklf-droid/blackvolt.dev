import type { Locale } from '../config/pricing'

type LanguageSwitcherProps = {
  locale: Locale
  onChange: (locale: Locale) => void
  label: string
}

export function LanguageSwitcher({ locale, onChange, label }: LanguageSwitcherProps) {
  return (
    <div className="language-switcher" role="group" aria-label={label}>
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
