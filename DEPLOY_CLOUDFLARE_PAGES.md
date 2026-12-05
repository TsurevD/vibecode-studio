---
title: Публикация Google AI Ecosystem Explorer на Cloudflare Pages ($0) и SEO-рост
status: VERIFIED
owner: AGENT 04 & AGENT 03
reviewer: AGENT 01
created: 2026-12-05
updated: 2026-12-05
sources:
  - SRC-024
  - SRC-034
---

# Публикация Explorer на Cloudflare Pages (`$0/мес`) и привлечение трафика

Папка `ECOSYSTEM_EXPLORER/` полностью готова к деплою как статический сайт на **Cloudflare Pages** (безлимитный трафик и коммерческое использование разрешено на `$0`, `SRC-024`).

---

## 1. Деплой за 5 минут (`$0`)

1. **Замените домен-заглушку:** в [robots.txt](robots.txt) и [sitemap.xml](sitemap.xml) замените `https://your-domain.example/` на ваш реальный домен (или `<project>.pages.dev`).
2. **Подключите Cloudflare Pages:**
   - Способ A (через Git): подключите репозиторий в *Cloudflare Dashboard → Workers & Pages → Create → Pages*, укажите корневую папку сборки **`AI-KNOWLEDGE-BASE/GOOGLE_AI/ECOSYSTEM_EXPLORER`**, команда сборки — пустая (статические файлы готовы).
   - Способ B (через CLI без настройки CI):
     ```bash
     npx wrangler pages deploy "AI-KNOWLEDGE-BASE/GOOGLE_AI/ECOSYSTEM_EXPLORER" --project-name google-ai-explorer
     ```
3. **Заголовки безопасности:** файл [_headers](_headers) автоматически подхватывается Cloudflare Pages.

---

## 2. Подключение аналитики и индексации (`$0`)

1. **Google Search Console (`SRC-034`):** подтвердите домен через DNS TXT и отправьте `sitemap.xml`.
2. **Google Analytics 4 + GTM (`SRC-034`):** вставьте тег GTM перед `</head>` в `index.html`, чтобы видеть переходы по вкладкам, поиск и шаги обучения.

---

## 3. Автомониторинг обновлений и программа привлечения пользователей

- **Автоматическая проверка обновлений (`$0`):** шаблон [automation/check-google-updates.yml.example](automation/check-google-updates.yml.example) запускает ежедневную проверку официальных changelog в GitHub Actions (`2,000` бесплатных минут/мес).
- **SEO-страницы роста (следующий этап):** для кратного роста поискового трафика сгенерируйте статические HTML-страницы под сравнения (`/compare/ai-studio-vs-antigravity.html`), лимиты (`/free-limits/bigquery.html`) и радар отключений (`/deprecations.html`), плюс английскую версию `en/`.
- **Воронка из контента:** публикуйте короткие разборы в `Video Studio` (Remotion) со ссылками через `Сокращатель` (`gtags.link`) прямо на нужную вкладку (например, `#wizard:mvp-web-app:free:public` или `#learn`).
