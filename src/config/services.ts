import type { PricingKey } from './pricing'

type Localized = { ru: string; en: string }

export type Service = {
  id: string
  title: Localized
  price: PricingKey
  what: Localized
  how: Localized
  outcome: Localized
  fit: Localized
  includes: Localized[]
  note?: Localized
  extraPrice?: PricingKey
}

export type ServiceCategory = {
  id: string
  index: string
  title: Localized
  intro: Localized
  services: Service[]
}

const l = (ru: string, en: string): Localized => ({ ru, en })

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'websites', index: '01', title: l('Сайты', 'Websites'),
    intro: l('Не просто страницы, а понятная точка входа в продажи и коммуникацию.', 'Not just pages, but a clear entry point into sales and communication.'),
    services: [
      {
        id: 'landing', title: l('Лендинг — одностраничный сайт', 'Landing Page'), price: 'landingPage',
        what: l('Одностраничный сайт под одну услугу, продукт или рекламную кампанию.', 'A focused one-page website for one service, product, or campaign.'),
        how: l('Выстраиваем предложение, аргументы и следующий шаг клиента в одной логичной последовательности.', 'We arrange the offer, proof, and next customer step into one clear sequence.'),
        outcome: l('Готовую страницу для презентации предложения и сбора заявок.', 'A ready-to-launch page that presents the offer and captures enquiries.'),
        fit: l('Новым услугам, локальному бизнесу, экспертам и рекламным запускам.', 'New services, local businesses, experts, and ad launches.'),
        includes: [l('Предложение и структура', 'Offer and structure'), l('Форма заявки', 'Lead form'), l('WhatsApp / Telegram', 'WhatsApp / Telegram'), l('Базовое SEO и аналитика', 'Basic SEO and analytics')],
      },
      {
        id: 'business-site', title: l('Сайт компании', 'Business Website'), price: 'businessWebsite',
        what: l('Полноценный сайт компании с отдельными смысловыми разделами.', 'A complete company website with dedicated content sections.'),
        how: l('Разделяем услуги, информацию о компании, работы и контакты, чтобы клиент быстро нашёл нужное.', 'We separate services, company information, work, and contacts so visitors find answers quickly.'),
        outcome: l('Полноценное онлайн-представительство компании, готовое к продвижению.', 'A structured digital presence ready for promotion.'),
        fit: l('Компаниям с несколькими услугами и долгосрочными планами развития.', 'Companies with several services and long-term growth plans.'),
        includes: [l('Главная и услуги', 'Home and services'), l('О компании', 'About'), l('Портфолио', 'Portfolio'), l('Контакты и аналитика', 'Contacts and analytics')],
      },
      {
        id: 'premium-site', title: l('Индивидуальный сайт', 'Premium Website'), price: 'premiumWebsite',
        what: l('Индивидуальный сайт для бренда, которому важны детали и сильная подача.', 'A bespoke website for a brand that values detail and a strong presentation.'),
        how: l('Проектируем индивидуальный дизайн, удобную структуру, нужные языки, анимацию и подключения.', 'We design custom UX/UI, advanced structure, languages, motion, and integrations.'),
        outcome: l('Выразительный и быстрый сайт, который можно развивать вместе с бизнесом.', 'A distinctive, fast, and scalable digital product.'),
        fit: l('Проектам с высокими требованиями к бренду, контенту и функциональности.', 'Projects with high expectations for brand, content, and functionality.'),
        includes: [l('Индивидуальный дизайн', 'Custom UX/UI'), l('Продуманные анимации', 'Premium motion'), l('Несколько языков', 'Multiple languages'), l('Подключения по задаче', 'Integrations')],
      },
      {
        id: 'ecommerce', title: l('Интернет-магазин', 'E-commerce'), price: 'ecommerce',
        what: l('Интернет-магазин с каталогом и путём от товара до заказа.', 'An online store with a product catalogue and complete order path.'),
        how: l('Настраиваем каталог, корзину, оплаты, доставку и необходимые внешние сервисы.', 'We configure catalogue, cart, payments, delivery, and required services.'),
        outcome: l('Управляемый канал онлайн-продаж с понятным клиентским сценарием.', 'A manageable online sales channel with a clear customer journey.'),
        fit: l('Ритейлу, производителям и компаниям, продающим товары онлайн.', 'Retailers, manufacturers, and businesses selling products online.'),
        includes: [l('Каталог и карточки товаров', 'Catalogue and product pages'), l('Корзина и заказ', 'Cart and checkout'), l('Оплаты и доставка', 'Payments and delivery'), l('Подключения и кабинеты по задаче', 'APIs and accounts as required')],
        note: l('Финальная стоимость зависит от количества товаров, оплат, доставки, кабинетов и интеграций.', 'Final cost depends on product count, payments, delivery, accounts, and integrations.'),
      },
    ],
  },
  {
    id: 'messaging', index: '02', title: l('Telegram и WhatsApp', 'Telegram & WhatsApp'),
    intro: l('Превращаем мессенджеры в удобный канал общения, заявок и обслуживания.', 'We turn messengers into practical channels for communication, leads, and service.'),
    services: [
      {
        id: 'telegram-basic', title: l('Простой Telegram-бот', 'Basic Telegram Bot'), price: 'telegramBasic',
        what: l('Простой бот с меню, ответами, контактами и сбором заявки.', 'A simple bot with a menu, answers, contacts, and lead capture.'),
        how: l('Пользователь выбирает нужный раздел, оставляет данные, владелец получает уведомление.', 'A user selects a section, leaves details, and the owner receives a notification.'),
        outcome: l('Доступный круглосуточно помощник для типовых обращений.', 'An always-available assistant for routine enquiries.'),
        fit: l('Небольшому бизнесу с повторяющимися вопросами и простыми заявками.', 'Small businesses with recurring questions and simple enquiries.'),
        includes: [l('Меню и частые вопросы', 'Menu and FAQ'), l('Услуги и контакты', 'Services and contacts'), l('Простая заявка', 'Simple lead form'), l('Уведомление владельцу', 'Owner notification')],
      },
      {
        id: 'telegram-business', title: l('Telegram-бот для бизнеса', 'Business Telegram Bot'), price: 'telegramBusiness',
        what: l('Бот со сценариями, формами, записью и административными функциями.', 'A bot with flows, forms, bookings, and admin functions.'),
        how: l('Связываем диалог с сайтом, базой данных и внутренними уведомлениями.', 'We connect conversations to the website, database, and internal notifications.'),
        outcome: l('Более быстрый приём и обработку обращений без ручной рутины.', 'Faster enquiry intake and processing with less manual work.'),
        fit: l('Сервисному бизнесу, записи, консультациям и отделам продаж.', 'Service businesses, bookings, consultations, and sales teams.'),
        includes: [l('Формы и запись', 'Forms and booking'), l('Сложные сценарии', 'Advanced flows'), l('База данных', 'Database'), l('Подключения и управление', 'Integrations and admin')],
      },
      {
        id: 'telegram-advanced', title: l('Индивидуальный Telegram-бот', 'Advanced Telegram Bot'), price: 'telegramAdvanced',
        what: l('Индивидуальный продукт в Telegram со сложной бизнес-логикой.', 'A custom Telegram product with advanced business logic.'),
        how: l('Подключаем учёт клиентов, другие сервисы, оплаты, AI-помощника и профили пользователей под реальный процесс компании.', 'We connect CRM, APIs, payments, AI, and user profiles around the real business process.'),
        outcome: l('Масштабируемый инструмент продаж или обслуживания внутри Telegram.', 'A scalable sales or service tool inside Telegram.'),
        fit: l('Компаниям с нестандартными процессами и интеграциями.', 'Companies with custom processes and integrations.'),
        includes: [l('Учёт клиентов и подключения', 'CRM and APIs'), l('Оплаты', 'Payments'), l('AI-помощник', 'AI'), l('Профили и сложные сценарии', 'Profiles and advanced logic')],
      },
      {
        id: 'whatsapp-setup', title: l('Настройка WhatsApp Business', 'WhatsApp Business Setup'), price: 'whatsappSetup',
        what: l('Профессиональная настройка бизнес-профиля WhatsApp.', 'Professional setup of a WhatsApp business profile.'),
        how: l('Структурируем профиль, описание, каталог, быстрые ответы и приветствия.', 'We structure the profile, description, catalogue, quick replies, and greetings.'),
        outcome: l('Аккуратный и удобный канал для первых обращений клиентов.', 'A polished and convenient channel for first customer enquiries.'),
        fit: l('Локальному бизнесу и командам, которые уже общаются через WhatsApp.', 'Local businesses and teams already communicating via WhatsApp.'),
        includes: [l('Бизнес-профиль', 'Business profile'), l('Каталог', 'Catalogue'), l('Быстрые ответы', 'Quick replies'), l('Структура контакта', 'Contact structure')],
      },
      {
        id: 'whatsapp-automation', title: l('WhatsApp-бот и автоматизация', 'WhatsApp Bot / Automation'), price: 'whatsappAutomation',
        what: l('Автоматизированный сценарий общения и сбора заявок в WhatsApp.', 'An automated WhatsApp conversation and lead collection flow.'),
        how: l('Бот отвечает, задаёт вопросы, показывает услуги и при необходимости передаёт диалог менеджеру.', 'The bot answers, asks questions, presents services, and hands off to a manager when needed.'),
        outcome: l('Меньше пропущенных обращений и быстрее первый ответ.', 'Fewer missed enquiries and a faster first response.'),
        fit: l('Бизнесу с регулярным потоком однотипных сообщений.', 'Businesses receiving a regular flow of similar messages.'),
        includes: [l('Ответы и услуги', 'Answers and services'), l('Сбор заявки', 'Lead capture'), l('Уточнение потребностей', 'Qualification'), l('Передача менеджеру', 'Manager handoff')],
        note: l('Сложные функции AI, учёт клиентов и связи с другими сервисами рассчитываются индивидуально. Официальные сторонние сервисы оплачиваются отдельно.', 'Advanced AI, CRM, and API solutions are quoted individually. Official third-party services are billed separately.'),
      },
    ],
  },
  {
    id: 'automation', index: '03', title: l('AI и автоматизация', 'AI & Automation'),
    intro: l('Убираем повторяющиеся действия и помогаем команде быстрее работать с информацией.', 'We reduce repetitive work and help teams act on information faster.'),
    services: [
      {
        id: 'ai-faq', title: l('AI-помощник для частых вопросов', 'AI FAQ Assistant'), price: 'aiFaq',
        what: l('AI-помощник, который отвечает по материалам вашей компании.', 'An AI assistant that answers using your company materials.'),
        how: l('Готовим базу знаний, ограничения и понятный сценарий передачи сложного вопроса человеку.', 'We prepare a knowledge base, guardrails, and a clear human handoff.'),
        outcome: l('Быстрые согласованные ответы на частые вопросы.', 'Fast and consistent answers to common questions.'),
        fit: l('Компаниям с большим количеством повторяющихся консультаций.', 'Companies handling many repetitive enquiries.'),
        includes: [l('База знаний', 'Knowledge base'), l('Ответы на частые вопросы', 'FAQ answers'), l('Правила ответов', 'Guardrails'), l('Передача менеджеру', 'Human handoff')],
      },
      {
        id: 'ai-business', title: l('AI-помощник для бизнеса', 'AI Business Assistant'), price: 'aiBusiness',
        what: l('AI-система для первичной консультации и уточнения потребностей клиента.', 'An AI system for consultation and initial lead qualification.'),
        how: l('Ассистент собирает контекст, рекомендует релевантный следующий шаг и передаёт данные команде.', 'The assistant gathers context, recommends the relevant next step, and passes data to the team.'),
        outcome: l('Структурированные обращения и меньше ручной работы до первого разговора.', 'Structured enquiries and less manual work before the first conversation.'),
        fit: l('Продажам и сервисным командам со сложным выбором услуги.', 'Sales and service teams with complex service selection.'),
        includes: [l('Консультация', 'Consultation'), l('Сбор данных', 'Data capture'), l('Первичная оценка обращения', 'Lead qualification'), l('Рекомендации и передача менеджеру', 'Recommendations and handoff')],
      },
      {
        id: 'custom-automation', title: l('Индивидуальная автоматизация', 'Custom Business Automation'), price: 'customAutomation',
        what: l('Индивидуальная автоматизация повторяющихся бизнес-процессов.', 'Custom automation for repetitive business processes.'),
        how: l('Картируем процесс, соединяем нужные сервисы и добавляем контроль ошибок.', 'We map the process, connect the right services, and add error handling.'),
        outcome: l('Стабильную передачу данных, уведомления и меньше ручных операций.', 'Reliable data movement, notifications, and fewer manual operations.'),
        fit: l('Командам, которые копируют данные между системами или теряют время на рутину.', 'Teams copying data between systems or losing time to routine work.'),
        includes: [l('Анализ процесса', 'Process analysis'), l('Связка сервисов', 'Service connections'), l('Уведомления', 'Notifications'), l('Контроль и документация', 'Controls and documentation')],
      },
      {
        id: 'api', title: l('Связь между сервисами (API)', 'API Integration'), price: 'api',
        what: l('API — способ, которым программы автоматически передают информацию друг другу.', 'An API lets different programs pass information to each other automatically.'),
        how: l('Например, заявка с сайта через API сразу появляется в Telegram или CRM.', 'For example, a website enquiry can appear in Telegram or a CRM automatically.'),
        outcome: l('Данные без ручного копирования и более быстрый ответ клиенту.', 'Data without manual copying and a faster customer response.'),
        fit: l('Бизнесу, использующему несколько цифровых сервисов.', 'Businesses using several digital services.'),
        includes: [l('Подключение сервиса', 'Service connection'), l('Передача данных', 'Data transfer'), l('Проверка ошибок', 'Error checks'), l('Тестирование сценария', 'Flow testing')],
      },
      {
        id: 'crm', title: l('Подключение системы учёта клиентов (CRM)', 'CRM Integration'), price: 'crm',
        what: l('CRM хранит заявки, клиентов, статусы сделок и историю работы с ними.', 'A CRM stores leads, customers, deal stages, and the history of each relationship.'),
        how: l('Заявка с сайта или мессенджера автоматически создаёт запись и задачу менеджеру.', 'A website or messenger enquiry automatically creates a record and a manager task.'),
        outcome: l('Единое место для контроля заявок и движения к продаже.', 'One place to control enquiries and movement toward a sale.'),
        fit: l('Отделам продаж и компаниям, где обращения ведут несколько сотрудников.', 'Sales teams and companies where several people handle enquiries.'),
        includes: [l('Воронка и поля', 'Pipeline and fields'), l('Источник заявки', 'Lead source'), l('Статусы', 'Statuses'), l('Уведомления', 'Notifications')],
      },
    ],
  },
  {
    id: 'visibility', index: '04', title: l('Поиск и локальная видимость', 'Search & Local Visibility'),
    intro: l('Помогаем бизнесу быть корректно представленным в Google и понятным поисковым системам.', 'We help businesses appear correctly in Google and remain understandable to search engines.'),
    services: [
      {
        id: 'google-business', title: l('Карточка компании в Google', 'Google Business Profile'), price: 'googleBusiness',
        what: l('Настройка карточки компании для Поиска и Карт Google.', 'Setup of a company profile for Google Search and Maps.'),
        how: l('Заполняем ключевую информацию, контакты, категории и базовую структуру профиля.', 'We configure key information, contacts, categories, and the basic profile structure.'),
        outcome: l('Корректную карточку, по которой клиент может найти и связаться с бизнесом.', 'A correct listing through which customers can find and contact the business.'),
        fit: l('Локальному бизнесу, офисам, сервисам, магазинам и подрядчикам.', 'Local businesses, offices, services, stores, and contractors.'),
        includes: [l('Поиск и Карты Google', 'Search and Maps'), l('Контакты', 'Contacts'), l('Категории и услуги', 'Categories and services'), l('Базовое оформление', 'Basic presentation')],
      },
      {
        id: 'google-business-full', title: l('Полное оформление карточки Google', 'Google Business Full Optimization'), price: 'googleBusinessFull',
        what: l('Расширенная работа с содержанием и качеством Google-профиля.', 'Extended work on Google profile content and quality.'),
        how: l('Уточняем услуги, описание, фотографии, структуру отзывов и полноту данных.', 'We refine services, descriptions, photos, review structure, and information completeness.'),
        outcome: l('Более полезное и убедительное представление для локального поиска.', 'A more useful and convincing local-search presence.'),
        fit: l('Бизнесу, для которого Карты Google — важная точка привлечения.', 'Businesses where Google Maps is an important acquisition channel.'),
        includes: [l('Полное заполнение', 'Complete setup'), l('Услуги и фото', 'Services and photos'), l('Структура отзывов', 'Review structure'), l('Проверка качества', 'Quality review')],
      },
      {
        id: 'basic-seo', title: l('Базовая подготовка сайта для Google', 'Basic SEO'), price: 'basicSeo',
        what: l('Техническая и смысловая база, чтобы поисковая система правильно поняла сайт.', 'The technical and semantic foundation that helps search engines understand a website.'),
        how: l('Настраиваем заголовки и описания страниц, карту сайта, правила для поисковых роботов, индексацию и базовые запросы.', 'We configure headings, metadata, sitemap, robots, indexing, and a basic keyword structure.'),
        outcome: l('Сайт, технически подготовленный для добавления и отображения в поиске.', 'A website prepared for indexing without basic SEO gaps.'),
        fit: l('Новым и существующим сайтам перед продвижением.', 'New and existing websites before promotion.'),
        includes: [l('Заголовки и описания страниц', 'Title and description'), l('Структура заголовков', 'Headings'), l('Карта сайта и правила для роботов', 'Sitemap and robots'), l('Данные для поисковой системы', 'Structured metadata')],
      },
      {
        id: 'local-seo', title: l('Продвижение в локальном поиске', 'Local SEO'), price: 'localSeo',
        what: l('Регулярное продвижение бизнеса по запросам из города или региона.', 'Ongoing promotion for searches from a specific city or region.'),
        how: l('Работаем с локальными страницами, профилями, контентом и поисковыми сигналами.', 'We work with local pages, profiles, content, and search signals.'),
        outcome: l('Последовательное улучшение локальной видимости и качества трафика.', 'Steady improvement in local visibility and traffic quality.'),
        fit: l('Сервисам, клиникам, строительным компаниям, магазинам, гостиницам, кафе и ресторанам.', 'Services, clinics, construction companies, stores, and hospitality.'),
        includes: [l('Локальные запросы', 'Local queries'), l('Страницы и профиль', 'Pages and profile'), l('Контент', 'Content'), l('Ежемесячный анализ', 'Monthly analysis')],
      },
    ],
  },
  {
    id: 'growth', index: '05', title: l('Реклама и рост', 'Advertising & Growth'),
    intro: l('Настраиваем путь от рекламы до измеримой заявки — не продаём лайки.', 'We build a measurable path from advertising to enquiry — we do not sell likes.'),
    services: [
      {
        id: 'meta-setup', title: l('Настройка рекламы Facebook и Instagram', 'Meta Ads Setup + Launch'), price: 'metaSetup',
        what: l('Подготовка инфраструктуры и запуск рекламной кампании Facebook и Instagram.', 'Preparation of the infrastructure and launch of a Facebook and Instagram campaign.'),
        how: l('Проверяем аккаунты, события, аудитории и базовую структуру измерения.', 'We check accounts, events, audiences, and the basic measurement structure.'),
        outcome: l('Корректную основу для запуска и анализа кампаний.', 'A correct foundation for campaign launch and analysis.'),
        fit: l('Бизнесу перед первым запуском или после проблемной настройки.', 'Businesses before their first launch or after a problematic setup.'),
        includes: [l('Аккаунты и доступы', 'Accounts and access'), l('Отслеживание заявок', 'Tracking'), l('Аудитории', 'Audiences'), l('Структура кампаний', 'Campaign structure')],
      },
      {
        id: 'meta-management', title: l('Ведение рекламы Facebook и Instagram', 'Meta Ads Management'), price: 'metaManagement',
        what: l('Регулярное ведение, тестирование и оптимизация кампаний.', 'Ongoing campaign management, testing, and optimisation.'),
        how: l('Анализируем данные, тестируем гипотезы и перераспределяем бюджет по результатам.', 'We analyse data, test hypotheses, and reallocate budget based on results.'),
        outcome: l('Контролируемый рекламный процесс и понятные показатели.', 'A controlled advertising process with transparent metrics.'),
        fit: l('Бизнесу, которому нужен системный, а не разовый запуск.', 'Businesses needing a managed process, not a one-off launch.'),
        includes: [l('Мониторинг', 'Monitoring'), l('Тестирование', 'Testing'), l('Оптимизация', 'Optimisation'), l('Отчётность', 'Reporting')],
        note: l('Рекламный бюджет оплачивается отдельно. Результаты не гарантируются: мы отвечаем за настройку, отслеживание, тестирование, анализ и улучшение кампаний.', 'Ad budget is paid separately. Results are not guaranteed: we are responsible for setup, tracking, testing, analysis, and optimisation.'),
      },
      {
        id: 'google-ads-setup', title: l('Настройка и запуск рекламы Google', 'Google Ads Setup / Launch'), price: 'googleAdsSetup',
        what: l('Настройка и запуск поисковой или другой релевантной Google-рекламы.', 'Setup and launch of search or another relevant Google Ads format.'),
        how: l('Подбираем поисковые запросы, создаём структуру и объявления, исключаем нерелевантные показы и настраиваем отслеживание заявок.', 'We prepare queries, structure, ads, exclusions, and conversions.'),
        outcome: l('Измеримую кампанию, связанную с конкретным предложением бизнеса.', 'A measurable campaign tied to a specific business offer.'),
        fit: l('Компаниям, чьи услуги уже активно ищут в Google.', 'Companies whose services are already actively searched for on Google.'),
        includes: [l('Ключевые запросы', 'Search queries'), l('Структура', 'Structure'), l('Объявления', 'Ads'), l('Отслеживание заявок', 'Conversion tracking')],
      },
      {
        id: 'google-ads-management', title: l('Ведение рекламы Google', 'Google Ads Management'), price: 'googleAdsManagement',
        what: l('Постоянное управление и оптимизация Google Ads.', 'Ongoing Google Ads management and optimisation.'),
        how: l('Контролируем запросы, ставки, бюджет, качество посетителей и количество целевых действий.', 'We monitor queries, bids, budget, traffic quality, and conversions.'),
        outcome: l('Прозрачный рекламный канал с регулярным контролем.', 'A transparent advertising channel with regular control.'),
        fit: l('Бизнесу с постоянным спросом и понятной экономикой предложения.', 'Businesses with ongoing demand and clear offer economics.'),
        includes: [l('Мониторинг запросов', 'Query monitoring'), l('Бюджеты и ставки', 'Budgets and bids'), l('Оптимизация', 'Optimisation'), l('Отчётность', 'Reporting')],
        note: l('Рекламный бюджет оплачивается отдельно. Мы не обещаем фиксированную стоимость заявки, окупаемость, доход или продажи.', 'Ad budget is paid separately. We do not promise a fixed CPL, ROAS, revenue, or sales.'),
      },
      {
        id: 'creative-one', title: l('1 рекламный креатив', '1 Ad Creative'), price: 'creativeOne',
        what: l('Один визуальный материал под конкретное рекламное сообщение.', 'One visual asset for a specific advertising message.'),
        how: l('Адаптируем смысл, формат и композицию под выбранный канал.', 'We adapt the message, format, and composition to the selected channel.'),
        outcome: l('Готовый материал для теста одного предложения.', 'A ready asset for testing one offer.'),
        fit: l('Точечному запуску или проверке гипотезы.', 'A focused launch or hypothesis test.'),
        includes: [l('Концепция', 'Concept'), l('Дизайн', 'Design'), l('Экспорт', 'Export')],
      },
      {
        id: 'creative-five', title: l('5 рекламных креативов', '5 Ad Creatives'), price: 'creativeFive',
        what: l('Набор из пяти материалов для тестирования рекламных подач.', 'A set of five assets for testing ad angles.'),
        how: l('Создаём согласованную серию с вариациями сообщений или форматов.', 'We create a consistent series with message or format variations.'),
        outcome: l('Несколько вариантов для сравнения реакции аудитории.', 'Several variants for comparing audience response.'),
        fit: l('Кампании с несколькими гипотезами.', 'Campaigns with several hypotheses.'),
        includes: [l('Серия концепций', 'Concept series'), l('5 дизайнов', '5 designs'), l('Экспорт', 'Export')],
      },
      {
        id: 'creative-ten', title: l('10 рекламных креативов', '10 Ad Creatives'), price: 'creativeTen',
        what: l('Расширенный пакет материалов для системного тестирования.', 'An expanded asset package for structured testing.'),
        how: l('Разрабатываем линейку вариаций вокруг выбранных сегментов и предложений.', 'We develop a range of variants around selected segments and offers.'),
        outcome: l('Достаточный объём материалов для нескольких циклов теста.', 'Enough assets for several testing cycles.'),
        fit: l('Активным кампаниям с регулярной ротацией материалов.', 'Active campaigns requiring regular creative rotation.'),
        includes: [l('Система концепций', 'Concept system'), l('10 дизайнов', '10 designs'), l('Экспорт', 'Export')],
      },
    ],
  },
  {
    id: 'analytics', index: '06', title: l('Аналитика и аудит', 'Analytics & Audits'),
    intro: l('Делаем путь клиента видимым и находим слабые места системы.', 'We make the customer journey visible and find weak points in the system.'),
    services: [
      {
        id: 'analytics-setup', title: l('Настройка аналитики', 'Analytics Setup'), price: 'analyticsSetup',
        what: l('Настройка измерения важных действий на сайте и в рекламе.', 'Measurement setup for important website and advertising actions.'),
        how: l('Определяем события, источники и конверсии, затем проверяем передачу данных.', 'We define events, sources, and conversions, then validate the data flow.'),
        outcome: l('Понимание, откуда приходят обращения и что делают пользователи.', 'Clarity on where enquiries come from and what users do.'),
        fit: l('Любому бизнесу, который привлекает клиентов онлайн.', 'Any business acquiring customers online.'),
        includes: [l('События', 'Events'), l('Конверсии', 'Conversions'), l('Источники', 'Sources'), l('Проверка данных', 'Data validation')],
      },
      {
        id: 'funnel-audit', title: l('Аудит рекламы и пути до заявки', 'Advertising / Funnel Audit'), price: 'funnelAudit',
        what: l('Проверка пути от рекламного объявления до заявки.', 'A review of the path from ad impression to enquiry.'),
        how: l('Анализируем предложение, посадочную страницу, отслеживание действий и места, где теряется клиент.', 'We analyse the offer, landing page, tracking, and customer drop-off points.'),
        outcome: l('Список проблем, приоритетов и практических улучшений.', 'A list of issues, priorities, and practical improvements.'),
        fit: l('Проектам, где реклама работает, но результат непонятен или нестабилен.', 'Projects where ads run but results are unclear or unstable.'),
        includes: [l('Реклама', 'Advertising'), l('Посадочная страница', 'Landing page'), l('Отслеживание действий', 'Tracking'), l('Рекомендации', 'Recommendations')],
      },
      {
        id: 'technical-audit', title: l('Техническая проверка сайта', 'Technical Website Audit'), price: 'technicalAudit',
        what: l('Проверка технического состояния, скорости и базовой доступности сайта.', 'A review of website health, speed, and baseline accessibility.'),
        how: l('Проверяем структуру, ошибки, версию для телефона, данные для поисковых систем, скорость и критические риски.', 'We check structure, errors, mobile, metadata, performance, and critical risks.'),
        outcome: l('Понятный технический список исправлений по приоритету.', 'A clear, prioritised technical fix list.'),
        fit: l('Существующим сайтам перед рекламой, SEO или редизайном.', 'Existing websites before advertising, SEO, or redesign.'),
        includes: [l('Скорость', 'Performance'), l('Версия для телефона', 'Mobile'), l('Базовая подготовка для Google', 'SEO basics'), l('Ошибки и риски', 'Errors and risks')],
      },
    ],
  },
]

export type Package = {
  id: string
  name: string
  price: PricingKey
  description: Localized
  features: Localized[]
  featured?: boolean
  note?: Localized
}

export const packages: Package[] = [
  { id: 'start', name: 'START', price: 'packageStart', description: l('Быстрый и измеримый старт для одной услуги.', 'A fast, measurable start for one service.'), features: [l('Landing Page', 'Landing Page'), l('WhatsApp и lead form', 'WhatsApp and lead form'), l('Basic SEO', 'Basic SEO'), l('Analytics', 'Analytics')] },
  { id: 'business', name: 'BUSINESS', price: 'packageBusiness', featured: true, description: l('Полное digital-представительство компании.', 'A complete digital presence for a company.'), features: [l('Business Website', 'Business Website'), l('WhatsApp и Telegram', 'WhatsApp and Telegram'), l('Google Business', 'Google Business'), l('Basic SEO и Analytics', 'Basic SEO and Analytics')] },
  { id: 'lead', name: 'LEAD GENERATION', price: 'packageLead', description: l('Система для запуска и измерения рекламных заявок.', 'A system for launching and measuring advertising enquiries.'), features: [l('Landing Page', 'Landing Page'), l('Meta Ads setup', 'Meta Ads setup'), l('Conversion tracking', 'Conversion tracking'), l('Creatives, WhatsApp, lead system', 'Creatives, WhatsApp, lead system')], note: l('Рекламный бюджет не включён.', 'Advertising budget is not included.') },
  { id: 'automation', name: 'BUSINESS AUTOMATION', price: 'packageAutomation', description: l('Связка сайта, коммуникации и автоматизации.', 'A connected website, communication, and automation system.'), features: [l('Website', 'Website'), l('Telegram или WhatsApp bot', 'Telegram or WhatsApp bot'), l('Automation и AI functionality', 'Automation and AI functionality'), l('Analytics и SEO', 'Analytics and SEO')] },
  { id: 'full', name: 'FULL DIGITAL', price: 'packageFull', description: l('Комплексный digital-запуск с единой архитектурой.', 'A complete digital launch with one architecture.'), features: [l('Premium Website', 'Premium Website'), l('Automation, Telegram / WhatsApp, AI', 'Automation, Telegram / WhatsApp, AI'), l('Google Business, SEO', 'Google Business, SEO'), l('Meta Ads, Google Ads, analytics, creatives', 'Meta Ads, Google Ads, analytics, creatives')], note: l('Рекламный бюджет не включён.', 'Advertising budget is not included.') },
]
