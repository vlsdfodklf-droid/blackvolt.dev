# Публикация BlackVolt: GitHub → Cloudflare → blackvolt.dev

## 1. GitHub

Проект должен находиться в отдельном repository `blackvolt.dev`. После локальных проверок отправьте ветку `main` в GitHub. Andrew Stone и его repository не используются.

## 2. Cloudflare Pages

В Cloudflare откройте **Workers & Pages → Create → Pages → Connect to Git** и выберите только repository `blackvolt.dev`.

Параметры сборки:

- Framework preset: `Vite`.
- Production branch: `main`.
- Build command: `npm run build`.
- Build output directory: `dist`.
- Node version: 20 или новее.

Секреты frontend-проекту не нужны. Не добавляйте API-токены в repository.

## 3. Домен

В созданном проекте Pages откройте **Custom domains → Set up a custom domain** и укажите только `blackvolt.dev`. Перед подтверждением ещё раз проверьте имя домена. `andrystone.com` нельзя изменять.

Cloudflare выпустит HTTPS-сертификат и добавит/предложит нужную DNS-запись. После активации проверьте `https://blackvolt.dev`, HTTPS, редиректы, RU/EN, ссылки и форму WhatsApp.

## 4. Автоматические обновления

Каждый push в `main` запускает новую production-сборку. Сайт работает на Cloudflare независимо от включённого ноутбука.

## 5. Проверка перед push

```bash
npm run lint
npm run typecheck
npm run qa
npm run build
```

После публикации отдельно проверить мобильный экран, console errors, 404, metadata, `robots.txt`, `sitemap.xml`, WhatsApp, Telegram и сохранение языка.
