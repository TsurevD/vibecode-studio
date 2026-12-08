window.GOOGLE_TOOLS_PART2 = [
  // ======================== 5. Базы данных и аналитика ========================
  {
    id: "bigquery",
    name: "Google BigQuery",
    officialUrl: "https://cloud.google.com/bigquery",
    categoryId: "databases-analytics",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-008", "SRC-028"],
    simpleExplanation: "Бессерверное аналитическое хранилище данных (DWH): позволяет за секунды выполнять SQL-запросы по миллионам и миллиардам строк без покупки и настройки серверов.",
    capabilities: [
      "SQL-анализ гигантских таблиц и сырых событий (включая нативный экспорт из GA4)",
      "Встроенные ML-функции прямо на SQL (BigQuery ML) и вызовы Gemini по строкам таблицы",
      "Прямая интеграция с Looker Studio, Google Sheets (Connected Sheets) и Google Colab"
    ],
    bestFor: [
      "Хранения и анализа сырых событий сайта/приложения из GA4 и рекламных логов",
      "Сквозной бизнес-аналитики, объединяющей маркетинг, продажи и продукт"
    ],
    useCases: [
      "Бесплатный экспорт сырых событий из GA4 в BigQuery и построение дашбордов в Looker Studio без сэмплирования",
      "Анализ когорт удержания и LTV за год по миллионам транзакций"
    ],
    pros: [
      "Щедрый Always Free уровень (10 GiB хранения + 1 TiB сканирования запросов в месяц)",
      "Нулевое администрирование — просто загружаете таблицы и пишете SQL",
      "Лучшая в классе связка с GA4 и Looker Studio"
    ],
    cons: [
      "НЕ подходит как обычная OLTP-база сайта для частых мелких INSERT/UPDATE",
      "Неаккуратный SELECT * по огромной таблице может быстро сжечь бесплатный 1 TiB (далее $6.25 за TiB)"
    ],
    pricingAndFreeLimits: "Always Free: 10 GiB активного хранения в месяц и 1 TiB обработки данных SQL-запросами в месяц (также доступен BigQuery Sandbox без карты с ограничениями). Сверх квоты: on-demand ~$6.25 за 1 TiB просканированных данных [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Всегда используйте партиционирование по дате и выбирайте конкретные колонки вместо SELECT *",
      "Настройте максимальный лимит байтов на запрос (maximum_bytes_billed) для защиты бюджета"
    ],
    analogues: {
      google: ["cloud-sql", "looker-studio"],
      competitors: ["ClickHouse", "DuckDB (локально)", "Snowflake", "Amazon Redshift"]
    },
    integrations: ["ga4", "looker-studio", "google-colab", "vertex-ai", "cloud-pubsub"],
    projectExamples: [
      "Сквозная маркетинговая аналитика GA4 + Google Ads + CRM",
      "Продуктовая аналитика мобильного приложения без ограничений стандартных отчётов"
    ],
    verdict: "Рекомендую изучить",
    verdictReason: "Маст-хэв для аналитики данных и маркетинга: бесплатного 1 TiB в месяц хватает большинству малых и средних проектов.",
    costTier: 1,
    scores: {
      practicality: 9,
      simplicity: 7,
      costValue: 9,
      timeSaving: 8,
      integration: 10,
      commercialPotential: 9,
      uniqueness: 9
    },
    overlaps: ["cloud-sql"]
  },
  {
    id: "cloud-firestore",
    name: "Cloud Firestore",
    officialUrl: "https://firebase.google.com/docs/firestore",
    categoryId: "databases-analytics",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-028"],
    simpleExplanation: "Быстрая облачная NoSQL-база данных документов (коллекции и JSON-документы), которая умеет синхронизировать данные на экранах пользователей в реальном времени и работать офлайн.",
    capabilities: [
      "Мгновенная синхронизация данных в реальном времени для веб- и мобильных клиентов",
      "Автоматический офлайн-кэш в SDK для iOS, Android, Flutter и Web",
      "Векторный поиск (vector search) и нативные правила безопасности Firebase Rules"
    ],
    bestFor: [
      "Чатов, трекеров, мобильных приложений на Flutter и совместных интерфейсов реального времени",
      "Прототипов, где структура данных похожа на JSON-документы и не требует сложных SQL JOIN"
    ],
    useCases: [
      "Бэкенд мобильного приложения на Flutter с офлайн-режимом",
      "Живая лента уведомлений и статусов задач в веб-приложении"
    ],
    pros: [
      "Постоянный бесплатный уровень: 1 GB хранения, 50,000 чтений, 20,000 записей и 20,000 удалений в день",
      "Готовая офлайн-синхронизация без написания своего API"
    ],
    cons: [
      "Нет полноценных SQL JOIN, GROUP BY и сложных реляционных отчётов",
      "Ошибки в бесконечных циклах чтения на клиенте могут резко сжечь дневную квоту"
    ],
    pricingAndFreeLimits: "Бесплатный уровень (Spark / Always Free): 1 GB хранения, 50,000 чтений/день, 20,000 записей/день, 20,000 удалений/день [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Тщательно проектируйте структуру документов под запросы и ограничивайте клиентские подписки"
    ],
    analogues: {
      google: ["cloud-sql", "firebase"],
      competitors: ["Supabase (Postgres)", "Neon (Postgres)", "MongoDB Atlas"]
    },
    integrations: ["firebase", "flutter", "cloud-run", "gcp-core"],
    projectExamples: [
      "Мобильное приложение с офлайн-доступом",
      "Realtime-чат или доска задач"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Отлично для Flutter и realtime-NoSQL за $0, но для классических веб-сервисов со сложными связями и SQL-отчётами выгоднее Neon или Supabase.",
    costTier: 1,
    scores: {
      practicality: 8,
      simplicity: 8,
      costValue: 8,
      timeSaving: 8,
      integration: 9,
      commercialPotential: 8,
      uniqueness: 7
    },
    overlaps: ["cloud-sql", "firebase"]
  },
  {
    id: "cloud-sql",
    name: "Google Cloud SQL (PostgreSQL / MySQL)",
    officialUrl: "https://cloud.google.com/sql",
    categoryId: "databases-analytics",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-033"],
    simpleExplanation: "Управляемый сервер классических реляционных баз данных PostgreSQL, MySQL или SQL Server внутри Google Cloud с автобэкапами и репликами.",
    capabilities: [
      "Полноценный управляемый PostgreSQL / MySQL / SQL Server в вашей приватной сети GCP",
      "Автоматические бэкапы, point-in-time recovery, высокая доступность (HA) и патчи безопасности",
      "Поддержка pgvector для хранения AI-эмбеддингов и нативное подключение из Cloud Run"
    ],
    bestFor: [
      "Зрелых коммерческих проектов в Google Cloud с постоянной нагрузкой и требованиями VPC/SLA",
      "Приложений, которым нужен классический управляемый PostgreSQL внутри периметра GCP"
    ],
    useCases: [
      "Продакшен-БД интернет-магазина или SaaS, развёрнутого на Cloud Run с оборотом и SLA"
    ],
    pros: [
      "Стандартный SQL без vendor lock-in и высокая надёжность внутри GCP"
    ],
    cons: [
      "НЕТ постоянного бесплатного тарифа (после окончания $300 триала платите почасово даже при нулевом трафике)",
      "Существенно дороже для старта и MVP, чем serverless Postgres (Neon / Supabase)"
    ],
    pricingAndFreeLimits: "Постоянный Free Tier отсутствует. Тарификация почасовая по выбранному инстансу vCPU/RAM и диску (возможен запуск за счёт стартового триала GCP $300 на 90 дней) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требует активного биллинга GCP и контроля остановки/размера инстансов"
    ],
    analogues: {
      google: ["cloud-firestore", "alloydb", "cloud-spanner"],
      competitors: ["Neon (есть Free Tier 1 GB)", "Supabase (есть Free Tier 500 MB)", "AWS RDS"]
    },
    integrations: ["cloud-run", "gcp-core", "vertex-ai", "bigquery"],
    projectExamples: [
      "Продакшен-бэкенд коммерческого SaaS в GCP"
    ],
    verdict: "Есть более выгодная альтернатива",
    verdictReason: "На старте и для MVP используйте бесплатные Neon (1 GB) или Supabase (500 MB) — вы сэкономите 100% затрат на БД, а позже легко перенесёте Postgres дампом в Cloud SQL.",
    costTier: 3,
    scores: {
      practicality: 7,
      simplicity: 6,
      costValue: 3,
      timeSaving: 7,
      integration: 9,
      commercialPotential: 9,
      uniqueness: 4
    },
    overlaps: ["cloud-firestore", "alloydb", "cloud-spanner"]
  },
  {
    id: "cloud-spanner",
    name: "Google Cloud Spanner",
    officialUrl: "https://cloud.google.com/spanner",
    categoryId: "databases-analytics",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-033"],
    simpleExplanation: "Сверхмощная глобально распределённая база данных, которая выдерживает миллионы операций по всему миру с абсолютной согласованностью транзакций, но стоит дорого в продакшене.",
    capabilities: [
      "Глобальное масштабирование по регионам и континентам с внешне-согласованными транзакциями (TrueTime)",
      "Поддержка GoogleSQL и PostgreSQL-интерфейса",
      "Бесплатный тестовый инстанс (Free Instance до 10 GB) для обучения и прототипирования"
    ],
    bestFor: [
      "Глобальных финтех-платформ, игр с миллионами игроков и банковского ядра",
      "Учебных экспериментов с распределёнными БД на бесплатном тестовом инстансе"
    ],
    useCases: [
      "Международная платёжная система со строгим SLA 99.999%"
    ],
    pros: [
      "Уникальная глобальная архитектура, практически без аналогов по надёжности",
      "Есть бесплатный учебный инстанс до 10 GB для знакомства"
    ],
    cons: [
      "Продакшен-кластеры стоят сотни и тысячи долларов в месяц — абсолютно избыточно для стартапов и СМБ"
    ],
    pricingAndFreeLimits: "Free Instance (до 10 GB хранения и ограниченные ресурсы) — $0 строго для тестирования и обучения. Продакшен-режим тарифицируется по узлам/PU и стоит значительно дороже обычного Postgres [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Не предназначен для обычных сайтов и MVP"
    ],
    analogues: {
      google: ["cloud-sql", "alloydb"],
      competitors: ["CockroachDB", "YugabyteDB", "Amazon Aurora Global"]
    },
    integrations: ["gcp-core", "cloud-run", "bigquery"],
    projectExamples: [
      "Глобальный биллинг или игровая экономика с миллионами транзакций"
    ],
    verdict: "Пока не стоит тратить время",
    verdictReason: "Технология уровня гигантов вроде банков и глобальных игр; для 99% проектов малого/среднего бизнеса это переплата и лишняя сложность.",
    costTier: 3,
    scores: {
      practicality: 3,
      simplicity: 3,
      costValue: 2,
      timeSaving: 3,
      integration: 7,
      commercialPotential: 8,
      uniqueness: 10
    },
    overlaps: ["cloud-sql", "alloydb"]
  },
  {
    id: "alloydb",
    name: "AlloyDB for PostgreSQL",
    officialUrl: "https://cloud.google.com/alloydb",
    categoryId: "databases-analytics",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-033"],
    simpleExplanation: "Ускоренная корпоративная версия PostgreSQL от Google для сверхвысоких транзакционных и векторных/аналитических нагрузок.",
    capabilities: [
      "100% совместимость с PostgreSQL при повышенной производительности для тяжёлых нагрузок",
      "Встроенный ускоренный векторный индекс (ScaNN) и интеграция с Vertex AI",
      "Непрерывная тарификация с момента создания кластера"
    ],
    bestFor: [
      "Высоконагруженных корпоративных систем, переросших обычный Cloud SQL"
    ],
    useCases: [
      "Enterprise RAG и транзакционная платформа на миллионы запросов в час"
    ],
    pros: [
      "Мощнее стандартного PostgreSQL при сохранении совместимости"
    ],
    cons: [
      "НЕТ бесплатного тарифа — инстансы тарифицируются непрерывно с момента запуска",
      "Избыточно дорого для MVP и средних проектов"
    ],
    pricingAndFreeLimits: "Бесплатного тарифа нет (Free Tier отсутствует); непрерывная оплата за vCPU, память и хранилище в GCP [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требуется корпоративный бюджет GCP"
    ],
    analogues: {
      google: ["cloud-sql", "cloud-spanner"],
      competitors: ["Amazon Aurora PostgreSQL", "Neon (для serverless MVP)", "Supabase"]
    },
    integrations: ["gcp-core", "vertex-ai", "cloud-run"],
    projectExamples: [
      "Крупный high-load проект в Google Cloud"
    ],
    verdict: "Пока не стоит тратить время",
    verdictReason: "Начинайте с Neon/Supabase или Cloud SQL; AlloyDB оправдан только тогда, когда вы уже упёрлись в потолок производительности обычного PostgreSQL.",
    costTier: 3,
    scores: {
      practicality: 4,
      simplicity: 4,
      costValue: 2,
      timeSaving: 4,
      integration: 8,
      commercialPotential: 8,
      uniqueness: 6
    },
    overlaps: ["cloud-sql", "cloud-spanner"]
  },

  // ======================== 6. Облачная инфраструктура ========================
  {
    id: "gcp-core",
    name: "Google Cloud Platform (GCP & Always Free Tier)",
    officialUrl: "https://cloud.google.com/free",
    categoryId: "cloud-infra",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-008", "SRC-028"],
    simpleExplanation: "Облачная платформа Google с десятками инфраструктурных сервисов (серверы, контейнеры, хранение, AI), где ключевые базовые сервисы имеют бессрочный бесплатный лимит Always Free.",
    capabilities: [
      "Единая консоль управления проектами, IAM-доступами, биллингом, бюджетами и квотами",
      "Пакет Always Free (Cloud Run, e2-micro Compute Engine, Cloud Storage, Firestore, BigQuery, Pub/Sub)",
      "Приветственный триал $300 на 90 дней для новых аккаунтов на платные сервисы"
    ],
    bestFor: [
      "Развёртывания серверных приложений, бэкендов, контейнеров и аналитики в одной экосистеме",
      "Контроля расходов через Budget Alerts ($1/$5) при работе в Always Free"
    ],
    useCases: [
      "Настроить проект GCP с жёстким Budget Alert на $1 и запускать микросервисы в пределах Always Free"
    ],
    pros: [
      "Надёжные бессрочные квоты Always Free (Cloud Run 2M req, BigQuery 1 TiB, Firestore 1 GB)",
      "Бесшовная связь с Gemini API, Vertex AI, Firebase и GA4"
    ],
    cons: [
      "Даже для Always Free обычно требуется привязать банковскую карту (план Blaze / Billing Account)",
      "Сложный интерфейс и риск случайной траты денег при неверном выборе региона или типа диска (например, SSD вместо Standard)",
      "Бесплатный исходящий трафик (egress) в США сильно ограничен (1 GB/мес)"
    ],
    pricingAndFreeLimits: "Always Free — бессрочные ежемесячные квоты на Cloud Run, Compute Engine e2-micro, Cloud Storage, Firestore, BigQuery и Pub/Sub (в установленных регионах, с обязательной привязкой карты). Новым пользователям может быть доступен триал $300 на 90 дней [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Обязательно ставьте Budget & Alert на $1–$5 сразу после создания биллинг-аккаунта",
      "Строго соблюдайте регионы Always Free (us-central1, us-east1, us-west1 для VM/Storage)"
    ],
    analogues: {
      google: ["firebase"],
      competitors: ["Cloudflare (Workers/Pages/R2 — нет карты на старте)", "AWS Free Tier", "Hetzner / VPS"]
    },
    integrations: ["cloud-run", "compute-engine", "cloud-storage", "bigquery", "vertex-ai", "cloud-pubsub"],
    projectExamples: [
      "Единая облачная база для AI-стартапа и микросервисов"
    ],
    verdict: "Рекомендую изучить",
    verdictReason: "Нужно понимать базовую структуру GCP, биллинга и Budget Alerts, чтобы безопасно пользоваться бесплатными лимитами Cloud Run, BigQuery и Gemini Paid API без сюрпризов в счёте.",
    costTier: 1,
    scores: {
      practicality: 9,
      simplicity: 5,
      costValue: 8,
      timeSaving: 7,
      integration: 10,
      commercialPotential: 10,
      uniqueness: 7
    },
    overlaps: ["firebase"]
  },
  {
    id: "cloud-run",
    name: "Google Cloud Run",
    officialUrl: "https://cloud.google.com/run",
    categoryId: "cloud-infra",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-028"],
    simpleExplanation: "Бессерверный запуск ваших Docker-контейнеров или кода (Python, Node.js, Go): автоматически включается по HTTP-запросу, масштабируется от 0 до сотен копий и ничего не стоит в простое.",
    capabilities: [
      "Запуск любого кода/фреймворка (FastAPI, Next.js, Express, боты, ADK-агенты) в контейнере или прямо из исходников",
      "Масштабирование в 0 при отсутствии трафика (scale-to-zero)",
      "Поддержка долгих запросов, WebSockets, планировщика и триггеров Pub/Sub"
    ],
    bestFor: [
      "Бэкендов сайтов, API-шлюзов, Telegram-ботов, прокси к Gemini API и Python-сервисов",
      "Коммерческих MVP с неровной нагрузкой, где не хочется администрировать Linux VPS"
    ],
    useCases: [
      "Задеплоить Python FastAPI + google-genai на Cloud Run за $0 в пределах 2M запросов/мес",
      "Хостинг ADK AI-агента, который запускается по вебхуку из CRM"
    ],
    pros: [
      "Огромный Always Free лимит: 2 000 000 запросов, 180 000 vCPU-сек и 360 000 GiB-сек в месяц",
      "Отсутствие привязки к проприетарным функциям (внутри обычный Docker-контейнер)",
      "В отличие от бесплатных Cloudflare Workers (10 ms CPU), подходит для тяжёлого Python и долгого I/O"
    ],
    cons: [
      "Требует привязки карты Blaze, а бесплатный egress из Северной Америки ограничен 1 GB/мес",
      "При scale-to-zero возможен холодный старт (1–3 секунды на первом запросе после паузы)"
    ],
    pricingAndFreeLimits: "Always Free: 2M запросов/мес, 180,000 vCPU-сек/мес, 360,000 GiB-сек/мес, 1 GB исходящего трафика из Северной Америки/мес (в поддерживаемых регионах, с привязанным биллингом) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Выбирайте поддерживаемые Tier-1 регионы (например, us-central1), иначе бесплатные квоты не сработают"
    ],
    analogues: {
      google: ["compute-engine", "firebase"],
      competitors: ["Cloudflare Workers (для JS/edge)", "Fly.io", "Railway / Render", "AWS Lambda / Fargate"]
    },
    integrations: ["gcp-core", "gemini-api", "adk", "cloud-pubsub", "cloud-firestore", "bigquery"],
    projectExamples: [
      "Бэкенд-сервер AI SaaS на Python/FastAPI",
      "Webhook-обработчик для ботов и автоматизаций"
    ],
    verdict: "Рекомендую изучить",
    verdictReason: "Лучший сервис Google Cloud для бэкенда MVP: 2 миллиона бесплатных запросов в месяц в обычном Docker-контейнере без возни с серверами.",
    costTier: 1,
    scores: {
      practicality: 10,
      simplicity: 8,
      costValue: 9,
      timeSaving: 9,
      integration: 10,
      commercialPotential: 10,
      uniqueness: 9
    },
    overlaps: ["compute-engine", "firebase"]
  },
  {
    id: "compute-engine",
    name: "Google Compute Engine (VM / e2-micro Always Free)",
    officialUrl: "https://cloud.google.com/compute",
    categoryId: "cloud-infra",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-028"],
    simpleExplanation: "Классические виртуальные серверы (VPS) в облаке Google, включая одну бесплатную мини-машину e2-micro, работающую 24/7.",
    capabilities: [
      "Полноценная виртуальная машина Linux/Windows с root-доступом",
      "1 бесплатный non-spot инстанс e2-micro в месяц (хватает на 744 часа 24/7 работы) + 30 GB Standard диска"
    ],
    bestFor: [
      "Простых постоянно работающих фоновых скриптов, лёгких ботов или прокси на 1 GB RAM",
      "Сценариев, где нужен классический Linux-сервер, а не контейнеры Cloud Run"
    ],
    useCases: [
      "Запуск лёгкого мониторинг-бота или небольшого cron-сервера на бесплатном e2-micro в us-central1"
    ],
    pros: [
      "1 машина e2-micro + 30 GB Standard диск входят в Always Free"
    ],
    cons: [
      "У e2-micro мало памяти (1 GB RAM) — тяжёлый n8n или Docker-стек на ней будут задыхаться (для n8n нужно ~4 GB)",
      "ОЧЕНЬ жёсткие ловушки биллинга: бесплатен ТОЛЬКО Standard диск (выбор SSD/Balanced сразу платный!), только регионы us-central1/us-east1/us-west1, и стандартный бесплатный egress — всего 1 GB/мес (до 200 GB только в Standard Network Tier)",
      "Дешевле и проще взять обычный VPS (Hetzner/DigitalOcean за €4–5), если нужно 4+ GB RAM"
    ],
    pricingAndFreeLimits: "Always Free: 1 non-spot e2-micro в us-central1 / us-east1 / us-west1, 30 GB-месяцев Standard persistent disk (НЕ Balanced и НЕ SSD), 1 GB egress (или особые правила Standard Tier) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требует опыта Linux-администрирования и осторожной настройки диска/сети, чтобы не получить неожиданный счёт"
    ],
    analogues: {
      google: ["cloud-run"],
      competitors: ["Oracle Cloud Always Free (ARM 24 GB)", "Hetzner Cloud (~€4/мес)", "AWS EC2"]
    },
    integrations: ["gcp-core", "cloud-storage"],
    projectExamples: [
      "Микросервер с постоянным процессом без жёстких требований к RAM"
    ],
    verdict: "Есть более выгодная альтернатива",
    verdictReason: "Для веб-сервисов и ботов проще и выгоднее Cloud Run (бесплатно 2M req без администрирования ОС), а для n8n/тяжёлых сервисов на 4+ GB RAM дешевле обычный Hetzner VPS или Oracle Free Tier.",
    costTier: 1,
    scores: {
      practicality: 6,
      simplicity: 4,
      costValue: 6,
      timeSaving: 4,
      integration: 8,
      commercialPotential: 8,
      uniqueness: 4
    },
    overlaps: ["cloud-run"]
  },
  {
    id: "cloud-storage",
    name: "Google Cloud Storage (GCS)",
    officialUrl: "https://cloud.google.com/storage",
    categoryId: "cloud-infra",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-028"],
    simpleExplanation: "Безразмерное облачное хранилище файлов (картинок, PDF, видео, бэкапов и датасетов) с доступом по ссылкам и из кода.",
    capabilities: [
      "Надёжное хранение любых файлов и медиа с управлением правами доступа (signed URLs)",
      "Триггеры в Pub/Sub / Cloud Run при загрузке нового файла",
      "Прямая передача файлов в Vertex AI, Gemini API и BigQuery"
    ],
    bestFor: [
      "Хранения пользовательских файлов, PDF, видео для анализа и резервных копий",
      "Передачи тяжёлых медиафайлов в AI-пайплайны GCP"
    ],
    useCases: [
      "Хранение сгенерированных Veo/Imagen медиафайлов и отдача пользователям по временным ссылкам"
    ],
    pros: [
      "Always Free включает 5 GB Standard хранения в поддерживаемых US-регионах и 5,000 Class A / 50,000 Class B операций в месяц",
      "Индустриальный стандарт надёжности"
    ],
    cons: [
      "Платный исходящий трафик (egress) при раздаче больших файлов напрямую пользователям",
      "Требуется привязка карты Blaze"
    ],
    pricingAndFreeLimits: "Always Free: 5 GB Standard Storage (в регионах us-central1, us-east1, us-west1), 5,000 Class A и 50,000 Class B операций в месяц [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Для раздачи картинок и файлов пользователям с нулевой платой за egress часто выгоднее Cloudflare R2 (10 GB бесплатно, $0 egress)"
    ],
    analogues: {
      google: ["firebase"],
      competitors: ["Cloudflare R2 (нулевой egress, 10 GB бесплатно)", "AWS S3", "Backblaze B2"]
    },
    integrations: ["gcp-core", "cloud-run", "cloud-pubsub", "vertex-ai", "bigquery"],
    projectExamples: [
      "Архив документов и медиаконтента AI-приложения"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Удобно внутри связки GCP (Vertex AI / Cloud Run / BigQuery), но если у вас много публичного скачивания файлов — Cloudflare R2 экономичнее за счёт нулевой платы за трафик.",
    costTier: 1,
    scores: {
      practicality: 8,
      simplicity: 7,
      costValue: 7,
      timeSaving: 8,
      integration: 10,
      commercialPotential: 9,
      uniqueness: 5
    },
    overlaps: ["firebase"]
  },
  {
    id: "kaggle",
    name: "Kaggle (Notebooks, Datasets & Free GPU/TPU)",
    officialUrl: "https://www.kaggle.com/docs/notebooks",
    categoryId: "cloud-infra",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-019"],
    simpleExplanation: "Платформа Google для работы с данными и машинного обучения, которая каждую неделю бесплатно выдаёт от 30 часов мощных двойных видеокарт (NVIDIA T4 x2) и ~20 часов TPU.",
    capabilities: [
      "Бесплатные облачные Python-ноутбуки с двойными видеокартами NVIDIA T4 x2 (P100 уже выведены)",
      "Еженедельная обновляемая квота: от 30 ч/нед GPU и ~20 ч/нед TPU (сброс каждую субботу в 00:00 UTC)",
      "Огромная библиотека открытых датасетов и готовых моделей (включая Gemma 4)",
      "Возможность связывания с Google Colab Pro/Pro+ для бонусных часов GPU"
    ],
    bestFor: [
      "Бесплатного обучения, дообучения и тестирования открытых моделей (Gemma, Llama, Whisper) при $0",
      "Пакетных ML-вычислений до 12 часов подряд без разрывов"
    ],
    useCases: [
      "Запустить тест или fine-tuning Gemma 4 на T4 x2 в течение нескольких часов полностью за $0",
      "Обработать большой открытый датасет без нагрузки на домашний ноутбук"
    ],
    pros: [
      "Самая предсказуемая и щедрая бесплатная квота GPU на рынке (от 30 ч/нед и T4 x2, в отличие от плавающих лимитов Colab Free)",
      "Сессии до 12 ч (GPU/CPU) и до 9 ч (TPU), в том числе в фоновом режиме (Save & Run All)"
    ],
    cons: [
      "В часы пик возможны очереди на запуск ускорителя",
      "Простой интерактивной сессии отключается через 20–60 минут",
      "Среда заточена под ML-эксперименты, а не под хостинг веб-сервисов"
    ],
    pricingAndFreeLimits: "$0 (полностью бесплатно): плавающая недельная квота GPU от 30 ч/нед (NVIDIA T4 x2), TPU ~20 ч/нед; сброс по субботам в 00:00 UTC; длина сессии макс. 12 ч (GPU/CPU) / 9 ч (TPU) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требуется верификация аккаунта по номеру телефона для включения GPU/интернета в ноутбуке"
    ],
    analogues: {
      google: ["google-colab", "vertex-ai"],
      competitors: ["Hugging Face Spaces", "Lightning AI", "RunPod"]
    },
    integrations: ["google-colab", "gemma-4"],
    projectExamples: [
      "Бесплатный полигон для тестирования open-source моделей и ML-пайплайнов"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Номер 1 для бесплатных GPU-экспериментов в 2026 году: стабильные 30+ часов T4 x2 в неделю за $0 экономят сотни долларов на аренде видеокарт.",
    costTier: 0,
    scores: {
      practicality: 9,
      simplicity: 8,
      costValue: 10,
      timeSaving: 8,
      integration: 7,
      commercialPotential: 7,
      uniqueness: 9
    },
    overlaps: ["google-colab"]
  },

  // ======================== 7. Видео, изображения и аудио ========================
  {
    id: "veo",
    name: "Veo (Google Video Generation)",
    officialUrl: "https://deepmind.google/technologies/veo/",
    categoryId: "media-gen",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-029"],
    simpleExplanation: "Флагманская модель генерации реалистичного и кинематографичного видео по текстовому описанию или стартовому кадру (с физикой, движением камеры и звуком).",
    capabilities: [
      "Генерация видеороликов высокого качества по тексту (text-to-video) и изображению (image-to-video)",
      "Понимание кинематографических команд (пролёт камеры, освещение, стиль) и аудиосопровождение",
      "Вывод в высоком разрешении (до 1080p/4K в Google Flow на планах Pro/Ultra)"
    ],
    bestFor: [
      "Рекламных креативов, продуктовых тизеров, B-roll вставок и прототипов видеороликов"
    ],
    useCases: [
      "Создать 3 варианта короткого рекламного видеоролика для теста креативов в рекламе"
    ],
    pros: [
      "Высокая физическая реалистичность и качество картинки уровня киностудии",
      "Доступна прямо внутри Gemini App, Google AI Studio и студии Google Flow"
    ],
    cons: [
      "Быстро расходует AI-кредиты; длинные и 4K-ролики требуют подписки Google AI Pro/Ultra",
      "Для точного технического скринкаста или текстовой инфографики не подходит"
    ],
    pricingAndFreeLimits: "Ограниченный доступ через бесплатные кредиты (50/день в Google Flow) и Gemini App; 1080p/4K и большие объёмы — по кредитам Google AI Plus ($4.99) / Pro ($19.99, 1,000 кр.) / Ultra ($99.99–$199.99, 10k–25k кр.) или через API [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Учитывайте водяные знаки SynthID и правила контента Google"
    ],
    analogues: {
      google: ["google-flow", "google-vids", "genie-4"],
      competitors: ["OpenAI Sora", "Runway Gen", "Kling AI"]
    },
    integrations: ["google-flow", "gemini-app", "google-ai-studio", "google-ai-plans"],
    projectExamples: [
      "Видеокреативы для таргетированной рекламы и соцсетей"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Топовая видеомодель, если вашему проекту действительно нужна генерация видео; для деловых презентаций и отчётов быстрее и дешевле Google Vids или обычный монтаж.",
    costTier: 2,
    scores: {
      practicality: 7,
      simplicity: 9,
      costValue: 6,
      timeSaving: 9,
      integration: 8,
      commercialPotential: 8,
      uniqueness: 9
    },
    overlaps: ["google-flow", "google-vids"]
  },
  {
    id: "imagen",
    name: "Nano Banana 3 / Imagen (Image, Layers & SVG)",
    officialUrl: "https://deepmind.google/technologies/imagen/",
    categoryId: "media-gen",
    status: "VERIFIED",
    lastChecked: "2026-12-08",
    sources: ["SRC-029"],
    simpleExplanation: "Флагманская модель Google декабря 2026 для генерации и точечного редактирования графики (gemini-nano-banana-3): умеет раскладывать картинку на слои, выдавать редактируемые SVG с живым текстом, вырезать объекты на прозрачном фоне и рендерить до 4K (апскейл до 8K).",
    capabilities: [
      "Точечное редактирование объектов и областей (выделение/маска/набросок) без перерисовки остального кадра",
      "Разделение плоской картинки на отдельные слои (фон, объекты, графика, текст) с автоматической достройкой фона",
      "Генерация многослойных SVG с живым редактируемым текстом и точными HEX-цветами через API",
      "Нативный прозрачный фон (alpha cutouts) для иконок, стикеров и карточек товаров + 4K нативно / 8K апскейл",
      "Доступ в Gemini App, Google AI Studio, Gemini API (gemini-nano-banana-3) и Google Flow"
    ],
    bestFor: [
      "Дизайна баннеров, карточек товаров, иконок на прозрачном фоне, инфографики и редактируемых SVG для сайтов"
    ],
    useCases: [
      "Сгенерировать серию карточек товаров на прозрачном фоне с единым персонажем и точными бренд-цветами по HEX",
      "Разложить готовый макет на слои и получить многослойный SVG с живым текстом через Gemini API"
    ],
    pros: [
      "Редактирование по слоям и вывод живых SVG снимают главную боль AI-картинок (невозможность поправить текст/элемент)",
      "Прозрачный фон из коробки, 4K/8K, точная типографика и высокая консистентность в диалоге",
      "Доступна в Gemini App, AI Studio и через официальный API"
    ],
    cons: [
      "Нативные многослойные SVG и массовый 4K/8K рендер ориентированы в первую очередь на API и платные лимиты"
    ],
    pricingAndFreeLimits: "Nano Banana 3 разворачивается в Gemini App, Google AI Studio, Gemini API (gemini-nano-banana-3) и бизнес-тарифах; базовая генерация доступна бесплатно, а массовый API/4K-продакшен — по тарифам Gemini API и Google AI Pro/Ultra [Проверено 2026-12-08].",
    limitationsAndReqs: [
      "Встроенная маркировка SynthID + метаданные C2PA Content Credentials"
    ],
    analogues: {
      google: ["google-flow", "google-stitch", "gemini-app"],
      competitors: ["GPT Image", "Midjourney", "Flux (Open Source)"]
    },
    integrations: ["gemini-app", "google-flow", "google-ai-studio", "gemini-api", "google-stitch"],
    projectExamples: [
      "Визуалы и иконки с прозрачным фоном для лендингов, e-commerce карточек и рекламных кампаний"
    ],
    verdict: "Обязательно использовать",
    verdictReason: "С выходом Nano Banana 3 (слои, прозрачный фон, живой SVG и 4K/8K) это один из самых практичных генераторов графики для веб-разработки и коммерческого дизайна.",
    costTier: 1,
    scores: {
      practicality: 9,
      simplicity: 9,
      costValue: 8,
      timeSaving: 10,
      integration: 9,
      commercialPotential: 9,
      uniqueness: 9
    },
    overlaps: ["google-flow"]
  },
  {
    id: "google-flow",
    name: "Google Flow",
    officialUrl: "https://labs.google/flow",
    categoryId: "media-gen",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-029"],
    simpleExplanation: "Профессиональная AI-студия Google для создания фильмов, сцен, пакетного редактирования картинок и музыки, объединяющая Veo, Imagen и Lyria в одном рабочем пространстве.",
    capabilities: [
      "Сборка многосценовых видеоисторий с сохранением единого облика персонажей и локаций",
      "Пакетное редактирование изображений, управление камерой и озвучка через Lyria",
      "Единая система кредитов, привязанная к планам Google AI"
    ],
    bestFor: [
      "Контент-мейкеров, маркетологов и видеостудий, делающих серии связанных сцен"
    ],
    useCases: [
      "Собрать минутный рекламный ролик из 6 связанных сцен с одним и тем же персонажем и музыкой"
    ],
    pros: [
      "Есть 50 бесплатных ежедневных кредитов для тестов",
      "Объединяет Veo + Imagen + Lyria с контролем консистентности сцен"
    ],
    cons: [
      "При активной генерации видео бесплатные 50 кредитов заканчиваются за пару прогонов",
      "Для простого корпоративного видео проще Google Vids"
    ],
    pricingAndFreeLimits: "Free: 50 кредитов/день; Google AI Plus: 200 кредитов/мес; Pro ($19.99): 1,000 кредитов/мес; Ultra ($99.99–$199.99): 10,000–25,000 кредитов/мес [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требуется Google-аккаунт (часть расширенных функций зависит от региона)"
    ],
    analogues: {
      google: ["veo", "google-vids"],
      competitors: ["Runway Studio", "CapCut AI", "Pika"]
    },
    integrations: ["veo", "imagen", "lyria", "google-ai-plans"],
    projectExamples: [
      "Промо-видео для запуска стартапа и соцсетей"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Отличная рабочая студия для маркетологов и видеоконтента (особенно если у вас уже есть подписка Pro с 1,000 кредитов), но не приоритет №1 для разработчиков.",
    costTier: 1,
    scores: {
      practicality: 7,
      simplicity: 8,
      costValue: 7,
      timeSaving: 8,
      integration: 8,
      commercialPotential: 8,
      uniqueness: 8
    },
    overlaps: ["veo", "imagen", "google-vids"]
  },
  {
    id: "lyria",
    name: "Lyria (Google Music & Audio Generation)",
    officialUrl: "https://deepmind.google/technologies/lyria/",
    categoryId: "media-gen",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-029"],
    simpleExplanation: "Нейросеть Google для создания полноценной музыки, инструментальных фонов и вокальных треков с текстом по текстовому описанию.",
    capabilities: [
      "Генерация инструменталов, фоновой музыки для видео и треков с вокалом",
      "Управление жанром, темпом и настроением",
      "Доступ внутри Gemini App, Google Flow Music и Google AI Studio"
    ],
    bestFor: [
      "Создания уникальной фоновой музыки для видеороликов, игр и презентаций без покупки стоковых треков"
    ],
    useCases: [
      "Быстро сгенерировать 30-секундный фоновый трек под рекламный ролик из Veo/Flow"
    ],
    pros: [
      "Быстрая генерация качественного звука внутри привычных инструментов Google"
    ],
    cons: [
      "Узкая специализация; проверяйте лицензионные условия коммерческого использования для конкретного тарифа"
    ],
    pricingAndFreeLimits: "Встроена в Gemini App, Google Flow (по кредитам плана) и Google AI Studio [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Аудио содержит цифровую маркировку SynthID"
    ],
    analogues: {
      google: ["google-flow"],
      competitors: ["Suno", "Udio", "ElevenLabs Music"]
    },
    integrations: ["google-flow", "gemini-app", "google-ai-studio"],
    projectExamples: [
      "Озвучка промо-видео, игр и подкастов"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Удобно иметь под рукой для озвучки роликов в Flow и Gemini, но учить специально не требуется.",
    costTier: 1,
    scores: {
      practicality: 6,
      simplicity: 9,
      costValue: 7,
      timeSaving: 8,
      integration: 7,
      commercialPotential: 6,
      uniqueness: 7
    },
    overlaps: []
  },
  {
    id: "genie-4",
    name: "Genie 4 (Interactive World Model)",
    officialUrl: "https://ai.google.dev/gemini-api/docs",
    categoryId: "media-gen",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-003"],
    simpleExplanation: "Новейшая модель генерации интерактивных виртуальных миров в реальном времени (24 кадра в секунду), управляемая действиями пользователя через Interactions API.",
    capabilities: [
      "Стриминг интерактивной 2D/3D-среды (24 fps) по WebRTC / WebSockets",
      "Реакция визуального мира на действия пользователя в реальном времени",
      "Доступ через Interactions API в экосистеме Gemini"
    ],
    bestFor: [
      "R&D-прототипов интерактивных симуляторов, игровых концептов и обучения роботов/агентов"
    ],
    useCases: [
      "Экспериментальный интерактивный прототип игровой сцены без 3D-движка"
    ],
    pros: [
      "Передовая технология реального времени, почти не имеющая прямых аналогов в публичных API"
    ],
    cons: [
      "Экспериментальная и ресурсоёмкая область; для обычных бизнес-проектов и веб-разработки пока неприменима"
    ],
    pricingAndFreeLimits: "Доступна через Gemini Interactions API (проверяйте актуальную тарификацию и квоты в ai.google.dev) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требует понимания WebRTC / WebSockets и Interactions API"
    ],
    analogues: {
      google: ["veo"],
      competitors: ["World Labs / Marble", "Oasis / игровые движки Three.js / Unity"]
    },
    integrations: ["gemini-api"],
    projectExamples: [
      "R&D-симуляторы и экспериментальные интерактивные демки"
    ],
    verdict: "Пока не стоит тратить время",
    verdictReason: "Впечатляющая технология будущего для R&D и игр, но для практического запуска сайтов, MVP и автоматизации бизнеса сейчас не нужна.",
    costTier: 3,
    scores: {
      practicality: 3,
      simplicity: 3,
      costValue: 3,
      timeSaving: 4,
      integration: 5,
      commercialPotential: 5,
      uniqueness: 10
    },
    overlaps: ["veo"]
  },
  {
    id: "google-vids",
    name: "Google Vids",
    officialUrl: "https://workspace.google.com/products/vids/",
    categoryId: "media-gen",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-011"],
    simpleExplanation: "Деловой видеоредактор в Google Workspace с AI-помощником: превращает ваши Google Документы, Презентации и записи встреч в структурированные бизнес-ролики и видеоитоги.",
    capabilities: [
      "Автоматическая раскадровка и черновик видео по вашему Google Документу или промпту",
      "Генерация коротких AI-видеоитогов прошедших встреч (обновление декабря 2026)",
      "Простая совместная работа команды как в Google Docs/Slides"
    ],
    bestFor: [
      "Внутренних презентаций, онбординга сотрудников, отчётов клиентам и дайджестов встреч"
    ],
    useCases: [
      "За 5 минут превратить отчёт о квартале из Google Docs в 2-минутный видеообзор для команды"
    ],
    pros: [
      "Гораздо проще и быстрее, чем монтаж в Premiere или сборка сцен в Flow",
      "Нативно работает с файлами вашего Google Workspace"
    ],
    cons: [
      "Доступен только на платных тарифах Google Workspace / бизнес-подписках",
      "Не предназначен для художественного кинопродакшена (для этого есть Veo/Flow)"
    ],
    pricingAndFreeLimits: "Входит в поддерживаемые платные планы Google Workspace (недоступен в полном AI-режиме на бесплатном @gmail.com) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требуется корпоративный план Google Workspace"
    ],
    analogues: {
      google: ["google-flow", "veo"],
      competitors: ["Loom", "Canva Video", "Descript"]
    },
    integrations: ["google-workspace-ai", "google-ai-plans"],
    projectExamples: [
      "База видеоинструкций и отчётов внутри компании"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Удобный инструмент, если вы уже платите за Google Workspace, но покупать Workspace ради одного Vids невыгодно.",
    costTier: 2,
    scores: {
      practicality: 7,
      simplicity: 9,
      costValue: 6,
      timeSaving: 8,
      integration: 8,
      commercialPotential: 6,
      uniqueness: 6
    },
    overlaps: ["google-flow", "veo"]
  },

  // ======================== 8. Инструменты для бизнеса и маркетинга ========================
  {
    id: "ga4",
    name: "Google Analytics 4 (GA4)",
    officialUrl: "https://analytics.google.com/",
    categoryId: "business-marketing",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-034"],
    simpleExplanation: "Бесплатный стандарт веб- и мобильной аналитики: показывает, откуда приходят пользователи, что они делают на сайте или в приложении и какие каналы приносят конверсии.",
    capabilities: [
      "Событийная модель аналитики (Web + iOS/Android через Firebase) и воронки конверсий",
      "Предиктивные метрики, атрибуция каналов и глубокая связка с Google Ads",
      "Бесплатный нативный экспорт сырых событий в BigQuery"
    ],
    bestFor: [
      "Измерения трафика, конверсий и окупаемости маркетинга практически на любом сайте и в приложении"
    ],
    useCases: [
      "Отслеживание пути пользователя от клика из Google Search/Ads до регистрации или оплаты"
    ],
    pros: [
      "Полностью бесплатная базовая версия (включая экспорт в BigQuery)",
      "Единый отраслевой стандарт, который знают почти все маркетологи и коннекторы"
    ],
    cons: [
      "Сложный интерфейс по сравнению со старым Universal Analytics",
      "Требует корректной настройки cookie-согласия (Consent Mode) для трафика из ЕС"
    ],
    pricingAndFreeLimits: "GA4 Standard — $0 (бесплатно, с базовыми лимитами хранения/сэмплирования; корпоративный GA4 360 — платный) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Устанавливается через GTM или напрямую в код сайта / Firebase SDK"
    ],
    analogues: {
      google: ["bigquery", "google-search-console"],
      competitors: ["Plausible / Umami (Open Source, без cookies)", "PostHog (продуктовая аналитика)", "Microsoft Clarity (бесплатные тепловые карты)"]
    },
    integrations: ["gtm", "bigquery", "looker-studio", "google-ads", "firebase", "google-search-console"],
    projectExamples: [
      "Обязательная аналитика лендинга, SaaS или интернет-магазина"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Бесплатный фундамент аналитики трафика и конверсий; в паре с GTM, BigQuery и Looker Studio закрывает 95% потребностей бизнеса за $0.",
    costTier: 0,
    scores: {
      practicality: 9,
      simplicity: 6,
      costValue: 10,
      timeSaving: 8,
      integration: 10,
      commercialPotential: 10,
      uniqueness: 7
    },
    overlaps: []
  },
  {
    id: "gtm",
    name: "Google Tag Manager (GTM)",
    officialUrl: "https://tagmanager.google.com/",
    categoryId: "business-marketing",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-034"],
    simpleExplanation: "Бесплатный «пульт управления» скриптами и счётчиками сайта: ставите код один раз, а затем добавляете события GA4, пиксели рекламы и аналитику без участия программиста.",
    capabilities: [
      "Централизованное управление тегами (GA4, Google Ads, Meta Pixel, Clarity) и триггерами кликов/форм",
      "Режим отладки Preview и версионирование контейнера с откатом",
      "Поддержка Server-Side Tagging (на Cloud Run)"
    ],
    bestFor: [
      "Быстрой настройки отслеживания кликов, заявок и конверсий без постоянных правок кода сайта"
    ],
    useCases: [
      "Настроить отправку события отправки формы сразу в GA4 и Google Ads за 10 минут без релиза бэкенда"
    ],
    pros: [
      "Полностью бесплатно (веб-контейнер)",
      "Сильно экономит время разработчиков на маркетинговых правках"
    ],
    cons: [
      "Server-Side GTM требует хостинга (например, в Cloud Run) и может стать платным при большом трафике",
      "Бесконтрольное добавление десятков сторонних скриптов замедляет PageSpeed"
    ],
    pricingAndFreeLimits: "Веб-контейнер GTM полностью бесплатен ($0) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Проверяйте влияние тегов на Core Web Vitals через PageSpeed Insights"
    ],
    analogues: {
      google: ["ga4"],
      competitors: ["RudderStack", "Segment (дорогой)", "Прямая интеграция в код"]
    },
    integrations: ["ga4", "google-ads", "cloud-run"],
    projectExamples: [
      "Управление всей трекинговой системой сайта или интернет-магазина"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Избавляет разработчика от рутинных просьб маркетологов «добавь ещё один пиксель или событие клика» — бесплатно и безопасно с версиями.",
    costTier: 0,
    scores: {
      practicality: 9,
      simplicity: 7,
      costValue: 10,
      timeSaving: 9,
      integration: 10,
      commercialPotential: 9,
      uniqueness: 8
    },
    overlaps: []
  },
  {
    id: "looker-studio",
    name: "Looker Studio",
    officialUrl: "https://lookerstudio.google.com/",
    categoryId: "business-marketing",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-034"],
    simpleExplanation: "Бесплатный конструктор интерактивных бизнес-дашбордов и графиков, который сам подтягивает свежие данные из GA4, Google Таблиц, BigQuery, Search Console и Google Ads.",
    capabilities: [
      "Визуальные отчёты с фильтрами дат, графиками, воронками и таблицами",
      "Бесплатные официальные коннекторы к BigQuery, GA4, Google Sheets, Google Ads, Search Console и Postgres",
      "Публикация отчётов по ссылке или автоотправка PDF на почту по расписанию"
    ],
    bestFor: [
      "Регулярных отчётов для руководства и клиентов без покупки дорогих BI-лицензий",
      "Визуализации данных из Google Таблиц, GA4 и BigQuery в одном окне"
    ],
    useCases: [
      "Единый дашборд: трафик из GA4 + SEO-позиции из Search Console + расходы из Google Ads + лиды из Google Sheets"
    ],
    pros: [
      "Полностью бесплатно ($0) без платы за каждого зрителя отчёта",
      "Нативные коннекторы ко всем данным Google без сторонних прокладок"
    ],
    cons: [
      "Подключать сторонние платные CRM/рекламные кабинеты (Meta/TikTok) напрямую часто приходится через сторонние платные коннекторы или свои скрипты в Google Sheets/BigQuery",
      "При очень сложных отчётах без BigQuery может притормаживать"
    ],
    pricingAndFreeLimits: "Looker Studio полностью бесплатен ($0) для создания и просмотра отчётов (существует также платный корпоративный уровень Looker Studio Pro для командного администрирования) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Для быстрой работы больших отчётов подключайте подготовленные таблицы BigQuery"
    ],
    analogues: {
      google: ["bigquery"],
      competitors: ["Metabase (Open Source)", "Apache Superset", "Power BI", "Tableau"]
    },
    integrations: ["ga4", "bigquery", "google-search-console", "google-ads", "apps-script"],
    projectExamples: [
      "Еженедельный дашборд владельца бизнеса или маркетингового агентства"
    ],
    verdict: "Рекомендую изучить",
    verdictReason: "Лучший бесплатный BI-инструмент для малого и среднего бизнеса: за $0 заменяет платные дашборды и экономит часы ручной сборки отчётов.",
    costTier: 0,
    scores: {
      practicality: 9,
      simplicity: 8,
      costValue: 10,
      timeSaving: 9,
      integration: 9,
      commercialPotential: 9,
      uniqueness: 8
    },
    overlaps: []
  },
  {
    id: "google-search-console",
    name: "Google Search Console (GSC)",
    officialUrl: "https://search.google.com/search-console/",
    categoryId: "business-marketing",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-034"],
    simpleExplanation: "Бесплатный кабинет владельца сайта в поиске Google: показывает, по каким запросам находят ваш сайт, какие страницы проиндексированы и какие технические ошибки мешают SEO.",
    capabilities: [
      "Реальные данные о показах, кликах, CTR и средних позициях в поиске Google",
      "Проверка индексации страниц, отправка Sitemap.xml и выявление ошибок сканирования",
      "Экспорт данных через Search Analytics API и в Looker Studio / BigQuery"
    ],
    bestFor: [
      "Контроля SEO-трафика, поиска точек роста контента и диагностики выпадения страниц из поиска"
    ],
    useCases: [
      "Найти запросы с высокими показами и низким CTR, чтобы переписать заголовки и бесплатно поднять трафик"
    ],
    pros: [
      "100% бесплатно и предоставляет первоисточник данных, которого нет больше нигде"
    ],
    cons: [
      "Глубина истории в веб-интерфейсе — до 16 месяцев (для вечного хранения нужен экспорт в BigQuery)"
    ],
    pricingAndFreeLimits: "Полностью бесплатно ($0) для любого количества ваших сайтов [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требуется подтверждение прав на домен (DNS TXT запись или HTML-файл)"
    ],
    analogues: {
      google: ["pagespeed-insights", "ga4"],
      competitors: ["Bing Webmaster Tools", "Ahrefs / Semrush (платные внешние оценки)"]
    },
    integrations: ["looker-studio", "ga4", "bigquery", "pagespeed-insights"],
    projectExamples: [
      "Обязательный инструмент для каждого публичного сайта, блога или SaaS"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Незаменимый и полностью бесплатный первоисточник SEO-данных от самого Google.",
    costTier: 0,
    scores: {
      practicality: 9,
      simplicity: 9,
      costValue: 10,
      timeSaving: 8,
      integration: 9,
      commercialPotential: 9,
      uniqueness: 10
    },
    overlaps: []
  },
  {
    id: "google-ads",
    name: "Google Ads & Google Ads API",
    officialUrl: "https://ads.google.com/",
    categoryId: "business-marketing",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-035"],
    simpleExplanation: "Рекламная платформа Google (Поиск, YouTube, КМС, Performance Max) и API для автоматического управления ставками, кампаниями и выгрузки рекламных расходов.",
    capabilities: [
      "Запуск рекламы по поисковому спросу, в YouTube и партнёрских сетях с AI-оптимизацией (Performance Max)",
      "Подробная статистика кликов, конверсий и стоимости привлечения клиента (CAC/ROAS)",
      "Google Ads API для автоматизации отчётности и управления кампаниями"
    ],
    bestFor: [
      "Быстрого привлечения горячего спроса, когда у проекта уже есть рабочая посадочная страница и юнит-экономика"
    ],
    useCases: [
      "Связать Google Ads с GA4 и Looker Studio для контроля окупаемости рекламы"
    ],
    pros: [
      "Самый горячий поисковый трафик с прямым намерением покупки",
      "Нативная интеграция с GA4, GTM, Looker Studio и Merchant Center"
    ],
    cons: [
      "Требует прямого рекламного бюджета (без бюджета платформа не даёт трафика)",
      "Для production-доступа к Google Ads API требуется одобрение Developer Token и активные траты в аккаунте (на старте доступен только Test Account)"
    ],
    pricingAndFreeLimits: "Сам интерфейс и API-доступ бесплатны, но платится рекламный бюджет (CPC/CPM). Developer Token для API начинается с тестового уровня (Test Account на фиктивных данных); для работы с реальными аккаунтами нужно одобрение токена [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Сначала настройте аналитику GA4 + конверсии и проверьте скорость сайта, чтобы не слить бюджет"
    ],
    analogues: {
      google: ["business-profile-merchant"],
      competitors: ["Meta Ads", "LinkedIn Ads", "TikTok Ads", "Bing/Microsoft Ads"]
    },
    integrations: ["ga4", "gtm", "looker-studio", "bigquery", "business-profile-merchant"],
    projectExamples: [
      "Привлечение первых платных лидов для готового продукта или сервиса"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Мощный канал привлечения клиентов, но включать его нужно только после запуска MVP, настройки GA4/GTM и расчёта экономики.",
    costTier: 3,
    scores: {
      practicality: 8,
      simplicity: 5,
      costValue: 5,
      timeSaving: 6,
      integration: 10,
      commercialPotential: 10,
      uniqueness: 9
    },
    overlaps: []
  },
  {
    id: "business-profile-merchant",
    name: "Google Business Profile & Merchant Center",
    officialUrl: "https://www.google.com/business/",
    categoryId: "business-marketing",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-035"],
    simpleExplanation: "Бесплатные витрины бизнеса в поиске и Google Картах (Business Profile для локальных компаний/услуг и Merchant Center для товарных фидов интернет-магазинов).",
    capabilities: [
      "Отображение компании на Google Картах и в поиске, сбор отзывов и публикация новостей (Business Profile)",
      "Загрузка каталога товаров и бесплатное размещение в Google Shopping / результатах поиска (Merchant Center)",
      "Бесплатные Business Profile API и Merchant API для автоматизации обновлений и ответов на отзывы"
    ],
    bestFor: [
      "Локального офлайн-бизнеса (кафе, клиники, сервисы) и интернет-магазинов (e-commerce)"
    ],
    useCases: [
      "Бесплатно вывести товары интернет-магазина в товарную выдачу Google без рекламного бюджета",
      "Автоматизировать мониторинг отзывов на Google Картах через API и Gemini"
    ],
    pros: [
      "Полностью бесплатные базовые аккаунты и бесплатный органический трафик",
      "Высочайшее доверие пользователей к карточке в Google Картах и товарным фидам"
    ],
    cons: [
      "Требуется обязательная физическая/документальная верификация бизнеса или сайта (строгая модерация)",
      "Не подходит для чисто цифровых B2B SaaS без локальной точки или физических/каталожных товаров"
    ],
    pricingAndFreeLimits: "Создание профиля и загрузка товарных фидов в Merchant Center — $0 (бесплатно); API бесплатны в рамках стандартных квот проекта GCP (требуется верификация локаций/сайта) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Строго соблюдайте правила достоверности адресов, цен и наличия товаров во избежание блокировки аккаунта"
    ],
    analogues: {
      google: ["google-ads", "google-search-console"],
      competitors: ["Apple Business Connect", "Yelp / 2GIS", "Маркетплейсы"]
    },
    integrations: ["google-ads", "google-search-console", "ga4"],
    projectExamples: [
      "Локальный сервис или интернет-магазин с выгрузкой товарного фида"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Если у вас локальный бизнес или интернет-магазин, это обязательный бесплатный источник органических клиентов и отзывов.",
    costTier: 0,
    scores: {
      practicality: 9,
      simplicity: 8,
      costValue: 10,
      timeSaving: 8,
      integration: 8,
      commercialPotential: 10,
      uniqueness: 9
    },
    overlaps: []
  }
];
