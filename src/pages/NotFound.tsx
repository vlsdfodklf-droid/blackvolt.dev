import { ArrowIcon } from '../components/ArrowIcon'
import type { Translation } from '../i18n/translations'

export function NotFound({ t }: { t: Translation }) {
  return (
    <main className="not-found">
      <div className="not-found-grid" aria-hidden="true" />
      <div className="not-found-content">
        <span>{t.notFound.code}</span><h1>{t.notFound.title}</h1><p>{t.notFound.text}</p>
        <a className="button button--primary" href="/">{t.notFound.action}<ArrowIcon /></a>
      </div>
    </main>
  )
}
