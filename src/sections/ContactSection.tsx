import { useState, type FormEvent } from 'react'
import { ArrowIcon } from '../components/ArrowIcon'
import { budgetRanges, type Locale } from '../config/pricing'
import { siteConfig } from '../config/site'
import type { Translation } from '../i18n/translations'

export function ContactSection({ locale, t }: { locale: Locale; t: Translation }) {
  const [error, setError] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) { setError(t.contact.validation); return }
    const data = new FormData(form)
    const lines = [
      t.contact.messageTitle, '',
      `${t.contact.fields.name}: ${data.get('name')}`,
      `${t.contact.fields.need}: ${data.get('need')}`,
      `${t.contact.fields.contact}: ${data.get('contact')}`,
      `${t.contact.fields.business}: ${data.get('business') || '—'}`,
      `${t.contact.fields.budget}: ${data.get('budget') || '—'}`,
      `${t.contact.fields.comment}: ${data.get('comment') || '—'}`,
    ]
    setError('')
    window.open(`${siteConfig.contacts.whatsapp.url}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy reveal">
          <p className="eyebrow eyebrow--light"><span aria-hidden="true" />{t.contact.eyebrow}</p>
          <h2>{t.contact.title}</h2><p>{t.contact.text}</p>
          <a className="button button--primary contact-primary" href={siteConfig.contacts.whatsapp.url} target="_blank" rel="noreferrer">{t.contact.submit}<ArrowIcon /></a>
          <div className="direct-contacts">
            <span>{t.contact.direct}</span>
            <a href={siteConfig.contacts.whatsapp.url} target="_blank" rel="noreferrer"><small>WhatsApp</small>{siteConfig.contacts.whatsapp.display}<ArrowIcon /></a>
            <a href={siteConfig.contacts.telegram.url} target="_blank" rel="noreferrer"><small>Telegram</small>{siteConfig.contacts.telegram.display}<ArrowIcon /></a>
            <a href={siteConfig.url}><small>Website</small>{siteConfig.domain}<ArrowIcon /></a>
          </div>
        </div>
        <form className="contact-form reveal" onSubmit={submit} noValidate>
          <div className="form-head"><span>FORM / 001</span><h3>{t.contact.formTitle}</h3></div>
          <div className="form-grid">
            <label><span>{t.contact.fields.name} *</span><input name="name" type="text" autoComplete="name" placeholder={t.contact.placeholders.name} required /></label>
            <label><span>{t.contact.fields.contact} *</span><input name="contact" type="text" autoComplete="email" placeholder={t.contact.placeholders.contact} required /></label>
            <label><span>{t.contact.fields.need} *</span><select name="need" defaultValue="" required><option value="" disabled>{t.contact.select}</option>{t.contact.needs.map((option) => <option value={option} key={option}>{option}</option>)}</select></label>
            <label><span>{t.contact.fields.business}</span><input name="business" type="text" autoComplete="organization" placeholder={t.contact.placeholders.business} /></label>
            <label className="field-full"><span>{t.contact.fields.budget}</span><select name="budget" defaultValue=""><option value="">{t.contact.fields.budget}</option>{budgetRanges[locale].map((option) => <option value={option} key={option}>{option}</option>)}</select></label>
            <label className="field-full"><span>{t.contact.fields.comment}</span><textarea name="comment" rows={3} placeholder={t.contact.placeholders.comment} /></label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button--primary form-submit" type="submit">{t.contact.submit}<ArrowIcon /></button>
          <p className="form-privacy">{t.contact.privacy}</p>
        </form>
      </div>
    </section>
  )
}
