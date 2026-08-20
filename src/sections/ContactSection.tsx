import { useState, type FormEvent } from 'react'
import { ArrowIcon } from '../components/ArrowIcon'
import { serviceCategories } from '../config/services'
import type { Locale } from '../config/pricing'
import { budgetRanges } from '../config/pricing'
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
      t.contact.messageTitle,
      '',
      `${t.contact.fields.name}: ${data.get('name')}`,
      `${t.contact.fields.company}: ${data.get('company') || '—'}`,
      `${t.contact.fields.service}: ${data.get('service')}`,
      `${t.contact.fields.budget}: ${data.get('budget')}`,
      `${t.contact.fields.description}: ${data.get('description')}`,
      `${t.contact.fields.contact}: ${data.get('contact')}`,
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
            <label><span>{t.contact.fields.company}</span><input name="company" type="text" autoComplete="organization" placeholder={t.contact.placeholders.company} /></label>
            <label><span>{t.contact.fields.service} *</span><select name="service" defaultValue="" required><option value="" disabled>{t.contact.select}</option>{serviceCategories.map((category) => <option value={category.title[locale]} key={category.id}>{category.title[locale]}</option>)}</select></label>
            <label><span>{t.contact.fields.budget} *</span><select name="budget" defaultValue="" required><option value="" disabled>{t.contact.fields.budget}</option>{budgetRanges[locale].map((option) => <option value={option} key={option}>{option}</option>)}</select></label>
            <label className="field-full"><span>{t.contact.fields.description} *</span><textarea name="description" rows={4} placeholder={t.contact.placeholders.description} required /></label>
            <label className="field-full"><span>{t.contact.fields.contact} *</span><input name="contact" type="text" placeholder={t.contact.placeholders.contact} required /></label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button--primary form-submit" type="submit">{t.contact.submit}<ArrowIcon /></button>
          <p className="form-privacy">{t.contact.privacy}</p>
        </form>
      </div>
    </section>
  )
}
