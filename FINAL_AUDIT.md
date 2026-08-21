# BlackVolt — Final Release Audit

Дата первого независимого прохода: 21 августа 2026 года.
Production во время первого прохода: `https://blackvolt.dev/`, commit `1f0e408`.

Этот документ сначала фиксирует исходное состояние **до исправлений**. Предыдущие проверки и решения не считались доказательством корректности. Andrew Stone использовался только как внешний read-only portfolio reference; проект и сайт `andrystone.com` не изменялись.

## Исходный release verdict

- Critical: **0**
- Major: **12**
- Minor: **5**
- Console errors: **0** на всех проверенных viewport
- Horizontal overflow: **0** на всех восьми обязательных viewport
- Release status: **НЕ ГОТОВ** до устранения Major

## Проверенная матрица

Реально открыты и проверены DOM/layout dimensions на:

- 1920×1080
- 1536×864
- 1440×900
- 1366×768
- 1280×720
- 430×932
- 390×844
- 375×812

Дополнительно проверена ширина 1024 px, потому что breakpoint-аудит выявил отдельный дефект header.

На обязательной матрице исходная версия не имела horizontal overflow, clipping текста, duplicate ID или недоступных изображений. Desktop/mobile изображения Andrew Stone сохраняли aspect ratio; декоративный overlap desktop-композиции оставался в пределах 15%, на mobile overlap отсутствовал.

## Critical

В первом проходе Critical-дефекты не обнаружены.

## Major — подтверждённые проблемы до исправлений

### M-01 — логотип не является прозрачным asset

`assets/logo/BlackVolt_Logo_Official.png` имеет формат TrueColor без alpha, фон полностью непрозрачный. В интерфейсе прямоугольник скрывается через `mix-blend-mode: screen`, то есть требование настоящего прозрачного logo asset не выполнено. Исходник 1254×1254 весит около 168 KB и обрезается из квадратного intrinsic ratio в горизонтальный frame. Lighthouse считает около 164 KB передачи лишними для logo.

### M-02 — fresh-load и refresh hash anchors не работают

Прямое открытие и refresh:

- `/#portfolio`: `scrollY = 0`, target находится примерно на 1220 px;
- `/#contact`: `scrollY = 0`, target находится примерно на 17 598 px.

Пользователь остаётся в Hero вместо запрошенной секции.

### M-03 — history forward не восстанавливает hash-секцию

Back возвращает к `#portfolio`, но после Forward URL меняется на `#contact`, а scroll остаётся у Portfolio. URL и видимая секция расходятся.

### M-04 — mobile sticky CTA перекрывает полезный контент

Fixed CTA занимает 48 px поверх страницы. На 375×812 его измеренный rect доходил до `bottom = 816`, то есть элемент дополнительно выходил за viewport во время transition. В длинных секциях кнопка перекрывает текст и карточки; `body` padding защищает только самый конец документа, но не текущий контент под fixed-элементом.

### M-05 — mobile lightning слишком активна в зоне текста

Canvas электрической грозы растянут на весь Hero и имеет inline opacity `0.34`. Для mobile нет отдельной маски безопасной зоны, поэтому яркие разряды могут проходить визуально за H1, текстом и CTA. Это ухудшает стабильность контраста и читаемость.

### M-06 — навигация исчезает на ширинах 801–1120 px

На `max-width: 1120px` скрываются `.nav-links`, но menu toggle появляется только на `max-width: 800px`. Подтверждено на 1024×768: все пять ссылок секций невидимы, menu toggle имеет `display: none`; остаются только language switcher и CTA. Portfolio, Packages и Process нельзя открыть из header.

### M-07 — полезные подписи слишком мелкие

Много несущих смысл элементов отображаются около 10.56–11.84 px: navigation, RU/EN, section eyebrows, «Задача / Подход / Сделано», proof labels, «Что получите», form/privacy/contact labels. Это ниже комфортного размера для реального business-сайта и особенно плохо на mobile.

### M-08 — подтверждённый недостаточный contrast footer

Lighthouse Accessibility = 96/100 на mobile и desktop. Footer secondary text имеет contrast около `3:1` (`#565c65` на `#050607`) при размере 10.88 px вместо требуемых 4.5:1. Это не субъективная претензия, а провал automated accessibility audit.

### M-09 — mobile page содержит настоящий повтор

Высота исходной страницы составляет примерно 19.7–20.0 тыс. px на 375–430 px. В Hero повторяется полный customer journey, который затем отдельно и подробнее показан в Journey. В overview «Что нужно вашему бизнесу?» на mobile повторяются подробные списки, которые сразу раскрываются в специализированных секциях Websites / Automation / Ads. Повтор увеличивает путь до цен и контакта без добавления новой информации.

### M-10 — production отдаёт soft 404

`/definitely-missing-release-audit` возвращает HTTP **200**, потому что Wrangler использует `not_found_handling: single-page-application`. Визуальный React 404 не исправляет HTTP status. Это вводит поисковые системы и monitoring в заблуждение.

### M-11 — identity в structured data расходится с central config

`src/config/site.ts` задаёт `Vladislav Panchenko`, а JSON-LD в `index.html` задаёт `Vladislav Tesla`. Публичные структурированные данные не должны расходиться с утверждённым central site config.

### M-12 — keyboard/language accessibility header неполна

Мобильное меню открывается с клавиатуры, но Escape его не закрывает (`aria-expanded` остаётся `true`). Skip link остаётся на русском после переключения на EN; `home`, `Main navigation` и `Language` захардкожены и не соответствуют активному языку. Это нарушает полный RU/EN и keyboard-проход.

## Minor — подтверждённые проблемы до исправлений

### m-01 — responsive image delivery

Lighthouse оценивает потенциальную экономию image traffic примерно в 329 KB: Andrew Stone desktop/mobile screenshots отдаются одним большим размером без `srcset`; logo также сильно больше rendered size. Layout изображений корректный, проблема только в доставке.

### m-02 — mobile performance ниже желаемого release-уровня

Исходный Lighthouse mobile: Performance 88, Accessibility 96, Best Practices 100, SEO 100. FCP ≈ 2.4 s, LCP ≈ 3.3 s, TBT ≈ 110 ms, CLS = 0. Desktop Performance = 100. Основные локальные причины: oversized logo/images и около 70 KiB неиспользованного JS на стартовом маршруте.

### m-03 — social preview использует квадратный непрозрачный logo source

`og:image` и `twitter:image` указывают на квадратный 1254×1254 asset с белым фоном при `summary_large_image`. Это валидно технически, но не оптимально для широкого social preview.

### m-04 — неверное browser autofill назначение поля контакта

Поле принимает телефон, email или `@username`, но имеет `autocomplete="email"`. Browser autofill предполагает более узкий тип данных, чем реально разрешён.

### m-05 — document color scheme описывает только dark UI

`<meta name="color-scheme" content="dark">` не отражает смешанный dark/light интерфейс и может давать неподходящие browser-controlled controls на светлых секциях.

## PASS 1 — Visual / Art Director

- Общая desktop-композиция последовательная; явного clipping/overlap в секциях нет.
- Andrew Stone layout стабилен на всех обязательных viewport; его desktop-композицию перестраивать не нужно.
- Главные визуальные блокеры: не настоящий transparent logo, mobile sticky overlay, интенсивная lightning и слишком мелкие подписи.
- Mobile заметно перегружен реальным повтором overview-контента.

## PASS 2 — UX / Client

- Суть предложения, цены, Portfolio и основной WhatsApp CTA понятны.
- Все видимые цены читаются из `src/config/pricing.ts`; старые цены не обнаружены.
- Путь к ключевым секциям ломается на tablet breakpoint 801–1120 px.
- Proof-подписи `Опубликован в production` и `Desktop + mobile`, а также отдельные `digital-*` формулировки излишне технические для обычного владельца бизнеса.

## PASS 3 — Responsive

- Восемь обязательных viewport: horizontal overflow = 0, text clipping = 0, console errors = 0.
- Portfolio: desktop overlap декоративный и ниже 15%; mobile screenshots идут отдельно без overlap.
- Обнаружен не входивший в исходную матрицу, но реальный breakpoint defect 801–1120 px.
- Mobile fixed CTA физически перекрывает viewport-content.

## PASS 4 — Functional

- Внутренние navigation clicks работают и учитывают fixed header.
- Fresh-load/refresh `#portfolio` и `#contact` не работают.
- Back работает, Forward меняет hash без нужного scroll.
- WhatsApp form validation работает; валидная форма формирует корректный `wa.me` URL.
- WhatsApp, Telegram и Andrew Stone отвечают HTTP 200.
- RU/EN переключаются и сохраняются после reload, но accessibility labels локализованы не полностью.
- Mobile menu открывается клавиатурой, Escape не закрывает.

## PASS 5 — Content

- Fake case studies, testimonials, client counts, guaranteed results и performance claims не обнаружены.
- Andrew Stone назван корректно и ведёт только на внешний `https://andrystone.com`.
- Центральный pricing config актуален; публичные цены формируются через `getPrice`.
- Обнаружены identity mismatch в JSON-LD и несколько ненужных technical/English формулировок в RU.

## PASS 6 — Performance / Technical

- Console errors/warnings = 0; broken resources = 0.
- CLS = 0.
- Lighthouse baseline: mobile `88 / 96 / 100 / 100`, desktop `100 / 96 / 100 / 100` (Performance / Accessibility / Best Practices / SEO).
- Canonical, robots, sitemap, Open Graph, Twitter metadata и security headers присутствуют.
- 404 status неверный: HTTP 200.
- Изображения Andrew Stone lazy-loaded и сохраняют aspect ratio, но не имеют responsive sources.

## План исправления release blockers

1. Создать производный transparent web export строго из утверждённого `BlackVolt_Logo_Official.png`; убрать `mix-blend-mode`, не менять исходник и бренд.
2. Добавить единый hash-scroll handler для initial load, refresh, hashchange и browser history.
3. Полностью убрать fixed mobile CTA; оставить обычные CTA в Hero, header и Contact.
4. Добавить mobile safe mask и снизить opacity lightning; скрыть повторный Hero flow на mobile.
5. Закрыть breakpoint gap header и добавить Escape handling/localized accessibility labels.
6. Поднять полезные подписи минимум до читаемого размера и исправить footer contrast.
7. Убрать на mobile только повторяющиеся overview-списки, сохранив цены, описание и CTA.
8. Переключить Cloudflare assets на настоящую `404-page` и добавить статическую branded 404.
9. Синхронизировать JSON-LD identity с `site.ts`.
10. Выполнить новый независимый аудит после fixes; при новых Critical/Major повторить цикл.

## Повторный аудит после исправлений

Дата независимого повторного прохода: 21 августа 2026 года.

### Повторный release verdict

- Critical: **0**
- Major: **0**
- Console errors/warnings: **0**
- Broken resources: **0**
- Horizontal overflow: **0**
- Text clipping: **0**
- Unexpected fixed overlays: **0**
- Fresh-load/refresh anchors: **PASS**
- Back/Forward hash navigation: **PASS**
- RU/EN visible content и accessibility labels: **PASS**
- Public prices vs central config: **PASS**
- Cloudflare missing route: **HTTP 404**
- Andrew Stone source/project: **не изменялся**

### Независимый responsive re-audit

Новый скрипт, не использующий первый список как доказательство, заново проверил 1920×1080, 1536×864, 1440×900, 1366×768, 1280×720, 430×932, 390×844 и 375×812; отдельно повторён 1024×768. На каждом размере:

- scrollWidth равен clientWidth;
- overflow/clipping/duplicate IDs отсутствуют;
- один H1, без heading-level skips;
- links/buttons имеют accessible name, form controls имеют labels;
- полезный текст меньше 12 px не найден;
- logo загружается как 600×203 alpha WebP, object-fit contain, mix-blend-mode normal;
- Portfolio содержится внутри секции, текст не пересекается со screenshots;
- desktop decorative overlap сохранён, mobile overlap равен нулю;
- fixed content overlay отсутствует.

### Functional re-audit

- Fresh open и refresh #portfolio / #contact проходят на 1366×768 и 390×844.
- Все пять navigation links работают из mobile/tablet drawer.
- Skip link является первым keyboard focus и ведёт к #main.
- Escape закрывает drawer и возвращает focus на toggle.
- WhatsApp form показывает validation и формирует корректный URL.
- RU/EN переключаются, EN не содержит кириллицы в visible body, выбор сохраняется после reload.
- Back и Forward синхронизируют URL hash и видимую секцию.
- WhatsApp, Telegram и Andrew Stone отвечают HTTP 200.

### Performance / accessibility re-audit

Финальный local Cloudflare Lighthouse:

| Profile | Performance | Accessibility | Best Practices | SEO | CLS |
|---|---:|---:|---:|---:|---:|
| Mobile | 98 | 100 | 100 | 100 | 0 |
| Desktop | 100 | 100 | 100 | 100 | 0 |

Mobile FCP ≈ 1.7 s, LCP ≈ 2.1 s, TBT ≈ 30 ms. Color contrast audit = PASS. Остаточные рекомендации Lighthouse по неиспользованному JS и дополнительному image compression не являются Critical/Major и не нарушают release gates.

### Исправления Major

- M-01: создан прозрачный производный web-export из утверждённого logo source; оригинал не изменён, blend-mask удалён.
- M-02/M-03: initial, refresh, hashchange, Back и Forward обрабатываются единым scroll handler.
- M-04: fixed mobile CTA удалён полностью.
- M-05: mobile lightning ограничена безопасной правой зоной и opacity 0.14.
- M-06: tablet breakpoint закрыт drawer-навигацией до 1120 px.
- M-07/M-08: полезные labels увеличены, footer/form/contact contrast исправлен.
- M-09: на mobile удалены только повторный Hero flow и дублирующие overview lists.
- M-10: Wrangler использует 404-page; local Cloudflare runtime отдаёт missing route со статусом 404 и noindex.
- M-11: JSON-LD identity синхронизирована с Vladislav Panchenko.
- M-12: Escape/focus и RU/EN accessibility labels исправлены.

### Verification commands

- npm run lint — PASS
- npm run typecheck — PASS
- npm run qa — PASS
- npm run build — PASS
- npm run qa:browser — PASS
- npm run deploy:dry — PASS

### Screenshot evidence

Полный pre-deploy пакет сохранён в audit-final-2/: восемь full-page screenshots, три чистых Portfolio captures, два Hero/lightning captures и tablet menu 1024×768.

На момент этой записи deploy новой версии ещё не выполнялся.
