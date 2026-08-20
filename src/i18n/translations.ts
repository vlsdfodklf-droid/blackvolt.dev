import type { Locale } from '../config/pricing'

export const translations = {
  ru: {
    meta: {
      title: 'BlackVolt — сайты, автоматизация и реклама для бизнеса',
      description: 'Понятные сайты, Telegram и WhatsApp, автоматизация, AI и реклама для заявок и роста бизнеса.',
    },
    nav: { services: 'Услуги', packages: 'Пакеты', portfolio: 'Портфолио', process: 'Как работаем', contact: 'Контакты', cta: 'Обсудить проект', open: 'Открыть меню', close: 'Закрыть меню' },
    hero: {
      eyebrow: 'BLACKVOLT / DIGITAL SYSTEMS & AUTOMATION',
      title: 'Создаём сайты и цифровые системы, которые помогают бизнесу получать заявки.',
      text: 'Сайт, автоматизация, Telegram/WhatsApp, реклама и аналитика — собираем нужные инструменты в одну понятную систему.',
      primary: 'Обсудить проект', secondary: 'Посмотреть цены',
      note: ['Сайты', 'Боты', 'Реклама'],
      flow: ['Реклама', 'Сайт', 'WhatsApp / Telegram', 'Заявка', 'Клиент'],
      flowLabel: 'Путь клиента',
    },
    needs: {
      eyebrow: 'НАЧНИТЕ С ЗАДАЧИ', title: 'Что нужно вашему бизнесу?',
      text: 'Не обязательно разбираться в технологиях. Выберите задачу — мы предложим решение.',
      result: 'Что получите',
      cards: [
        { title: 'Сайт', description: 'Если бизнесу нужна понятная страница, куда можно отправлять клиентов и вести рекламу.', points: ['Готовый сайт', 'Мобильная версия', 'Форма заявки', 'WhatsApp / Telegram и подготовка для Google'], cta: 'Смотреть варианты сайтов' },
        { title: 'Бот и автоматизация', description: 'Если вы устали вручную отвечать на одинаковые вопросы и собирать данные клиентов.', points: ['Автоматические ответы', 'Сбор заявок', 'Уведомление владельцу', 'Понятный сценарий общения'], cta: 'Как работает автоматизация' },
        { title: 'Реклама', description: 'Если нужны новые обращения из Facebook, Instagram или Google.', points: ['Подготовленная реклама', 'Путь клиента до заявки', 'Отслеживание результата', 'Рекомендации по улучшению'], cta: 'Посмотреть рекламу' },
        { title: 'AI для бизнеса', description: 'Если у бизнеса много повторяющихся вопросов или ручной работы.', points: ['AI-ассистент', 'Ответы по информации компании', 'Сбор данных клиента', 'Передача сложного вопроса человеку'], cta: 'Посмотреть AI-решения' },
      ],
    },
    journey: {
      eyebrow: 'ОТ ИНТЕРЕСА ДО КОНТАКТА', title: 'Не просто сайт — понятный путь до заявки',
      steps: ['Клиент видит рекламу или находит вас в Google', 'Переходит на понятный сайт', 'Оставляет заявку или пишет в WhatsApp / Telegram', 'Вы получаете контакт и продолжаете продажу'],
      note: 'BlackVolt может собрать как один отдельный элемент, так и всю цепочку.',
    },
    websites: {
      eyebrow: 'САЙТЫ', title: 'Какой сайт вам нужен?', text: 'Три понятных варианта — от быстрого старта до индивидуального digital-продукта.',
      forLabel: 'Для', receive: 'Вы получите', after: 'После запуска',
      cards: [
        { name: 'Лендинг', forText: 'Одной услуги, рекламной кампании или быстрого старта.', points: ['1 продающая страница', 'Адаптация под телефон', 'Форма заявки', 'WhatsApp / Telegram', 'Базовая SEO-настройка'], afterText: 'У вас есть готовая ссылка, которую можно отправлять клиентам и использовать в рекламе.' },
        { name: 'Сайт компании', forText: 'Работающего бизнеса с несколькими услугами.', points: ['До 5 страниц', 'Страницы услуг', 'Портфолио', 'Контакты и заявки', 'Базовая структура для Google'], afterText: 'Клиент может понять услуги, посмотреть работы и связаться с компанией.' },
        { name: 'Premium', forText: 'Бизнеса, которому нужен сильный визуальный образ и индивидуальная структура.', points: ['Индивидуальный дизайн', 'Более сложная структура', 'Несколько языков при необходимости', 'Premium-взаимодействия', 'Интеграции по задаче'], afterText: 'Вы получаете выразительный сайт, подготовленный под развитие бренда и новые задачи.' },
      ],
      ecommerce: 'Интернет-магазин', ecommerceText: 'Каталог, корзина и путь до заказа',
    },
    automation: {
      eyebrow: 'БОТЫ И AI', title: 'Что значит «автоматизация» на практике?', text: 'Система сама задаёт типовые вопросы и передаёт вам уже подготовленное обращение.',
      client: 'Клиент', clientMessage: '«Хочу ремонт квартиры»',
      system: 'Система спрашивает', questions: ['Город', 'Площадь', 'Бюджет', 'Фото', 'Телефон'],
      owner: 'Вы получаете', ownerMessage: 'Готовую заявку с нужной информацией.', details: 'Подробнее',
      options: [
        { name: 'Telegram Bot', detail: 'Меню, ответы, формы и уведомления. При необходимости подключаем Google Sheets, CRM или другие сервисы.' },
        { name: 'WhatsApp Automation', detail: 'Автоматические вопросы, сбор контактов и передача диалога менеджеру через официальный бизнес-канал.' },
        { name: 'AI Assistant', detail: 'Отвечает по информации компании, собирает данные и передаёт сложный вопрос человеку.' },
      ],
    },
    ads: {
      eyebrow: 'РЕКЛАМА', title: 'Реклама должна приводить не просмотры, а обращения',
      flow: ['Реклама', 'Сайт / WhatsApp', 'Заявка', 'Аналитика'], suitable: 'Подходит',
      channels: [
        { name: 'Meta Ads', platform: 'Facebook + Instagram', suitableText: 'Когда нужно показать услугу новой аудитории.', prices: ['Настройка', 'Запуск кампании', 'Ведение'] },
        { name: 'Google Ads', platform: 'Поисковая реклама', suitableText: 'Когда люди уже ищут вашу услугу.', prices: ['Настройка / запуск', 'Ведение'] },
      ],
      see: 'Вы сможете видеть', points: ['Сколько потрачено', 'Сколько заявок получено', 'Сколько примерно стоит одна заявка'],
      note: 'Рекламный бюджет оплачивается отдельно. Мы не обещаем гарантированную прибыль — отвечаем за настройку, измерение и улучшение кампаний.',
    },
    caseStudy: {
      eyebrow: 'PORTFOLIO / LIVE PROJECT', title: 'Andrew Stone', type: 'Строительная компания',
      taskLabel: 'Задача', task: 'Создать современное digital-представительство компании и показать услуги и выполненные работы.',
      doneLabel: 'Сделано', done: ['Корпоративный сайт', 'Структура услуг', 'Портфолио', 'Мобильная версия', 'Контакты и заявки'],
      link: 'Посмотреть live project', imageAlt: 'Реальный сайт строительной компании Andrew Stone',
    },
    packages: {
      eyebrow: 'ГОТОВЫЕ РЕШЕНИЯ', title: 'Готовые варианты запуска',
      text: 'Если не хотите собирать услуги по отдельности — выберите готовый уровень.',
      forLabel: 'Для', receive: 'Вы получите', after: 'После запуска', timeline: 'Срок', discuss: 'Обсудить пакет',
      cards: [
        { name: 'START', forText: 'Нового бизнеса или одной услуги.', points: ['Готовый лендинг', 'Тексты и структура', 'Мобильная версия', 'Форма заявки', 'WhatsApp / Telegram', 'Подключение домена', 'Базовая аналитика'], afterText: 'Готовая страница для клиентов и рекламы.', timelineText: 'Обычно 5–10 рабочих дней' },
        { name: 'BUSINESS', forText: 'Работающей компании.', points: ['Сайт до 5 страниц', 'Описание услуг', 'Портфолио', 'Google Business', 'WhatsApp / Telegram', 'Базовое SEO', 'Аналитика'], afterText: 'Клиент может найти компанию, понять услуги, посмотреть работы и оставить заявку.', timelineText: 'Обычно 10–20 рабочих дней' },
        { name: 'LEAD GENERATION', forText: 'Бизнеса, которому нужны заявки из рекламы.', points: ['Лендинг', 'Рекламная структура', 'Meta Ads или Google Ads', 'Креативы', 'Форма / WhatsApp', 'Отслеживание заявок'], afterText: 'Работает цепочка: реклама → страница → заявка → аналитика.' },
        { name: 'BUSINESS AUTOMATION', forText: 'Бизнеса, который хочет уменьшить ручную работу.', points: ['Сайт', 'Telegram или WhatsApp bot', 'Автоматический сбор данных', 'AI-функции по задаче', 'Уведомления', 'Аналитика'], afterText: 'Система сама собирает часть информации и передаёт подготовленную заявку.' },
        { name: 'FULL DIGITAL', forText: 'Комплексного запуска.', points: ['Premium website', 'Боты / автоматизация', 'AI', 'Google Business / SEO', 'Meta / Google Ads', 'Аналитика', 'Интеграции по задаче'], afterText: 'Основные digital-инструменты бизнеса работают как одна система.' },
      ],
    },
    extras: {
      eyebrow: 'ДОПОЛНИТЕЛЬНО', title: 'Точечные услуги', text: 'Можно подключить отдельно или добавить к основному проекту.', open: 'Открыть список',
      groups: [
        { title: 'Google и SEO', items: ['Google Business', 'Полная оптимизация', 'Basic SEO', 'Local SEO'] },
        { title: 'Интеграции и аналитика', items: ['API integration', 'CRM integration', 'Analytics', 'Dashboard'] },
        { title: 'Креативы и поддержка', items: ['1 креатив', '5 креативов', '10 креативов', 'Basic Support', 'Business Support', 'Premium Support'] },
        { title: 'Аудиты', items: ['Digital Audit + Strategy', 'Technical Website Audit'] },
      ],
    },
    process: {
      eyebrow: 'КАК РАБОТАЕМ', title: 'Пять понятных шагов до запуска',
      steps: ['Обсуждаем задачу', 'Предлагаем решение и стоимость', 'Создаём', 'Показываем и тестируем', 'Запускаем'],
      start: 'Для старта достаточно рассказать', startPoints: ['Чем занимается бизнес', 'Какие услуги нужны', 'Где находятся клиенты', 'Что сейчас работает плохо'],
    },
    why: {
      eyebrow: 'ПОЧЕМУ BLACKVOLT', title: 'Понятно до начала работы',
      items: [
        ['Понятно', 'Объясняем без лишней технической терминологии.'],
        ['Системно', 'Сайт, бот и реклама могут работать вместе.'],
        ['Масштабируемо', 'Можно начать с лендинга и постепенно добавлять автоматизацию.'],
        ['Прозрачно', 'До начала работы понятно, что делаем и сколько это стоит.'],
      ],
    },
    founder: {
      eyebrow: 'FOUNDER / BLACKVOLT', name: 'Vladislav “Tesla”',
      text: 'BlackVolt создан для того, чтобы помогать бизнесу использовать сайты, автоматизацию, AI и рекламу как практичные инструменты, а не как набор сложных технологий.',
    },
    contact: {
      eyebrow: 'НАЧАТЬ ПРОЕКТ', title: 'Расскажите, чем занимается ваш бизнес — мы предложим подходящий вариант.',
      text: 'Не нужно разбираться в технологиях. Достаточно описать задачу: нужен сайт, больше заявок, автоматизация или реклама.',
      direct: 'Написать напрямую', formTitle: 'Коротко о задаче',
      fields: { name: 'Имя', business: 'Бизнес', need: 'Что нужно', budget: 'Бюджет', comment: 'Комментарий' },
      placeholders: { name: 'Как к вам обращаться', business: 'Чем вы занимаетесь', comment: 'Коротко опишите задачу' },
      select: 'Выберите задачу', needs: ['Сайт', 'Бот / автоматизация', 'Реклама', 'AI для бизнеса', 'Нужна консультация'],
      submit: 'Обсудить проект в WhatsApp', privacy: 'Форма подготовит сообщение и откроет WhatsApp. Данные не отправляются на сторонний сервер.',
      messageTitle: 'Новая заявка с blackvolt.dev', validation: 'Пожалуйста, заполните обязательные поля.',
    },
    footer: { line: 'Сайты и цифровые системы для бизнеса.', rights: 'Все права защищены.', top: 'Наверх' },
    notFound: { code: '404', title: 'Страница не найдена', text: 'Адрес мог измениться или в ссылке есть ошибка.', action: 'Вернуться на главную' },
  },
  en: {
    meta: {
      title: 'BlackVolt — websites, automation, and advertising for business',
      description: 'Clear websites, Telegram and WhatsApp automation, AI, and advertising built to help businesses receive enquiries.',
    },
    nav: { services: 'Services', packages: 'Packages', portfolio: 'Portfolio', process: 'How we work', contact: 'Contact', cta: 'Discuss a project', open: 'Open menu', close: 'Close menu' },
    hero: {
      eyebrow: 'BLACKVOLT / DIGITAL SYSTEMS & AUTOMATION',
      title: 'We build websites and digital systems that help businesses receive enquiries.',
      text: 'Website, automation, Telegram/WhatsApp, advertising, and analytics — the right tools connected into one clear system.',
      primary: 'Discuss a project', secondary: 'View pricing',
      note: ['Websites', 'Bots', 'Advertising'],
      flow: ['Advertising', 'Website', 'WhatsApp / Telegram', 'Enquiry', 'Customer'],
      flowLabel: 'Customer journey',
    },
    needs: {
      eyebrow: 'START WITH THE TASK', title: 'What does your business need?',
      text: 'You do not need to understand the technology. Choose the task — we will propose the solution.',
      result: 'What you get',
      cards: [
        { title: 'Website', description: 'For a clear page you can send to customers and use for advertising.', points: ['Ready website', 'Mobile version', 'Enquiry form', 'WhatsApp / Telegram and Google basics'], cta: 'View website options' },
        { title: 'Bot and automation', description: 'When you are tired of answering the same questions and collecting customer details manually.', points: ['Automatic answers', 'Enquiry collection', 'Owner notification', 'Clear conversation flow'], cta: 'See how automation works' },
        { title: 'Advertising', description: 'When you need new enquiries from Facebook, Instagram, or Google.', points: ['Prepared advertising', 'Journey to the enquiry', 'Result tracking', 'Improvement recommendations'], cta: 'View advertising' },
        { title: 'AI for business', description: 'When the business handles many recurring questions or manual tasks.', points: ['AI assistant', 'Answers from company information', 'Customer data collection', 'Human handoff for complex questions'], cta: 'View AI solutions' },
      ],
    },
    journey: {
      eyebrow: 'FROM INTEREST TO CONTACT', title: 'Not just a website — a clear path to an enquiry',
      steps: ['A customer sees an ad or finds you on Google', 'Visits a clear website', 'Leaves an enquiry or writes in WhatsApp / Telegram', 'You receive the contact and continue the sale'],
      note: 'BlackVolt can build one individual element or the complete journey.',
    },
    websites: {
      eyebrow: 'WEBSITES', title: 'Which website do you need?', text: 'Three clear options — from a fast launch to a bespoke digital product.',
      forLabel: 'For', receive: 'You receive', after: 'After launch',
      cards: [
        { name: 'Landing page', forText: 'One service, an advertising campaign, or a quick launch.', points: ['1 sales-focused page', 'Mobile adaptation', 'Enquiry form', 'WhatsApp / Telegram', 'Basic SEO setup'], afterText: 'You have a ready link to send to customers and use in advertising.' },
        { name: 'Business website', forText: 'An operating business with several services.', points: ['Up to 5 pages', 'Service pages', 'Portfolio', 'Contacts and enquiries', 'Basic Google structure'], afterText: 'A customer can understand the services, view the work, and contact the company.' },
        { name: 'Premium', forText: 'A business that needs a stronger visual image and bespoke structure.', points: ['Custom design', 'More advanced structure', 'Multiple languages if needed', 'Premium interactions', 'Task-specific integrations'], afterText: 'You receive a distinctive website prepared for brand development and new tasks.' },
      ],
      ecommerce: 'E-commerce', ecommerceText: 'Catalogue, cart, and order journey',
    },
    automation: {
      eyebrow: 'BOTS & AI', title: 'What does “automation” mean in practice?', text: 'The system asks routine questions and hands you a prepared enquiry.',
      client: 'Customer', clientMessage: '“I want to renovate an apartment”',
      system: 'The system asks', questions: ['City', 'Area', 'Budget', 'Photos', 'Phone'],
      owner: 'You receive', ownerMessage: 'A ready enquiry with the information you need.', details: 'Details',
      options: [
        { name: 'Telegram Bot', detail: 'Menus, answers, forms, and notifications. Google Sheets, CRM, or other services can be connected when needed.' },
        { name: 'WhatsApp Automation', detail: 'Automatic questions, contact collection, and manager handoff through an official business channel.' },
        { name: 'AI Assistant', detail: 'Answers from company information, collects details, and hands complex questions to a person.' },
      ],
    },
    ads: {
      eyebrow: 'ADVERTISING', title: 'Advertising should generate enquiries, not just views',
      flow: ['Advertising', 'Website / WhatsApp', 'Enquiry', 'Analytics'], suitable: 'Best for',
      channels: [
        { name: 'Meta Ads', platform: 'Facebook + Instagram', suitableText: 'When you need to introduce a service to a new audience.', prices: ['Setup', 'Campaign launch', 'Management'] },
        { name: 'Google Ads', platform: 'Search advertising', suitableText: 'When people are already searching for your service.', prices: ['Setup / launch', 'Management'] },
      ],
      see: 'You will be able to see', points: ['How much was spent', 'How many enquiries arrived', 'The approximate cost of one enquiry'],
      note: 'Advertising budget is paid separately. We do not promise guaranteed profit — we are responsible for setup, measurement, and campaign improvement.',
    },
    caseStudy: {
      eyebrow: 'PORTFOLIO / LIVE PROJECT', title: 'Andrew Stone', type: 'Construction company',
      taskLabel: 'Task', task: 'Create a modern digital presence for the company and present its services and completed work.',
      doneLabel: 'Delivered', done: ['Corporate website', 'Service structure', 'Portfolio', 'Mobile version', 'Contacts and enquiries'],
      link: 'View live project', imageAlt: 'The real Andrew Stone construction company website',
    },
    packages: {
      eyebrow: 'READY SOLUTIONS', title: 'Ready launch options',
      text: 'If you do not want to assemble individual services, choose a ready level.',
      forLabel: 'For', receive: 'You receive', after: 'After launch', timeline: 'Timeline', discuss: 'Discuss package',
      cards: [
        { name: 'START', forText: 'A new business or one service.', points: ['Ready landing page', 'Copy and structure', 'Mobile version', 'Enquiry form', 'WhatsApp / Telegram', 'Domain connection', 'Basic analytics'], afterText: 'A ready page for customers and advertising.', timelineText: 'Usually 5–10 business days' },
        { name: 'BUSINESS', forText: 'An operating company.', points: ['Website up to 5 pages', 'Service descriptions', 'Portfolio', 'Google Business', 'WhatsApp / Telegram', 'Basic SEO', 'Analytics'], afterText: 'A customer can find the company, understand the services, view work, and leave an enquiry.', timelineText: 'Usually 10–20 business days' },
        { name: 'LEAD GENERATION', forText: 'A business that needs enquiries from advertising.', points: ['Landing page', 'Advertising structure', 'Meta Ads or Google Ads', 'Creatives', 'Form / WhatsApp', 'Enquiry tracking'], afterText: 'The complete chain works: ad → page → enquiry → analytics.' },
        { name: 'BUSINESS AUTOMATION', forText: 'A business that wants to reduce manual work.', points: ['Website', 'Telegram or WhatsApp bot', 'Automatic data collection', 'Task-specific AI', 'Notifications', 'Analytics'], afterText: 'The system collects part of the information and hands you a prepared enquiry.' },
        { name: 'FULL DIGITAL', forText: 'A complete digital launch.', points: ['Premium website', 'Bots / automation', 'AI', 'Google Business / SEO', 'Meta / Google Ads', 'Analytics', 'Task-specific integrations'], afterText: 'The main digital tools work together as one system.' },
      ],
    },
    extras: {
      eyebrow: 'ADDITIONAL', title: 'Focused services', text: 'Use them separately or add them to a main project.', open: 'Open list',
      groups: [
        { title: 'Google and SEO', items: ['Google Business', 'Full optimisation', 'Basic SEO', 'Local SEO'] },
        { title: 'Integrations and analytics', items: ['API integration', 'CRM integration', 'Analytics', 'Dashboard'] },
        { title: 'Creatives and support', items: ['1 creative', '5 creatives', '10 creatives', 'Basic Support', 'Business Support', 'Premium Support'] },
        { title: 'Audits', items: ['Digital Audit + Strategy', 'Technical Website Audit'] },
      ],
    },
    process: {
      eyebrow: 'HOW WE WORK', title: 'Five clear steps to launch',
      steps: ['Discuss the task', 'Propose the solution and price', 'Build', 'Present and test', 'Launch'],
      start: 'To begin, simply tell us', startPoints: ['What the business does', 'Which services are needed', 'Where the customers are', 'What is not working well today'],
    },
    why: {
      eyebrow: 'WHY BLACKVOLT', title: 'Clear before the work begins',
      items: [
        ['Clear', 'We explain without unnecessary technical terminology.'],
        ['Connected', 'Website, bot, and advertising can work together.'],
        ['Scalable', 'Start with a landing page and add automation over time.'],
        ['Transparent', 'You know what we are building and what it costs before work begins.'],
      ],
    },
    founder: {
      eyebrow: 'FOUNDER / BLACKVOLT', name: 'Vladislav “Tesla”',
      text: 'BlackVolt was created to help businesses use websites, automation, AI, and advertising as practical tools — not as a collection of complicated technologies.',
    },
    contact: {
      eyebrow: 'START A PROJECT', title: 'Tell us what your business does — we will suggest the right option.',
      text: 'You do not need to understand the technology. Simply describe the task: a website, more enquiries, automation, or advertising.',
      direct: 'Message directly', formTitle: 'Tell us about the task',
      fields: { name: 'Name', business: 'Business', need: 'What you need', budget: 'Budget', comment: 'Comment' },
      placeholders: { name: 'How should we address you?', business: 'What does your business do?', comment: 'Briefly describe the task' },
      select: 'Choose a task', needs: ['Website', 'Bot / automation', 'Advertising', 'AI for business', 'I need advice'],
      submit: 'Discuss the project in WhatsApp', privacy: 'The form prepares a message and opens WhatsApp. Your data is not sent to another server.',
      messageTitle: 'New enquiry from blackvolt.dev', validation: 'Please complete the required fields.',
    },
    footer: { line: 'Websites and digital systems for business.', rights: 'All rights reserved.', top: 'Back to top' },
    notFound: { code: '404', title: 'Page not found', text: 'The address may have changed or the link contains an error.', action: 'Return home' },
  },
} as const

export const getTranslation = (locale: Locale) => translations[locale]

export type Translation = (typeof translations)[Locale]
