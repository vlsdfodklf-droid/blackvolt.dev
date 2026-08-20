# Публикация BlackVolt: GitHub → Cloudflare Workers → blackvolt.dev

## 1. GitHub

Проект должен находиться в отдельном repository `blackvolt.dev`. После локальных проверок отправьте ветку `main` в GitHub. Andrew Stone и его repository не используются.

## 2. Cloudflare Workers Static Assets

Production-конфигурация хранится в `wrangler.jsonc`. Она публикует папку `dist`, включает SPA fallback и привязывает только Custom Domain `blackvolt.dev`. Ручной проверенный выпуск:

```bash
npm run deploy:dry
npm run deploy
```

Для автоматической публикации откройте **Workers & Pages → blackvolt-dev → Settings → Builds → Connect** и выберите только repository `blackvolt.dev`.

Параметры Workers Builds:

- Framework preset: `Vite`.
- Production branch: `main`.
- Build command: `npm run build`.
- Deploy command: `npx wrangler deploy`.
- Node version: 20 или новее.

Секреты frontend-проекту не нужны. Не добавляйте API-токены в repository.

## 3. Домен

Custom Domain описан в `wrangler.jsonc` как `blackvolt.dev`. Перед каждым deploy проверьте это значение. `andrystone.com` нельзя изменять.

Cloudflare создаёт нужную DNS-запись и выпускает HTTPS-сертификат. После активации проверьте `https://blackvolt.dev`, HTTPS, RU/EN, ссылки и форму WhatsApp.

## 4. Автоматические обновления

После подключения Workers Builds каждый push в `main` запускает новую production-сборку. Сайт работает на Cloudflare независимо от включённого ноутбука.

## 5. Проверка перед push

```bash
npm run lint
npm run typecheck
npm run qa
npm run build
```

После публикации отдельно проверить мобильный экран, console errors, 404, metadata, `robots.txt`, `sitemap.xml`, WhatsApp, Telegram и сохранение языка.
