# BlackVolt

Коммерческий двуязычный сайт BlackVolt — Digital Systems & Automation. Проект полностью отдельный от Andrew Stone и использует его только как правдивую ссылку в портфолио.

## Запуск

Нужен Node.js 20 или новее.

```bash
npm install
npm run dev
```

Vite покажет локальный адрес. Чтобы остановить сервер, нажмите `Ctrl+C` в его терминале.

## Проверка и production-сборка

```bash
npm run lint
npm run typecheck
npm run qa
npm run build
```

Готовые production-файлы появятся в `dist/`. Локальная проверка сборки:

```bash
npm run preview
```

## Что и где менять

- Цены: `src/config/pricing.ts`. Каждая цена меняется в одном месте.
- Телефон, WhatsApp, Telegram, домен, имя и будущий email: `src/config/site.ts`.
- Чтобы добавить email, замените `email: null` на строку с реальным адресом и выведите поле в нужном компоненте.
- Основные тексты RU/EN: `src/i18n/translations.ts`.
- Состав и описание услуг и пакетов: `src/config/services.ts`.
- Логотип: замените оба файла `assets/logo/BlackVolt_Logo_Official.png` и `public/assets/logo/BlackVolt_Logo_Official.png` одним и тем же утверждённым изображением. Не меняйте айдентику без отдельного решения.
- Новый кейс: добавьте данные в централизованный config и отдельный элемент в секцию portfolio. Публикуйте только реальные факты и результаты.

## Как обновить сайт

1. Измените нужный config или текст.
2. Запустите все четыре проверки выше.
3. Проверьте RU/EN, мобильную версию, ссылки и форму.
4. Сделайте commit и push в `main`.
5. Cloudflare Workers Builds автоматически соберёт и опубликует новую версию. До подключения Builds безопасный ручной выпуск выполняется командой `npm run deploy`.

Подробная настройка production описана в `docs/DEPLOYMENT.md`. Правила визуальной системы — в `docs/BRAND.md`.
