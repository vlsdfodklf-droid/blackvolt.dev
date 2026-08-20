import { ArrowIcon } from './ArrowIcon'
import { Logo } from './Logo'
import { siteConfig } from '../config/site'
import type { Translation } from '../i18n/translations'

export function Footer({ t }: { t: Translation }) {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div><Logo compact /><p>{t.footer.line}</p></div>
        <a href="#top">{t.footer.top}<ArrowIcon direction="up" /></a>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {siteConfig.name}. {t.footer.rights}</span>
        <span>{siteConfig.descriptor}</span>
      </div>
    </footer>
  )
}
