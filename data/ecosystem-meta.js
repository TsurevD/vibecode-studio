window.GOOGLE_ECOSYSTEM_META = {
  version: "1.0.0",
  lastUpdated: "2026-12-04",
  categories: [
    {
      id: "models-genai",
      name: "AI-модели и генеративный AI",
      shortName: "AI-модели",
      color: "#2563EB",
      bg: "rgba(37, 99, 235, 0.12)",
      description: "Фундаментальные модели Gemini 4, открытые модели Gemma 4, пользовательский интерфейс и подписки."
    },
    {
      id: "agents-automation",
      name: "AI-агенты и автоматизация",
      shortName: "Агенты",
      color: "#7C3AED",
      bg: "rgba(124, 58, 237, 0.12)",
      description: "Агентная разработка (Antigravity, Jules), фреймворк ADK, скриптовая автоматизация Workspace."
    },
    {
      id: "app-dev",
      name: "Разработка приложений",
      shortName: "Разработка",
      color: "#059669",
      bg: "rgba(5, 150, 105, 0.12)",
      description: "Прототипирование промптов, backend-платформы для MVP, кроссплатформенный UI и ML-ноутбуки."
    },
    {
      id: "api-integrations",
      name: "API и интеграции",
      shortName: "API и шлюзы",
      color: "#0891B2",
      bg: "rgba(8, 145, 178, 0.12)",
      description: "Программные интерфейсы к моделям, корпоративный ML, очереди событий, управление API и аудит скорости."
    },
    {
      id: "databases-analytics",
      name: "Базы данных и аналитика",
      shortName: "БД и данные",
      color: "#D97706",
      bg: "rgba(217, 119, 6, 0.12)",
      description: "Хранение данных от мобильного NoSQL и OLTP Postgres до глобальных и аналитических DWH."
    },
    {
      id: "cloud-infra",
      name: "Облачная инфраструктура",
      shortName: "Облако / GPU",
      color: "#4F46E5",
      bg: "rgba(79, 70, 229, 0.12)",
      description: "Бессерверные контейнеры, виртуальные машины, объектное хранилище и бесплатные облачные GPU/TPU."
    },
    {
      id: "media-gen",
      name: "Видео, изображения и аудио",
      shortName: "Медиа AI",
      color: "#DB2777",
      bg: "rgba(219, 39, 119, 0.12)",
      description: "Генерация кинематографичного видео, изображений, музыки, интерактивных миров и бизнес-роликов."
    },
    {
      id: "business-marketing",
      name: "Инструменты для бизнеса и маркетинга",
      shortName: "Маркетинг",
      color: "#DC2626",
      bg: "rgba(220, 38, 38, 0.12)",
      description: "Веб-аналитика, управление тегами, BI-дашборды, SEO, реклама и локальное присутствие бизнеса."
    }
  ],
  verdicts: [
    {
      id: "Рекомендую изучить",
      color: "#2563EB",
      bg: "rgba(37, 99, 235, 0.14)",
      description: "Ключевая базовая технология с высокой отдачей, которую стоит освоить в первую очередь."
    },
    {
      id: "Рекомендую использовать",
      color: "#059669",
      bg: "rgba(5, 150, 105, 0.14)",
      description: "Проверенный рабочий инструмент для ежедневной разработки, MVP и бизнес-задач."
    },
    {
      id: "Полезно для отдельных задач",
      color: "#D97706",
      bg: "rgba(217, 119, 6, 0.14)",
      description: "Узкоспециализированный или нишевый инструмент с хорошей пользой в конкретном сценарии."
    },
    {
      id: "Есть более выгодная альтернатива",
      color: "#EA580C",
      bg: "rgba(234, 88, 12, 0.14)",
      description: "Для старта и экономии бюджета существуют бесплатные или более дешёвые аналоги."
    },
    {
      id: "Пока не стоит тратить время",
      color: "#DC2626",
      bg: "rgba(220, 38, 38, 0.14)",
      description: "Продукт закрывается (DEPRECATED), устарел или избыточен для 95% задач малого/среднего проекта."
    }
  ],
  statuses: [
    { id: "VERIFIED", label: "VERIFIED", color: "#059669", desc: "Проверено по официальной документации" },
    { id: "REVIEW", label: "REVIEW", color: "#D97706", desc: "На проверке" },
    { id: "OUTDATED", label: "OUTDATED", color: "#EA580C", desc: "Требует обновления" },
    { id: "DEPRECATED", label: "DEPRECATED", color: "#DC2626", desc: "Закрывается или не рекомендуется" }
  ],
  costTiers: [
    { id: 0, label: "$0 Always Free / Open Source", short: "Бесплатно" },
    { id: 1, label: "Free Tier + Pay-as-you-go", short: "Free + PayG" },
    { id: 2, label: "Подписка ($5–$20+/мес)", short: "Подписка" },
    { id: 3, label: "Платный / Enterprise", short: "Платный" }
  ],
  scoreCriteriaLabels: {
    practicality: "Практическая полезность",
    simplicity: "Простота использования",
    costValue: "Выгода по стоимости",
    timeSaving: "Экономия времени",
    integration: "Возможности интеграции",
    commercialPotential: "Потенциал для коммерции",
    uniqueness: "Уникальность среди аналогов"
  },
  priorityLearningPath: [
    {
      tier: 1,
      title: "Уровень 1 — Базовый фундамент (изучить в первую неделю)",
      goal: "Получить бесплатную или недорогую среду разработки, доступ к моделям, базовую веб-аналитику и защиту бюджета.",
      toolIds: [
        "google-antigravity",
        "google-ai-studio",
        "gemini-api",
        "gemini-4",
        "notebooklm",
        "cloud-run",
        "ga4",
        "looker-studio"
      ]
    },
    {
      tier: 2,
      title: "Уровень 2 — Ускорение разработки, автоматизация и бесплатные GPU",
      goal: "Научиться запускать MVP, автоматизировать рутину без серверов, тестировать модели бесплатно и собирать данные.",
      toolIds: [
        "firebase",
        "cloud-firestore",
        "apps-script",
        "kaggle",
        "google-colab",
        "gemma-4",
        "bigquery",
        "google-search-console",
        "gtm"
      ]
    },
    {
      tier: 3,
      title: "Уровень 3 — Масштаб, медиапродакшен и специализация (по задаче)",
      goal: "Подключать при росте проекта, генерации видео/аудио, мобильной разработке или корпоративных требованиях.",
      toolIds: [
        "vertex-ai",
        "adk",
        "jules",
        "flutter",
        "google-flow",
        "veo",
        "imagen",
        "cloud-storage"
      ]
    }
  ],
  overlapGroups: [
    {
      title: "Где писать промпты и запускать код с AI",
      toolIds: ["google-ai-studio", "google-antigravity", "jules", "firebase-studio"],
      summary: "AI Studio — быстрая песочница промптов и ключей API; Antigravity — полноценная агентная IDE/CLI по всему репозиторию; Jules — фоновый GitHub PR-агент; Firebase Studio — закрывается (DEPRECATED 2027-03-22)."
    },
    {
      title: "Чат vs API vs Облачный ML",
      toolIds: ["gemini-app", "gemini-api", "vertex-ai"],
      summary: "Gemini App — готовый чат по подписке для человека; Gemini API — быстрый REST/SDK для стартапов и MVP (есть Free Tier); Vertex AI — корпоративный GCP с SLA, VPC и приватностью."
    },
    {
      title: "Хранение данных и Бэкенд",
      toolIds: ["cloud-firestore", "cloud-sql", "cloud-spanner", "alloydb", "firebase"],
      summary: "Для MVP выбирайте Firestore (есть бесплатные квоты) или внешние Neon/Supabase; Cloud SQL и AlloyDB не имеют постоянного Free Tier; Spanner нужен только при глобальной нагрузке."
    },
    {
      title: "Бесплатные вычисления для ML/AI",
      toolIds: ["kaggle", "google-colab"],
      summary: "Kaggle даёт стабильные ~30 ч/нед T4 x2 при $0; Colab выигрывает связкой с Google Drive, Python 3.13 и платным доступом к A100/H100 (но Free-квоты плавающие)."
    },
    {
      title: "Автоматизация бизнеса и Workspace",
      toolIds: ["apps-script", "google-workspace-ai", "cloud-pubsub"],
      summary: "Apps Script — бесплатная автоматизация Gmail/Sheets/Docs кодом; Workspace AI — встроенные AI-помощники без кода по подписке; Pub/Sub — шина событий для распределённых сервисов."
    },
    {
      title: "Генерация видео и медиа",
      toolIds: ["veo", "google-flow", "google-vids", "genie-4"],
      summary: "Veo — базовая видеомодель; Flow — профессиональная студия сборки сцен и персонажей поверх Veo/Imagen; Vids — быстрые бизнес-презентации и видеоитоги встреч в Workspace; Genie 4 — интерактивные миры 24 fps."
    }
  ],
  comparisons: [
    {
      id: "ai-studio-vs-antigravity",
      title: "Google AI Studio vs Google Antigravity",
      subtitle: "Где тестировать промпты, а где разрабатывать полноценные приложения",
      columns: ["Сценарий применения", "Google AI Studio", "Google Antigravity", "Итоговый выбор"],
      rows: [
        ["Быстрая проверка промпта и параметров Gemini 4", "Мгновенный веб-интерфейс, настройка ThinkingConfig и экспорт кода SDK", "Избыточно запускать IDE ради одного промпта", "AI Studio"],
        ["Создание и рефакторинг многофайлового сайта/MVP", "Только генерация фрагментов и веб-прототипов без локального Git/тестов", "Полноценная agent-first IDE + agy CLI, тесты, Git, MCP и субагенты", "Antigravity"],
        ["Получение GEMINI_API_KEY для своего бэкенда", "Основная точка выпуска ключей и проверки биллинга Free/Tier 1–3", "Не заменяет AI Studio для управления API-ключами", "AI Studio"],
        ["Автоматизация по расписанию и браузерные сценарии", "Отсутствует встроенный браузерный агент и локальный раннер", "Встроенный браузерный субагент, /schedule и Python Workflows", "Antigravity"],
        ["Бюджет на старте ($0)", "Полностью бесплатный доступ и Free Tier API (с оговоркой приватности)", "Индивидуальный план Free + привязка к Google AI Pro ($19.99) при росте", "Оба на старте ($0)"]
      ]
    },
    {
      id: "gemini-api-vs-platform-vs-vertex",
      title: "Gemini App vs Gemini API vs Vertex AI",
      subtitle: "Чат для личной работы vs быстрый API стартапа vs корпоративное облако",
      columns: ["Сценарий", "Gemini App (gemini.google)", "Gemini API (AI Studio)", "Vertex AI (GCP)", "Что выбрать"],
      rows: [
        ["Личная продуктивность, тексты, Deep Research", "Готовый интерфейс, память, интеграция с Google-аккаунтом", "Требует написания своего клиента", "Требует настройки GCP-проекта и IAM", "Gemini App"],
        ["Запуск MVP / SaaS с AI-функциями", "Не подходит (нет программного API)", "Старт за 5 минут по API-ключу, Free Tier для прототипов", "Сложнее настройка IAM и биллинга", "Gemini API"],
        ["Коммерческий продукт с ПДн и строгим NDA", "Ограниченный контроль хранения на личном плане", "На Paid Tier обучение на данных отключено, но базовый SLA", "Полный VPC, KMS, регион хранения, аудит IAM, BAA/Enterprise", "Vertex AI"],
        ["Оплата и экономия", "Фиксированная подписка ($0 / $4.99 / $19.99)", "Free Tier ($0) или оплата за 1M токенов + Batch API (-50%)", "Оплата по токенам GCP + возможность списания $300 триала", "Gemini API для старта"]
      ]
    },
    {
      id: "firebase-vs-alternatives",
      title: "Firebase vs Cloud Run + Neon/Supabase",
      subtitle: "Выбор бэкенда для веб-приложений, мобильных клиентов и AI-сервисов",
      columns: ["Сценарий", "Firebase (Firestore + Auth + AI Logic)", "Cloud Run + Neon / Supabase (Postgres)", "Вывод для проекта"],
      rows: [
        ["Мобильное или realtime-приложение (Flutter)", "Нативные SDK, офлайн-синк, Push FCM и Auth из коробки", "Требует больше ручной склейки клиентского кэша", "Firebase"],
        ["Сложные SQL-запросы, отчёты, JOIN и аналитика", "NoSQL Firestore не поддерживает сложные SQL JOIN и агрегации", "Полноценный PostgreSQL (SQL, транзакции, pgvector)", "Cloud Run + Neon / Supabase"],
        ["Коммерческий MVP с $0 бюджетом", "Firestore Free (50k чтений/день), но Storage требует карту Blaze", "Cloud Run (2M req/мес) + Neon (1 GB) или Supabase (50k MAU)", "Supabase/Neon для SQL; Firebase для NoSQL/Mobile"],
        ["Зависимость от провайдера (Vendor Lock-in)", "Высокая привязка к API Firestore и Firebase Rules", "Минимальная: стандартный Docker (Cloud Run) и SQL Postgres", "Cloud Run + Postgres"]
      ]
    },
    {
      id: "bigquery-vs-alternatives",
      title: "BigQuery vs Cloud SQL vs Внешние аналоги (DuckDB / ClickHouse)",
      subtitle: "Когда нужен облачный DWH, а когда обычная база или локальная аналитика",
      columns: ["Сценарий", "BigQuery", "Cloud SQL (Postgres)", "DuckDB / ClickHouse (Альтернатива)", "Рекомендация"],
      rows: [
        ["Обычная транзакционная БД сайта (юзеры, заказы)", "Не подходит (OLAP, высокая задержка точечных вставок)", "Подходит, но НЕТ бесплатного тарифа", "Neon / Supabase Free (Postgres $0)", "Neon / Supabase Free"],
        ["Аналитика сырых событий GA4 + миллионы строк", "Нативный экспорт GA4 и 1 TiB запросов/мес бесплатно", "Упирается в диск и CPU при тяжёлых аналитических JOIN", "ClickHouse (требует VPS/Cloud) или DuckDB локально", "BigQuery (Always Free)"],
        ["Анализ локальных CSV/Parquet на ноутбуке", "Загрузка в облако, лимит 1 TiB, биллинг при ошибках ($6.25/TiB)", "Избыточно и платно", "DuckDB локально ($0, без сети, мгновенно)", "DuckDB локально"],
        ["Связка с бесплатными BI-дашбордами", "Нативный быстрый коннектор к Looker Studio", "Требует контроля нагрузки на продакшен-БД", "Дополнительные коннекторы", "BigQuery + Looker Studio"]
      ]
    },
    {
      id: "colab-vs-kaggle-vs-local",
      title: "Kaggle vs Google Colab vs Локальный Ollama",
      subtitle: "Где бесплатно запускать обучение, эксперименты и локальные LLM",
      columns: ["Сценарий", "Kaggle Notebooks", "Google Colab", "Ollama / LM Studio локально", "Лучший выбор"],
      rows: [
        ["Обучение/тесты на GPU при $0 бюджете", "Стабильная квота от 30 ч/нед (T4 x2), сессия до 12 ч", "Плавающий доступ к T4, может отключиться при нагрузке", "Только если у вас уже есть RTX/Mac с 16+ GB", "Kaggle"],
        ["Нужны A100/H100 на пару часов без аренды VPS", "Только T4 x2 и TPU", "Pay-As-You-Go ($9.99 за 100 CU) или Pro/Pro+", "Недоступно на обычном ПК", "Google Colab (PayG)"],
        ["Приватная работа с кодом и документами без интернета", "Публичная/облачная песочница, лимит 12 ч", "Облачная среда, данные уходят в Google", "100% приватно на вашем ПК, $0 за токены", "Ollama / LM Studio"],
        ["Интеграция в локальные скрипты и Antigravity", "Веб-ноутбуки / Kaggle API", "Есть предустановленный agy CLI в среде", "Локальный OpenAI-совместимый API на 127.0.0.1", "Ollama"]
      ]
    }
  ],
  wizardScenarios: [
    {
      id: "mvp-web-app",
      title: "Запустить сайт или SaaS MVP с нуля",
      description: "Нужен рабочий продукт с фронтендом, AI-функциями, базой данных и минимальными расходами.",
      optionsByBudget: {
        free: {
          stack: ["google-antigravity", "google-ai-studio", "gemini-api", "cloud-run", "cloud-firestore", "ga4"],
          summary: "Пишите код в Antigravity (Free, 1x агент), выпускайте ключ в AI Studio (Gemini API Free Tier только для неконфиденциальных тестов), деплойте API в Cloud Run (Always Free 2M req) и данные в Firestore (или внешний Neon/Cloudflare Pages из COST_OPTIMIZATION).",
          cheaperAlternative: "Для SQL-проектов и коммерческого фронтенда без привязки карты Blaze выгоднее связка Cloudflare Pages/Workers + Neon Free (описано в AI-KNOWLEDGE-BASE/COST_OPTIMIZATION/free-dev-and-mvp-stack.md).",
          warnings: [
            "Не передавайте ПДн и секреты в Gemini API Free Tier.",
            "На Cloud Run и Cloud Storage Always Free требуется привязка карты Blaze — ставьте Budget Alert на $1."
          ]
        },
        paid: {
          stack: ["google-antigravity", "gemini-api", "gemini-4", "cloud-run", "cloud-sql", "looker-studio"],
          summary: "Переведите Gemini API на Paid Tier (отключение обучения на данных + Batch API -50% + бесплатный SSD кэш Gemini 4), используйте Cloud Run + управляемый Postgres (Cloud SQL или платный Neon/Supabase).",
          cheaperAlternative: "Даже при наличии бюджета вместо Cloud SQL ($+) часто в 3–5 раз выгоднее Neon Pro или Supabase Pro.",
          warnings: [
            "Избегайте gemini-4-argon (отключается 2026-12-15) и gemini-2.5 (DEPRECATED)."
          ]
        }
      }
    },
    {
      id: "ai-coding-automation",
      title: "Ускорить разработку кода и рефакторинг",
      description: "Нужны AI-агенты для работы с репозиторием, тестами, PR и документацией.",
      optionsByBudget: {
        free: {
          stack: ["google-antigravity", "jules", "google-ai-studio", "gemma-4"],
          summary: "Используйте базового 1x агента Antigravity (без 4x кастомных агентов) + бесплатные суточные задачи Jules для фоновых PR на GitHub. Для приватных локальных проверок добавьте Gemma 4 через Ollama.",
          cheaperAlternative: "Локальный запуск Gemma 4 / Qwen в Ollama ($0 за токены, если есть 16+ GB RAM/VRAM).",
          warnings: [
            "Отключайте лишние MCP (`agy mcp disable`) — они съедают контекст и 5-часовую квоту."
          ]
        },
        paid: {
          stack: ["google-antigravity", "google-ai-plans", "jules", "gemini-4"],
          summary: "Подписка Google AI Pro ($19.99/мес) расширяет 5-часовые квоты Antigravity, даёт доступ к Gemini 4 Neon/Carbon и повышает лимиты Jules.",
          cheaperAlternative: "Для одноразовых тяжёлых прогонов проще докупить AI Credits или использовать Gemini API Batch (-50%) вместо Ultra ($99.99–$199.99).",
          warnings: [
            "В `agy >= 1.5.17` кастомные агенты тратят в 4 раза больше квоты."
          ]
        }
      }
    },
    {
      id: "business-process-automation",
      title: "Автоматизировать бизнес-процессы и таблицы",
      description: "Нужно связать почту, таблицы, документы, CRM/вебхуки и отчётность без лишних подписок.",
      optionsByBudget: {
        free: {
          stack: ["apps-script", "gemini-api", "looker-studio", "cloud-pubsub"],
          summary: "Для процессов внутри Google Workspace (Gmail, Sheets, Docs, Drive) используйте бесплатный Google Apps Script с вызовами Gemini API Free Tier и дашбордами в Looker Studio.",
          cheaperAlternative: "Для сложных кросс-сервисных сценариев с вебхуками и CRM вместо платных облачных интеграторов ставьте n8n Self-Hosted (бесплатно по лицензии SUL на Docker/VPS).",
          warnings: [
            "Apps Script ограничен 6 минутами на один запуск и ~50–100 fetch/писем в день на личном @gmail.com."
          ]
        },
        paid: {
          stack: ["google-workspace-ai", "apps-script", "cloud-run", "cloud-pubsub", "gemini-4"],
          summary: "Комбинация Workspace AI (готовые кнопки в интерфейсе) + Cloud Run + Pub/Sub для надёжных асинхронных вебхуков без ограничения 6 минут.",
          cheaperAlternative: "n8n Self-Hosted на VPS за ~$5/мес часто закрывает 80% задач дешевле, чем корпоративные лицензии.",
          warnings: [
            "Оцените TCO до покупки дорогих Workspace add-on на всю команду."
          ]
        }
      }
    },
    {
      id: "research-knowledge",
      title: "Изучать документы, PDF, лекции и базы знаний",
      description: "Нужно загрузить десятки PDF, видео, ссылок и быстро получать точные ответы со ссылками на источники.",
      optionsByBudget: {
        free: {
          stack: ["notebooklm", "gemini-app", "google-ai-studio"],
          summary: "NotebookLM Free (до 100 блокнотов по 50 источников) — лучший бесплатный инструмент с привязкой ответов строго к вашим документам и генерацией аудиообзоров.",
          cheaperAlternative: "Для локального приватного RAG без отправки файлов в облако — Ollama + локальная векторная база.",
          warnings: [
            "Не загружайте конфиденциальные корпоративные документы в личный бесплатный аккаунт без проверки политики Workspace."
          ]
        },
        paid: {
          stack: ["notebooklm", "google-ai-plans", "gemini-4", "vertex-ai"],
          summary: "Google AI Pro ($19.99) / NotebookLM Plus расширяют квоты источников и добавляют командный доступ через Workspace.",
          cheaperAlternative: "Для автоматизированного поиска по тысячам документов дешевле сделать свой индекс поверх Gemini API + pgvector (Neon/Supabase), чем платить за десятки пользовательских подписок.",
          warnings: []
        }
      }
    },
    {
      id: "ml-experiments-gpu",
      title: "Обучать, дообучать или тестировать открытые AI-модели",
      description: "Нужны GPU/TPU для Python-ноутбуков, экспериментов с датасетами и инференса open-weight моделей.",
      optionsByBudget: {
        free: {
          stack: ["kaggle", "google-colab", "gemma-4"],
          summary: "Начинайте с Kaggle (стабильные от 30 ч/нед на T4 x2 и 20 ч/нед TPU при $0), используйте Google Colab Free как резерв или для связки с Google Drive и agy CLI.",
          cheaperAlternative: "Быстрый облачный инференс открытых моделей без GPU вообще — Groq Free Tier или локально Ollama (см. COST_OPTIMIZATION).",
          warnings: [
            "Максимальная длина сессии Kaggle — 12 ч (GPU) / 9 ч (TPU); сохраняйте чекпоинты."
          ]
        },
        paid: {
          stack: ["google-colab", "vertex-ai", "gemma-4", "cloud-storage"],
          summary: "Colab Pay-As-You-Go ($9.99 за 100 CU) или Pro ($9.99/мес) открывают доступ к L4/A100/H100 без постоянных трат на аренду GPU-сервера.",
          cheaperAlternative: "Для эпизодических запусков берите Pay-As-You-Go вместо подписки Pro+ ($49.99/мес), но помните о сроке жизни CU 90 дней.",
          warnings: [
            "A100/H100 сжигают 100 CU за ~5–19 часов — отслеживайте баланс."
          ]
        }
      }
    },
    {
      id: "media-video-content",
      title: "Создавать видео, изображения и аудио для маркетинга",
      description: "Нужны промо-ролики, баннеры, музыка и обзоры продукта с минимальным временем производства.",
      optionsByBudget: {
        free: {
          stack: ["google-flow", "imagen", "veo", "lyria", "gemini-app"],
          summary: "Начните с бесплатных ежедневных кредитов Google Flow (50 кредитов/день) и встроенной генерации изображений/аудио в Gemini App для прототипов и тестов гипотез.",
          cheaperAlternative: "Для технических видео и рендеринга из кода используйте локальный FFmpeg / Remotion ($0).",
          warnings: [
            "50 кредитов/день быстро расходуются на длинные видео Veo и 1080p/4K апскейл."
          ]
        },
        paid: {
          stack: ["google-ai-plans", "google-flow", "veo", "imagen", "lyria", "google-vids"],
          summary: "Google AI Pro ($19.99/мес) даёт 1,000 кредитов Flow в месяц, а Ultra ($99.99–$199.99) — 10k–25k кредитов и 4K-вывод для потокового продакшена. Для рабочих презентаций внутри компании используйте Google Vids.",
          cheaperAlternative: "Оцените реальный объём роликов до покупки Ultra — часто Pro + ручной монтаж в бесплатном редакторе в 5–10 раз дешевле.",
          warnings: []
        }
      }
    },
    {
      id: "marketing-analytics-seo",
      title: "Настроить аналитику сайта, SEO и маркетинг с $0",
      description: "Нужно видеть трафик, конверсии, позиции в поиске Google, скорость сайта и строить отчёты для бизнеса.",
      optionsByBudget: {
        free: {
          stack: ["ga4", "gtm", "google-search-console", "looker-studio", "pagespeed-insights", "business-profile-merchant"],
          summary: "Вся базовая маркетинговая вертикаль Google бесплатна: GTM управляет скриптами, GA4 считает события, Search Console даёт SEO-запросы, PageSpeed API проверяет Core Web Vitals (24,000 req/день), а Looker Studio собирает единый живой дашборд.",
          cheaperAlternative: "Если объём событий превышает лимиты бесплатного Looker/GA4 или нужна полная приватность в ЕС — связка GA4 BigQuery Export (Always Free 1 TiB) или self-hosted Umami/Plausible.",
          warnings: [
            "Не подключайте лишние платные BI-инструменты — Looker Studio полностью бесплатен."
          ]
        },
        paid: {
          stack: ["ga4", "bigquery", "looker-studio", "google-ads", "google-search-console"],
          summary: "При подключении платной рекламы Google Ads связывайте её напрямую с GA4 и экспортируйте сырые события в BigQuery для точной сквозной атрибуции в Looker Studio.",
          cheaperAlternative: "Используйте бесплатный BigQuery Always Free (10 GiB + 1 TiB/мес) до начала оплаты облака.",
          warnings: [
            "Доступ к production-операциям Google Ads API требует одобрения Developer Token и активного биллинга."
          ]
        }
      }
    }
  ],
  updatesFeed: [
    {
      date: "2026-12-15 (план)",
      severity: "CRITICAL",
      title: "Отключение gemini-4-argon в Google AI Studio и Gemini API",
      summary: "Запросы будут автоматически перенаправляться на более дорогой Gemini 4 Carbon. Исключите Argon из всех новых проектов и обновите конфиги.",
      toolIds: ["gemini-4", "gemini-api", "google-ai-studio"],
      source: "SRC-003, SRC-004"
    },
    {
      date: "2026-12-01",
      severity: "CRITICAL",
      title: "Вывод семейства Gemini 2.5 (Vertex AI закрыт 2026-10-20, авто-роутинг API с 2026-12-01)",
      summary: "Gemini 2.5 имеет статус DEPRECATED. Новые проекты должны строиться на Gemini 4 Hydrogen / Neon / Carbon или Gemini 3.8 Flash.",
      toolIds: ["gemini-4", "vertex-ai", "gemini-api"],
      source: "SRC-004, SRC-008"
    },
    {
      date: "2027-03-22 (sunset)",
      severity: "CRITICAL",
      title: "Закрытие Firebase Studio (регистрация новых workspace уже отключена)",
      summary: "Google переводит разработчиков из Firebase Studio в Google AI Studio и Google Antigravity. Не начинайте новые проекты в Firebase Studio.",
      toolIds: ["firebase-studio", "google-ai-studio", "google-antigravity", "firebase"],
      source: "SRC-009"
    },
    {
      date: "2027-01-01 (план)",
      severity: "HIGH",
      title: "Двукратное подорожание Gemini 3.8/3.6 Flash ($0.75/$3.75 → $1.50/$7.50)",
      summary: "Закладывайте рост цены в расчёты TCO или планируйте миграцию на Gemini 4 Hydrogen + Durable Implicit Caching (бесплатный SSD-кэш).",
      toolIds: ["gemini-4", "gemini-api"],
      source: "SRC-005"
    },
    {
      date: "2026-12-04 (проверено)",
      severity: "HIGH",
      title: "Google Antigravity 2.0 / CLI agy v1.5.6: 4x расход квот на кастомных агентах",
      summary: "С версии >= 1.5.17 кастомные агенты расходуют 4x квоты. Используйте базового агента (1x) + AGENTS.md + Skills. В платформе появились продолжение scheduled automations и auto-mute вкладок.",
      toolIds: ["google-antigravity"],
      source: "SRC-001, SRC-002"
    },
    {
      date: "2026-12-04 (проверено)",
      severity: "HIGH",
      title: "Google Colab: переход на Python 3.13 / Ubuntu 24.04 и предустановленный agy CLI",
      summary: "Базовая среда Colab обновлена; Kaggle подтверждает квоту от 30 ч/нед на T4 x2 (старые P100 выведены).",
      toolIds: ["google-colab", "kaggle", "google-antigravity"],
      source: "SRC-010, SRC-019"
    },
    {
      date: "2026-12 (релиз)",
      severity: "MEDIUM",
      title: "Google Workspace AI: Live Translate на 63 языка в Meet и видеоитоги в Vids",
      summary: "Перевод речи в реальном времени на базе Gemini 4 и генерация кратких видеоотчётов встреч в Google Vids.",
      toolIds: ["google-workspace-ai", "google-vids", "gemini-4"],
      source: "SRC-011"
    },
    {
      date: "2026-12-04 (проверено)",
      severity: "HIGH",
      title: "Генеративные медиа-инструменты: Veo, Imagen (Nano Banana), Flow, Lyria, Genie 4",
      summary: "Единая система кредитов Flow интегрирована в подписки Google AI Plus ($4.99), Pro ($19.99) и Ultra ($99.99–$199.99). Genie 4 доступен через Interactions API.",
      toolIds: ["veo", "imagen", "google-flow", "lyria", "genie-4", "google-ai-plans"],
      source: "SRC-003, SRC-029"
    }
  ]
};
