export const pricing = {
  landingPage: { ru: 'от €300', en: 'from €300' },
  businessWebsite: { ru: 'от €550', en: 'from €550' },
  premiumWebsite: { ru: 'от €850', en: 'from €850' },
  ecommerce: { ru: 'от €1,200', en: 'from €1,200' },
  telegramBasic: { ru: 'от €200', en: 'from €200' },
  telegramBusiness: { ru: 'от €350', en: 'from €350' },
  telegramAdvanced: { ru: 'от €600', en: 'from €600' },
  whatsappSetup: { ru: 'от €100', en: 'from €100' },
  whatsappAutomation: { ru: 'от €300', en: 'from €300' },
  aiFaq: { ru: 'от €350', en: 'from €350' },
  aiBusiness: { ru: 'от €600', en: 'from €600' },
  customAutomation: { ru: 'от €500', en: 'from €500' },
  api: { ru: 'от €100', en: 'from €100' },
  crm: { ru: 'от €200', en: 'from €200' },
  googleBusiness: { ru: 'от €100', en: 'from €100' },
  googleBusinessFull: { ru: 'от €150', en: 'from €150' },
  basicSeo: { ru: 'от €120', en: 'from €120' },
  localSeo: { ru: 'от €200 / месяц', en: 'from €200 / month' },
  metaSetup: { ru: 'от €150', en: 'from €150' },
  metaLaunch: { ru: 'от €200', en: 'from €200' },
  metaManagement: { ru: 'от €250 / месяц или 15%, минимум €250', en: 'from €250 / month or 15%, €250 minimum' },
  googleAdsSetup: { ru: 'от €200', en: 'from €200' },
  googleAdsManagement: { ru: 'от €250 / месяц или 15%, минимум €250', en: 'from €250 / month or 15%, €250 minimum' },
  creativeOne: { ru: 'от €30', en: 'from €30' },
  creativeFive: { ru: '€100', en: '€100' },
  creativeTen: { ru: '€180', en: '€180' },
  analyticsSetup: { ru: 'от €100', en: 'from €100' },
  dashboardSetup: { ru: 'от €100', en: 'from €100' },
  dashboardSupport: { ru: 'от €50 / месяц', en: 'from €50 / month' },
  funnelAudit: { ru: 'от €100', en: 'from €100' },
  technicalAudit: { ru: 'от €100', en: 'from €100' },
  supportBasic: { ru: '€50 / месяц', en: '€50 / month' },
  supportBusiness: { ru: '€100 / месяц', en: '€100 / month' },
  supportPremium: { ru: 'от €150 / месяц', en: 'from €150 / month' },
  digitalAudit: { ru: '€100–200', en: '€100–200' },
  packageStart: { ru: 'от €450', en: 'from €450' },
  packageBusiness: { ru: 'от €750', en: 'from €750' },
  packageLead: { ru: 'от €950 + рекламный бюджет', en: 'from €950 + ad budget' },
  packageAutomation: { ru: 'от €1,300', en: 'from €1,300' },
  packageFull: { ru: 'от €1,800 + рекламный бюджет', en: 'from €1,800 + ad budget' },
} as const

export type PricingKey = keyof typeof pricing
export type Locale = 'ru' | 'en'

export const getPrice = (key: PricingKey, locale: Locale) => pricing[key][locale]

export const budgetRanges = {
  ru: ['До €500', '€500–1,000', '€1,000–2,000', '€2,000+', 'Нужно определить'],
  en: ['Up to €500', '€500–1,000', '€1,000–2,000', '€2,000+', 'Help me estimate'],
} as const
