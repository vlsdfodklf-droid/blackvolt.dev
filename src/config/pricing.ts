export const pricing = {
  landingPage: { ru: 'от €250', en: 'from €250' },
  businessWebsite: { ru: 'от €500', en: 'from €500' },
  premiumWebsite: { ru: 'от €750', en: 'from €750' },
  ecommerce: { ru: 'от €1,000', en: 'from €1,000' },
  telegramBasic: { ru: 'от €150', en: 'from €150' },
  telegramBusiness: { ru: 'от €300', en: 'from €300' },
  telegramAdvanced: { ru: 'от €500', en: 'from €500' },
  whatsappSetup: { ru: 'от €80', en: 'from €80' },
  whatsappAutomation: { ru: 'от €250', en: 'from €250' },
  aiFaq: { ru: 'от €300', en: 'from €300' },
  aiBusiness: { ru: 'от €500', en: 'from €500' },
  customAutomation: { ru: 'от €400', en: 'from €400' },
  api: { ru: 'от €100', en: 'from €100' },
  crm: { ru: 'от €150', en: 'from €150' },
  googleBusiness: { ru: 'от €80', en: 'from €80' },
  googleBusinessFull: { ru: 'от €120', en: 'from €120' },
  basicSeo: { ru: 'от €100', en: 'from €100' },
  localSeo: { ru: 'от €150 / месяц', en: 'from €150 / month' },
  metaSetup: { ru: 'от €150', en: 'from €150' },
  metaManagement: { ru: 'от €200 / месяц', en: 'from €200 / month' },
  googleAdsSetup: { ru: 'от €180', en: 'from €180' },
  googleAdsManagement: { ru: 'от €200 / месяц', en: 'from €200 / month' },
  creativeOne: { ru: 'от €25', en: 'from €25' },
  creativeFive: { ru: '€90', en: '€90' },
  creativeTen: { ru: '€160', en: '€160' },
  analyticsSetup: { ru: 'от €80', en: 'from €80' },
  funnelAudit: { ru: 'от €80', en: 'from €80' },
  technicalAudit: { ru: 'от €80', en: 'from €80' },
  packageStart: { ru: 'от €400', en: 'from €400' },
  packageBusiness: { ru: 'от €650', en: 'from €650' },
  packageLead: { ru: 'от €850 + рекламный бюджет', en: 'from €850 + ad budget' },
  packageAutomation: { ru: 'от €1,200', en: 'from €1,200' },
  packageFull: { ru: 'от €1,800 + рекламный бюджет', en: 'from €1,800 + ad budget' },
} as const

export type PricingKey = keyof typeof pricing
export type Locale = 'ru' | 'en'

export const getPrice = (key: PricingKey, locale: Locale) => pricing[key][locale]

export const budgetRanges = {
  ru: ['До €500', '€500–1,000', '€1,000–2,000', '€2,000+', 'Нужно определить'],
  en: ['Up to €500', '€500–1,000', '€1,000–2,000', '€2,000+', 'Help me estimate'],
} as const
