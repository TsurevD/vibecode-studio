---
title: Google AI Ecosystem Explorer — Полный каталог (42 инструмента)
status: VERIFIED
owner: AGENT 04 — Prompt & Documentation Expert
reviewer: AGENT 01, AGENT 02, AGENT 03, AGENT 05
created: 2026-12-04
updated: 2026-12-04
---

# Google AI Ecosystem Explorer — Справочный каталог (42 инструмента)

Интерактивная версия: [index.html](index.html) · Обзор и правила обновления: [README.md](README.md)

## Что изучить в первую очередь

### Уровень 1 — Базовый фундамент (изучить в первую неделю)
Получить бесплатную или недорогую среду разработки, доступ к моделям, базовую веб-аналитику и защиту бюджета.
- Инструменты: **Google Antigravity (Desktop IDE & agy CLI)**, **Google AI Studio**, **Gemini API (google-genai / @google/genai)**, **Gemini 4 (Carbon / Neon / Hydrogen)**, **NotebookLM / NotebookLM Plus**, **Google Cloud Run**, **Google Analytics 4 (GA4)**, **Looker Studio**

### Уровень 2 — Ускорение разработки, автоматизация и бесплатные GPU
Научиться запускать MVP, автоматизировать рутину без серверов, тестировать модели бесплатно и собирать данные.
- Инструменты: **Firebase (Auth, Hosting, Functions & Firebase AI Logic)**, **Cloud Firestore**, **Google Apps Script**, **Kaggle (Notebooks, Datasets & Free GPU/TPU)**, **Google Colab**, **Gemma 4 (Open-Weight: E2B / E4B / 12B / 26B MoE / 31B)**, **Google BigQuery**, **Google Search Console (GSC)**, **Google Tag Manager (GTM)**

### Уровень 3 — Масштаб, медиапродакшен и специализация (по задаче)
Подключать при росте проекта, генерации видео/аудио, мобильной разработке или корпоративных требованиях.
- Инструменты: **Vertex AI (Google Cloud)**, **Agent Development Kit (ADK)**, **Jules (Google Coding Agent)**, **Flutter**, **Google Flow**, **Veo (Google Video Generation)**, **Imagen / Nano Banana (Image Generation & Editing)**, **Google Cloud Storage (GCS)**

## Каталог по 8 категориям

### AI-модели и генеративный AI (5)
Фундаментальные модели Gemini 4, открытые модели Gemma 4, пользовательский интерфейс и подписки.

| Инструмент | Статус | Вердикт | Проверенные цены и бесплатные лимиты | Дата проверки |
| --- | --- | --- | --- | --- |
| [Gemini (Web & Mobile App)](https://gemini.google.com/) | `VERIFIED` | **Рекомендую использовать** | Бесплатно ($0) с доступом к базовым моделям Gemini и ограниченному Deep Research; расширенные лимиты и frontier-модели открываются в подписках Google AI Plus (~$4.99/мес), Pro ($19.99/мес) и Ultra ($99.99–$199.99/мес) [Проверено 2026-12-04]. | 2026-12-04 |
| [Gemini 4 (Carbon / Neon / Hydrogen)](https://ai.google.dev/gemini-api/docs) | `VERIFIED` | **Рекомендую изучить** | В Gemini API есть бесплатный тир на лёгких моделях (~10–15 RPM, до 1,500 RPD), платный API тарифицируется за 1M токенов с 50% скидкой в Batch API; в подписках — через Free / Plus / Pro ($19.99) / Ultra. Точные ставки по каждой подмодели сверять в прайсинге ai.google.dev [Проверено 2026-12-04]. | 2026-12-04 |
| [Gemma 4 (Open-Weight: E2B / E4B / 12B / 26B MoE / 31B)](https://ai.google.dev/gemma) | `VERIFIED` | **Рекомендую изучить** | $0 за веса и коммерческое использование (Apache 2.0). Также доступна в Gemini API Free Tier и через локальные движки Ollama / LM Studio / llama.cpp без оплаты за токены [Проверено 2026-12-04]. | 2026-12-04 |
| [NotebookLM / NotebookLM Plus](https://notebooklm.google/) | `VERIFIED` | **Рекомендую использовать** | Стандартная версия: $0 (до 100 блокнотов и до 50 источников в каждом). NotebookLM Plus (расширенные лимиты и функции совместной работы) включён в подписки Google AI Plus/Pro/Ultra и планы Google Workspace [Проверено 2026-12-04]. | 2026-12-04 |
| [Google AI Plans (Free / Plus / Pro / Ultra)](https://one.google.com/) | `VERIFIED` | **Полезно для отдельных задач** | Free ($0, 50 кредитов Flow/день); Google AI Plus (~$4.99/мес, ~400 GB, 200 кредитов/мес); Google AI Pro ($19.99/мес, 5 TB, 1,000 кредитов/мес, повышенные 5-ч квоты Antigravity); Google AI Ultra ($99.99–$199.99/мес, 20–30 TB, 10,000–25,000 кредитов/мес) [Проверено 2026-12-04]. | 2026-12-04 |

### AI-агенты и автоматизация (5)
Агентная разработка (Antigravity, Jules), фреймворк ADK, скриптовая автоматизация Workspace.

| Инструмент | Статус | Вердикт | Проверенные цены и бесплатные лимиты | Дата проверки |
| --- | --- | --- | --- | --- |
| [Google Antigravity (Desktop IDE & agy CLI)](https://antigravity.google/docs) | `VERIFIED` | **Рекомендую изучить** | Отдельной подписки нет: доступен бесплатный индивидуальный план и расширенные 5-часовые/недельные окна в планах Google AI Pro ($19.99/мес), Ultra ($99.99–$199.99/мес) или корпоративном Enterprise [Проверено 2026-12-04]. | 2026-12-04 |
| [Jules (Google Coding Agent)](https://jules.google/) | `VERIFIED` | **Полезно для отдельных задач** | Бесплатный базовый уровень (порядок ~15 задач/день); расширенное число одновременных задач и многоагентных потоков входит в планы Google AI Pro ($19.99) и Ultra [Проверено 2026-12-04]. | 2026-12-04 |
| [Agent Development Kit (ADK)](https://google.github.io/adk-docs/) | `VERIFIED` | **Полезно для отдельных задач** | Сам фреймворк ADK бесплатный и открытый ($0). Вы оплачиваете только вызовы моделей (через Gemini API или Vertex AI) и хостинг (например, Cloud Run Always Free) [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Apps Script](https://developers.google.com/apps-script) | `VERIFIED` | **Рекомендую использовать** | $0 для любых Google-аккаунтов (@gmail.com и Workspace). Ключевые квоты: 6 мин на запуск, ~30 одновременных выполнений веб-приложения, суточные лимиты на письма и UrlFetch (выше в корпоративном Workspace) [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Workspace AI (Gemini Agent, Meet Live Translate)](https://workspace.google.com/solutions/ai/) | `VERIFIED` | **Полезно для отдельных задач** | Не входит в бесплатный @gmail.com в полном объёме; предоставляется через платные бизнес-тарифы Google Workspace (со встроенным Gemini) или пользовательские планы Google AI Pro/Ultra для личных аккаунтов. Точную цену за место проверяйте в прайсинге Workspace [Проверено 2026-12-04]. | 2026-12-04 |

### Разработка приложений (5)
Прототипирование промптов, backend-платформы для MVP, кроссплатформенный UI и ML-ноутбуки.

| Инструмент | Статус | Вердикт | Проверенные цены и бесплатные лимиты | Дата проверки |
| --- | --- | --- | --- | --- |
| [Google AI Studio](https://aistudio.google.com/) | `VERIFIED` | **Рекомендую изучить** | Сам веб-инструмент бесплатен ($0). Предоставляет Free Tier API (~10–15 RPM, до 1,500 RPD на лёгких моделях без карты) и платный Pay-as-you-go биллинг через привязанный Cloud Billing [Проверено 2026-12-04]. | 2026-12-04 |
| [Firebase (Auth, Hosting, Functions & Firebase AI Logic)](https://firebase.google.com/) | `VERIFIED` | **Рекомендую использовать** | План Spark ($0): Auth (щедрые бесплатные лимиты), Hosting (ограниченный трафик/место), Firestore (1 GB, 50k чтений / 20k записей в день), FCM/Crashlytics бесплатно. План Blaze (Pay-as-you-go) обязателен для Cloud Functions и ряда сервисов, но сохраняет бесплатные квоты [Проверено 2026-12-04]. | 2026-12-04 |
| [Firebase Studio](https://firebase.google.com/) | `DEPRECATED` | **Пока не стоит тратить время** | Недоступно для новых проектов — создание новых рабочих пространств отключено [Проверено 2026-12-04]. | 2026-12-04 |
| [Flutter](https://flutter.dev/) | `VERIFIED` | **Рекомендую использовать** | 100% Free и Open Source (BSD-лицензия). Никаких ограничений на коммерческие проекты нет; платите только за аккаунты публикации Apple App Store ($99/год) и Google Play ($25 разово) [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Colab](https://colab.research.google.com/) | `VERIFIED` | **Рекомендую использовать** | Free ($0, T4 при наличии, до 12 ч, таймаут ~90 мин); Pay-As-You-Go ($9.99 за 100 CU / $49.99 за 500 CU, срок 90 дней); Colab Pro ($9.99/мес, 100 CU); Colab Pro+ ($49.99/мес, 600 CU, фоновая работа до 24 ч) [Проверено 2026-12-04]. | 2026-12-04 |

### API и интеграции (5)
Программные интерфейсы к моделям, корпоративный ML, очереди событий, управление API и аудит скорости.

| Инструмент | Статус | Вердикт | Проверенные цены и бесплатные лимиты | Дата проверки |
| --- | --- | --- | --- | --- |
| [Gemini API (google-genai / @google/genai)](https://ai.google.dev/gemini-api/docs) | `VERIFIED` | **Рекомендую изучить** | Free Tier: ~10–15 RPM и до ~1,500 RPD на лёгких моделях (Flash / Flash-Lite / Gemma) без карты. Paid Tier (через Cloud Billing): оплата за 1M входных/выходных токенов, Batch API даёт скидку 50%, обучение на данных клиента в Paid Tier отключено [Проверено 2026-12-04]. | 2026-12-04 |
| [Vertex AI (Google Cloud)](https://cloud.google.com/vertex-ai) | `VERIFIED` | **Полезно для отдельных задач** | Бесплатного постоянного тарифа нет. Оплата по токенам и ресурсам GCP (можно использовать приветственный триал $300 в течение 90 дней для новых аккаунтов Google Cloud, если условия применимы) [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Cloud Pub/Sub](https://cloud.google.com/pubsub) | `VERIFIED` | **Полезно для отдельных задач** | Always Free: 10 GB объёма сообщений в месяц бесплатно (при наличии активного Cloud Billing аккаунта); сверх лимита — оплата по гигабайтам трафика [Проверено 2026-12-04]. | 2026-12-04 |
| [Apigee API Management](https://cloud.google.com/apigee) | `VERIFIED` | **Пока не стоит тратить время** | Постоянного бесплатного тарифа для продакшена нет; доступна только временная оценка через пробные песочницы или стартовые кредиты GCP ($300) [Проверено 2026-12-04]. | 2026-12-04 |
| [PageSpeed Insights & Lighthouse API](https://developers.google.com/speed/docs/insights/v5/get-started) | `VERIFIED` | **Рекомендую использовать** | Бесплатно ($0) как через веб-интерфейс, так и через публичный API: лимит 24,000 запросов в день на проект (и порядка 400 запросов за 100 секунд) при использовании API-ключа Google Cloud [Проверено 2026-12-04]. | 2026-12-04 |

### Базы данных и аналитика (5)
Хранение данных от мобильного NoSQL и OLTP Postgres до глобальных и аналитических DWH.

| Инструмент | Статус | Вердикт | Проверенные цены и бесплатные лимиты | Дата проверки |
| --- | --- | --- | --- | --- |
| [Google BigQuery](https://cloud.google.com/bigquery) | `VERIFIED` | **Рекомендую изучить** | Always Free: 10 GiB активного хранения в месяц и 1 TiB обработки данных SQL-запросами в месяц (также доступен BigQuery Sandbox без карты с ограничениями). Сверх квоты: on-demand ~$6.25 за 1 TiB просканированных данных [Проверено 2026-12-04]. | 2026-12-04 |
| [Cloud Firestore](https://firebase.google.com/docs/firestore) | `VERIFIED` | **Полезно для отдельных задач** | Бесплатный уровень (Spark / Always Free): 1 GB хранения, 50,000 чтений/день, 20,000 записей/день, 20,000 удалений/день [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Cloud SQL (PostgreSQL / MySQL)](https://cloud.google.com/sql) | `VERIFIED` | **Есть более выгодная альтернатива** | Постоянный Free Tier отсутствует. Тарификация почасовая по выбранному инстансу vCPU/RAM и диску (возможен запуск за счёт стартового триала GCP $300 на 90 дней) [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Cloud Spanner](https://cloud.google.com/spanner) | `VERIFIED` | **Пока не стоит тратить время** | Free Instance (до 10 GB хранения и ограниченные ресурсы) — $0 строго для тестирования и обучения. Продакшен-режим тарифицируется по узлам/PU и стоит значительно дороже обычного Postgres [Проверено 2026-12-04]. | 2026-12-04 |
| [AlloyDB for PostgreSQL](https://cloud.google.com/alloydb) | `VERIFIED` | **Пока не стоит тратить время** | Бесплатного тарифа нет (Free Tier отсутствует); непрерывная оплата за vCPU, память и хранилище в GCP [Проверено 2026-12-04]. | 2026-12-04 |

### Облачная инфраструктура (5)
Бессерверные контейнеры, виртуальные машины, объектное хранилище и бесплатные облачные GPU/TPU.

| Инструмент | Статус | Вердикт | Проверенные цены и бесплатные лимиты | Дата проверки |
| --- | --- | --- | --- | --- |
| [Google Cloud Platform (GCP & Always Free Tier)](https://cloud.google.com/free) | `VERIFIED` | **Рекомендую изучить** | Always Free — бессрочные ежемесячные квоты на Cloud Run, Compute Engine e2-micro, Cloud Storage, Firestore, BigQuery и Pub/Sub (в установленных регионах, с обязательной привязкой карты). Новым пользователям может быть доступен триал $300 на 90 дней [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Cloud Run](https://cloud.google.com/run) | `VERIFIED` | **Рекомендую изучить** | Always Free: 2M запросов/мес, 180,000 vCPU-сек/мес, 360,000 GiB-сек/мес, 1 GB исходящего трафика из Северной Америки/мес (в поддерживаемых регионах, с привязанным биллингом) [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Compute Engine (VM / e2-micro Always Free)](https://cloud.google.com/compute) | `VERIFIED` | **Есть более выгодная альтернатива** | Always Free: 1 non-spot e2-micro в us-central1 / us-east1 / us-west1, 30 GB-месяцев Standard persistent disk (НЕ Balanced и НЕ SSD), 1 GB egress (или особые правила Standard Tier) [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Cloud Storage (GCS)](https://cloud.google.com/storage) | `VERIFIED` | **Полезно для отдельных задач** | Always Free: 5 GB Standard Storage (в регионах us-central1, us-east1, us-west1), 5,000 Class A и 50,000 Class B операций в месяц [Проверено 2026-12-04]. | 2026-12-04 |
| [Kaggle (Notebooks, Datasets & Free GPU/TPU)](https://www.kaggle.com/docs/notebooks) | `VERIFIED` | **Рекомендую использовать** | $0 (полностью бесплатно): плавающая недельная квота GPU от 30 ч/нед (NVIDIA T4 x2), TPU ~20 ч/нед; сброс по субботам в 00:00 UTC; длина сессии макс. 12 ч (GPU/CPU) / 9 ч (TPU) [Проверено 2026-12-04]. | 2026-12-04 |

### Видео, изображения и аудио (6)
Генерация кинематографичного видео, изображений, музыки, интерактивных миров и бизнес-роликов.

| Инструмент | Статус | Вердикт | Проверенные цены и бесплатные лимиты | Дата проверки |
| --- | --- | --- | --- | --- |
| [Veo (Google Video Generation)](https://deepmind.google/technologies/veo/) | `VERIFIED` | **Полезно для отдельных задач** | Ограниченный доступ через бесплатные кредиты (50/день в Google Flow) и Gemini App; 1080p/4K и большие объёмы — по кредитам Google AI Plus ($4.99) / Pro ($19.99, 1,000 кр.) / Ultra ($99.99–$199.99, 10k–25k кр.) или через API [Проверено 2026-12-04]. | 2026-12-04 |
| [Imagen / Nano Banana (Image Generation & Editing)](https://deepmind.google/technologies/imagen/) | `VERIFIED` | **Рекомендую использовать** | Базовая генерация доступна бесплатно в Gemini App и через 50 ежедневных кредитов Google Flow; массовый продакшен и апскейл — через Google AI Pro/Ultra или платный API [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Flow](https://labs.google/flow) | `VERIFIED` | **Полезно для отдельных задач** | Free: 50 кредитов/день; Google AI Plus: 200 кредитов/мес; Pro ($19.99): 1,000 кредитов/мес; Ultra ($99.99–$199.99): 10,000–25,000 кредитов/мес [Проверено 2026-12-04]. | 2026-12-04 |
| [Lyria (Google Music & Audio Generation)](https://deepmind.google/technologies/lyria/) | `VERIFIED` | **Полезно для отдельных задач** | Встроена в Gemini App, Google Flow (по кредитам плана) и Google AI Studio [Проверено 2026-12-04]. | 2026-12-04 |
| [Genie 4 (Interactive World Model)](https://ai.google.dev/gemini-api/docs) | `VERIFIED` | **Пока не стоит тратить время** | Доступна через Gemini Interactions API (проверяйте актуальную тарификацию и квоты в ai.google.dev) [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Vids](https://workspace.google.com/products/vids/) | `VERIFIED` | **Полезно для отдельных задач** | Входит в поддерживаемые платные планы Google Workspace (недоступен в полном AI-режиме на бесплатном @gmail.com) [Проверено 2026-12-04]. | 2026-12-04 |

### Инструменты для бизнеса и маркетинга (6)
Веб-аналитика, управление тегами, BI-дашборды, SEO, реклама и локальное присутствие бизнеса.

| Инструмент | Статус | Вердикт | Проверенные цены и бесплатные лимиты | Дата проверки |
| --- | --- | --- | --- | --- |
| [Google Analytics 4 (GA4)](https://analytics.google.com/) | `VERIFIED` | **Рекомендую использовать** | GA4 Standard — $0 (бесплатно, с базовыми лимитами хранения/сэмплирования; корпоративный GA4 360 — платный) [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Tag Manager (GTM)](https://tagmanager.google.com/) | `VERIFIED` | **Рекомендую использовать** | Веб-контейнер GTM полностью бесплатен ($0) [Проверено 2026-12-04]. | 2026-12-04 |
| [Looker Studio](https://lookerstudio.google.com/) | `VERIFIED` | **Рекомендую изучить** | Looker Studio полностью бесплатен ($0) для создания и просмотра отчётов (существует также платный корпоративный уровень Looker Studio Pro для командного администрирования) [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Search Console (GSC)](https://search.google.com/search-console/) | `VERIFIED` | **Рекомендую использовать** | Полностью бесплатно ($0) для любого количества ваших сайтов [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Ads & Google Ads API](https://ads.google.com/) | `VERIFIED` | **Полезно для отдельных задач** | Сам интерфейс и API-доступ бесплатны, но платится рекламный бюджет (CPC/CPM). Developer Token для API начинается с тестового уровня (Test Account на фиктивных данных); для работы с реальными аккаунтами нужно одобрение токена [Проверено 2026-12-04]. | 2026-12-04 |
| [Google Business Profile & Merchant Center](https://www.google.com/business/) | `VERIFIED` | **Рекомендую использовать** | Создание профиля и загрузка товарных фидов в Merchant Center — $0 (бесплатно); API бесплатны в рамках стандартных квот проекта GCP (требуется верификация локаций/сайта) [Проверено 2026-12-04]. | 2026-12-04 |

## Где инструменты Google дублируют друг друга

- **Где писать промпты и запускать код с AI** (Google AI Studio / Google Antigravity (Desktop IDE & agy CLI) / Jules (Google Coding Agent) / Firebase Studio): AI Studio — быстрая песочница промптов и ключей API; Antigravity — полноценная агентная IDE/CLI по всему репозиторию; Jules — фоновый GitHub PR-агент; Firebase Studio — закрывается (DEPRECATED 2027-03-22).
- **Чат vs API vs Облачный ML** (Gemini (Web & Mobile App) / Gemini API (google-genai / @google/genai) / Vertex AI (Google Cloud)): Gemini App — готовый чат по подписке для человека; Gemini API — быстрый REST/SDK для стартапов и MVP (есть Free Tier); Vertex AI — корпоративный GCP с SLA, VPC и приватностью.
- **Хранение данных и Бэкенд** (Cloud Firestore / Google Cloud SQL (PostgreSQL / MySQL) / Google Cloud Spanner / AlloyDB for PostgreSQL / Firebase (Auth, Hosting, Functions & Firebase AI Logic)): Для MVP выбирайте Firestore (есть бесплатные квоты) или внешние Neon/Supabase; Cloud SQL и AlloyDB не имеют постоянного Free Tier; Spanner нужен только при глобальной нагрузке.
- **Бесплатные вычисления для ML/AI** (Kaggle (Notebooks, Datasets & Free GPU/TPU) / Google Colab): Kaggle даёт стабильные ~30 ч/нед T4 x2 при $0; Colab выигрывает связкой с Google Drive, Python 3.13 и платным доступом к A100/H100 (но Free-квоты плавающие).
- **Автоматизация бизнеса и Workspace** (Google Apps Script / Google Workspace AI (Gemini Agent, Meet Live Translate) / Google Cloud Pub/Sub): Apps Script — бесплатная автоматизация Gmail/Sheets/Docs кодом; Workspace AI — встроенные AI-помощники без кода по подписке; Pub/Sub — шина событий для распределённых сервисов.
- **Генерация видео и медиа** (Veo (Google Video Generation) / Google Flow / Google Vids / Genie 4 (Interactive World Model)): Veo — базовая видеомодель; Flow — профессиональная студия сборки сцен и персонажей поверх Veo/Imagen; Vids — быстрые бизнес-презентации и видеоитоги встреч в Workspace; Genie 4 — интерактивные миры 24 fps.

## Сценарные сравнения

### Google AI Studio vs Google Antigravity
Где тестировать промпты, а где разрабатывать полноценные приложения

| Сценарий применения | Google AI Studio | Google Antigravity | Итоговый выбор |
| --- | --- | --- | --- |
| Быстрая проверка промпта и параметров Gemini 4 | Мгновенный веб-интерфейс, настройка ThinkingConfig и экспорт кода SDK | Избыточно запускать IDE ради одного промпта | AI Studio |
| Создание и рефакторинг многофайлового сайта/MVP | Только генерация фрагментов и веб-прототипов без локального Git/тестов | Полноценная agent-first IDE + agy CLI, тесты, Git, MCP и субагенты | Antigravity |
| Получение GEMINI_API_KEY для своего бэкенда | Основная точка выпуска ключей и проверки биллинга Free/Tier 1–3 | Не заменяет AI Studio для управления API-ключами | AI Studio |
| Автоматизация по расписанию и браузерные сценарии | Отсутствует встроенный браузерный агент и локальный раннер | Встроенный браузерный субагент, /schedule и Python Workflows | Antigravity |
| Бюджет на старте ($0) | Полностью бесплатный доступ и Free Tier API (с оговоркой приватности) | Индивидуальный план Free + привязка к Google AI Pro ($19.99) при росте | Оба на старте ($0) |

### Gemini App vs Gemini API vs Vertex AI
Чат для личной работы vs быстрый API стартапа vs корпоративное облако

| Сценарий | Gemini App (gemini.google) | Gemini API (AI Studio) | Vertex AI (GCP) | Что выбрать |
| --- | --- | --- | --- | --- |
| Личная продуктивность, тексты, Deep Research | Готовый интерфейс, память, интеграция с Google-аккаунтом | Требует написания своего клиента | Требует настройки GCP-проекта и IAM | Gemini App |
| Запуск MVP / SaaS с AI-функциями | Не подходит (нет программного API) | Старт за 5 минут по API-ключу, Free Tier для прототипов | Сложнее настройка IAM и биллинга | Gemini API |
| Коммерческий продукт с ПДн и строгим NDA | Ограниченный контроль хранения на личном плане | На Paid Tier обучение на данных отключено, но базовый SLA | Полный VPC, KMS, регион хранения, аудит IAM, BAA/Enterprise | Vertex AI |
| Оплата и экономия | Фиксированная подписка ($0 / $4.99 / $19.99) | Free Tier ($0) или оплата за 1M токенов + Batch API (-50%) | Оплата по токенам GCP + возможность списания $300 триала | Gemini API для старта |

### Firebase vs Cloud Run + Neon/Supabase
Выбор бэкенда для веб-приложений, мобильных клиентов и AI-сервисов

| Сценарий | Firebase (Firestore + Auth + AI Logic) | Cloud Run + Neon / Supabase (Postgres) | Вывод для проекта |
| --- | --- | --- | --- |
| Мобильное или realtime-приложение (Flutter) | Нативные SDK, офлайн-синк, Push FCM и Auth из коробки | Требует больше ручной склейки клиентского кэша | Firebase |
| Сложные SQL-запросы, отчёты, JOIN и аналитика | NoSQL Firestore не поддерживает сложные SQL JOIN и агрегации | Полноценный PostgreSQL (SQL, транзакции, pgvector) | Cloud Run + Neon / Supabase |
| Коммерческий MVP с $0 бюджетом | Firestore Free (50k чтений/день), но Storage требует карту Blaze | Cloud Run (2M req/мес) + Neon (1 GB) или Supabase (50k MAU) | Supabase/Neon для SQL; Firebase для NoSQL/Mobile |
| Зависимость от провайдера (Vendor Lock-in) | Высокая привязка к API Firestore и Firebase Rules | Минимальная: стандартный Docker (Cloud Run) и SQL Postgres | Cloud Run + Postgres |

### BigQuery vs Cloud SQL vs Внешние аналоги (DuckDB / ClickHouse)
Когда нужен облачный DWH, а когда обычная база или локальная аналитика

| Сценарий | BigQuery | Cloud SQL (Postgres) | DuckDB / ClickHouse (Альтернатива) | Рекомендация |
| --- | --- | --- | --- | --- |
| Обычная транзакционная БД сайта (юзеры, заказы) | Не подходит (OLAP, высокая задержка точечных вставок) | Подходит, но НЕТ бесплатного тарифа | Neon / Supabase Free (Postgres $0) | Neon / Supabase Free |
| Аналитика сырых событий GA4 + миллионы строк | Нативный экспорт GA4 и 1 TiB запросов/мес бесплатно | Упирается в диск и CPU при тяжёлых аналитических JOIN | ClickHouse (требует VPS/Cloud) или DuckDB локально | BigQuery (Always Free) |
| Анализ локальных CSV/Parquet на ноутбуке | Загрузка в облако, лимит 1 TiB, биллинг при ошибках ($6.25/TiB) | Избыточно и платно | DuckDB локально ($0, без сети, мгновенно) | DuckDB локально |
| Связка с бесплатными BI-дашбордами | Нативный быстрый коннектор к Looker Studio | Требует контроля нагрузки на продакшен-БД | Дополнительные коннекторы | BigQuery + Looker Studio |

### Kaggle vs Google Colab vs Локальный Ollama
Где бесплатно запускать обучение, эксперименты и локальные LLM

| Сценарий | Kaggle Notebooks | Google Colab | Ollama / LM Studio локально | Лучший выбор |
| --- | --- | --- | --- | --- |
| Обучение/тесты на GPU при $0 бюджете | Стабильная квота от 30 ч/нед (T4 x2), сессия до 12 ч | Плавающий доступ к T4, может отключиться при нагрузке | Только если у вас уже есть RTX/Mac с 16+ GB | Kaggle |
| Нужны A100/H100 на пару часов без аренды VPS | Только T4 x2 и TPU | Pay-As-You-Go ($9.99 за 100 CU) или Pro/Pro+ | Недоступно на обычном ПК | Google Colab (PayG) |
| Приватная работа с кодом и документами без интернета | Публичная/облачная песочница, лимит 12 ч | Облачная среда, данные уходят в Google | 100% приватно на вашем ПК, $0 за токены | Ollama / LM Studio |
| Интеграция в локальные скрипты и Antigravity | Веб-ноутбуки / Kaggle API | Есть предустановленный agy CLI в среде | Локальный OpenAI-совместимый API на 127.0.0.1 | Ollama |

