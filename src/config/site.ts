export const siteConfig = {
  name: 'BlackVolt',
  descriptor: 'Digital Systems & Automation',
  tagline: 'Build. Automate. Grow.',
  founder: 'Vladislav Panchenko',
  domain: 'blackvolt.dev',
  url: 'https://blackvolt.dev',
  contacts: {
    name: 'Vladislav Panchenko',
    whatsapp: {
      display: '+380 93 321 41 33',
      raw: '380933214133',
      url: 'https://wa.me/380933214133',
    },
    telegram: {
      display: '@GrafitTesla',
      url: 'https://t.me/GrafitTesla',
    },
    email: null as string | null,
  },
  portfolio: {
    andrewStone: {
      name: 'Andrew Stone',
      url: 'https://andrystone.com',
    },
  },
} as const

export type SiteConfig = typeof siteConfig
