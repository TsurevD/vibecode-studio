window.GOOGLE_LEARNING_DATA = {
  tracks: [
    {
      id: "track-nocode",
      title: "Старт без кода: AI-продуктивность и исследования",
      badge: "Без программирования",
      color: "#2563EB",
      description: "Освойте базу Google AI за 1 вечер: быстрый поиск с проверкой источников, работа с PDF, песочница промптов, бесплатные дашборды и медиа.",
      steps: [
        {
          id: "nc-1",
          title: "1. Глубокий поиск и проверка фактов в Gemini App",
          minutes: 10,
          goal: "Научиться получать структурированный отчёт со ссылками, а не общие фразы.",
          action: "Откройте Gemini App, выберите режим Deep Research и запустите исследование реальной рыночной задачи.",
          toolIds: ["gemini-app"],
          copyLabel: "Промпт для Deep Research",
          copySnippet: "Проведи сравнительный анализ [ТЕМА / НИША]. Раздели ответ на: 1) проверенные факты со ссылками на официальные источники, 2) ограничения и скрытые расходы, 3) таблицу сравнения 3 лучших бесплатных альтернатив.",
          tryUrl: "https://gemini.google.com/",
          tryLabel: "Открыть Gemini App ↗"
        },
        {
          id: "nc-2",
          title: "2. Своя база знаний без галлюцинаций в NotebookLM",
          minutes: 15,
          goal: "Загрузить свои PDF/ссылки и получать ответы строго по вашим документам.",
          action: "Создайте новый блокнот в NotebookLM (до 50 источников бесплатно), загрузите 2–3 PDF или статьи и сгенерируйте сводную таблицу.",
          toolIds: ["notebooklm"],
          copyLabel: "Запрос в NotebookLM",
          copySnippet: "На основе только загруженных источников составь чеклист из 7 практических шагов и выдели противоречия или пробелы, если они есть. Для каждого пункта укажи точную цитату.",
          tryUrl: "https://notebooklm.google/",
          tryLabel: "Открыть NotebookLM ↗"
        },
        {
          id: "nc-3",
          title: "3. Первые тесты в песочнице Google AI Studio (Playground)",
          minutes: 15,
          goal: "Понять разницу между обычным чатом и управляемым промптом разработчика.",
          action: "Откройте Google AI Studio, выберите актуальную модель Gemini 4 (не используйте устаревшие Gemini 2.5 или gemini-4-argon), задайте System Instructions и посмотрите счётчик токенов.",
          toolIds: ["google-ai-studio", "gemini-4"],
          copyLabel: "System Prompt для строгого JSON",
          copySnippet: "Ты — аналитик данных. Извлекай из текста только факты. Если данных нет, пиши null. Отвечай строго валидным JSON формата: {\"summary\": string, \"risks\": string[], \"cost_usd\": number|null}.",
          tryUrl: "https://aistudio.google.com/",
          tryLabel: "Открыть AI Studio ↗"
        },
        {
          id: "nc-4",
          title: "4. Бесплатный живой дашборд в Looker Studio",
          minutes: 15,
          goal: "Собрать интерактивный отчёт из Google Таблицы без Excel-рутины.",
          action: "Подключите любую Google Таблицу с расходами или лидами в Looker Studio и выведите 2 графика + фильтр по датам.",
          toolIds: ["looker-studio"],
          copyLabel: "Чеклист структуры дашборда",
          copySnippet: "1. Верхний ряд KPI: Всего заявок | Конверсия % | Средний чек | Затраты.\n2. Динамика по неделям (линейный график).\n3. Таблица по источникам трафика с фильтром дат и канала.",
          tryUrl: "https://lookerstudio.google.com/",
          tryLabel: "Открыть Looker Studio ↗"
        },
        {
          id: "nc-5",
          title: "5. Первые креативы в Google Flow (50 кредитов/день бесплатно)",
          minutes: 10,
          goal: "Сгенерировать тестовый баннер или короткий видео-тизер без дизайнера.",
          action: "Зайдите в Google Flow на бесплатном тарифе, потратьте часть из 50 ежедневных кредитов на тест одной обложки через Imagen и короткой сцены через Veo.",
          toolIds: ["google-flow", "imagen", "veo"],
          copyLabel: "Промпт для продуктового визуала",
          copySnippet: "Clean minimalist studio product shot on dark slate background, soft rim lighting, sharp typography space on the left, photorealistic editorial style, 16:9",
          tryUrl: "https://labs.google/flow",
          tryLabel: "Открыть Google Flow ↗"
        }
      ]
    },
    {
      id: "track-mvp",
      title: "Запуск коммерческого MVP за $0",
      badge: "Разработка MVP",
      color: "#059669",
      description: "Практический путь от пустой папки до живого AI-сайта или SaaS с бесплатным бэкендом, аналитикой и защитой бюджета.",
      steps: [
        {
          id: "mvp-1",
          title: "1. Настройка экономной среды в Google Antigravity",
          minutes: 10,
          goal: "Сразу сократить расход 5-часовых квот и защититься от 4x перерасхода.",
          action: "Работайте базовым агентом (1x), отключите лишние MCP-серверы и заведите в корне проекта файл правил AGENTS.md.",
          toolIds: ["google-antigravity"],
          copyLabel: "Команда проверки MCP",
          copySnippet: "agy mcp list\n# Отключите ненужные в текущей задаче серверы:\nagy mcp disable <server-name>",
          tryUrl: "https://antigravity.google/docs",
          tryLabel: "Документация Antigravity ↗"
        },
        {
          id: "mvp-2",
          title: "2. Выпуск API-ключа в AI Studio с границами приватности",
          minutes: 10,
          goal: "Получить ключ Gemini API и не нарушить правила безопасности.",
          action: "Создайте API-ключ в Google AI Studio, сохраните его только в .env (в .gitignore) и никогда не передавайте ПДн или секреты в Free Tier.",
          toolIds: ["google-ai-studio", "gemini-api"],
          copyLabel: "Шаблон .env (без реальных ключей)",
          copySnippet: "GEMINI_API_KEY=<YOUR_GEMINI_API_KEY>\nGEMINI_MODEL=gemini-4-hydrogen",
          tryUrl: "https://aistudio.google.com/apikey",
          tryLabel: "Ключи в AI Studio ↗"
        },
        {
          id: "mvp-3",
          title: "3. Первый вызов Gemini 4 через актуальный SDK",
          minutes: 15,
          goal: "Использовать новый официальный SDK (@google/genai / google-genai), а не устаревший пакет.",
          action: "Установите google-genai (Python) или @google/genai (Node.js) и выполните тестовый запрос к gemini-4-hydrogen.",
          toolIds: ["gemini-api", "gemini-4"],
          copyLabel: "Код на Node.js (@google/genai)",
          copySnippet: "import { GoogleGenAI } from '@google/genai';\nconst ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });\nconst res = await ai.models.generateContent({\n  model: 'gemini-4-hydrogen',\n  contents: 'Составь 3 коротких УТП для сервиса анализа PDF'\n});\nconsole.log(res.text);",
          tryUrl: "https://ai.google.dev/gemini-api/docs",
          tryLabel: "Документация Gemini API ↗"
        },
        {
          id: "mvp-4",
          title: "4. Защита бюджета GCP и деплой API на Cloud Run (2M req бесплатно)",
          minutes: 20,
          goal: "Развернуть бэкенд без администрирования серверов и без риска случайных счетов.",
          action: "Перед включением биллинга Blaze поставьте Budget Alert на $1 и $5, затем задеплойте API-прокси в Cloud Run в поддерживаемом Always Free регионе.",
          toolIds: ["gcp-core", "cloud-run"],
          copyLabel: "Команда деплоя в Cloud Run",
          copySnippet: "gcloud run deploy mvp-api --source . --region us-central1 --allow-unauthenticated",
          tryUrl: "https://cloud.google.com/free",
          tryLabel: "GCP Always Free ↗"
        },
        {
          id: "mvp-5",
          title: "5. База данных для старта ($0): Firestore vs Neon/Supabase",
          minutes: 15,
          goal: "Выбрать БД без ежемесячного счёта (избегая платного Cloud SQL на старте).",
          action: "Для мобильного/NoSQL выберите Cloud Firestore (50k чтений/день бесплатно); для классического SQL-веба возьмите Neon Free (1 GB) или Supabase Free (500 MB).",
          toolIds: ["cloud-firestore", "firebase", "cloud-sql"],
          copyLabel: "Правило выбора БД в ТЗ",
          copySnippet: "Если нужен SQL (JOIN, отчёты, Postgres) -> Neon Free или Supabase Free.\nЕсли нужен офлайн-синк и Flutter -> Firebase + Cloud Firestore.\nCloud SQL и AlloyDB на этапе MVP НЕ использовать (нет Free Tier).",
          tryUrl: "https://firebase.google.com/docs/firestore",
          tryLabel: "Документация Firestore ↗"
        },
        {
          id: "mvp-6",
          title: "6. Подключение аналитики GA4, Search Console и проверки скорости",
          minutes: 15,
          goal: "Начать собирать трафик и видеть технические ошибки SEO с первого дня.",
          action: "Поставьте счётчик GA4, подтвердите домен в Search Console и прогоните главную страницу через PageSpeed Insights.",
          toolIds: ["ga4", "google-search-console", "pagespeed-insights"],
          copyLabel: "Запрос проверки PageSpeed API",
          copySnippet: "curl \"https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https://YOUR-SITE.COM&strategy=mobile\"",
          tryUrl: "https://search.google.com/search-console/",
          tryLabel: "Открыть Search Console ↗"
        }
      ]
    },
    {
      id: "track-automation",
      title: "Автоматизация бизнеса и аналитики без подписок",
      badge: "Автоматизация",
      color: "#D97706",
      description: "Замените платные Zapier / Make и дорогие BI-сервисы на бесплатные скрипты Workspace, BigQuery и Looker Studio.",
      steps: [
        {
          id: "auto-1",
          title: "1. Первая автоматизация в Google Apps Script ($0)",
          minutes: 15,
          goal: "Научиться вызывать Gemini API прямо из Google Таблицы без серверов.",
          action: "Откройте Google Таблицу → Расширения → Apps Script и добавьте функцию обращения к Gemini Flash-Lite.",
          toolIds: ["apps-script", "gemini-api"],
          copyLabel: "Функция Apps Script -> Gemini",
          copySnippet: "function askGemini(promptText) {\n  const key = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');\n  const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=' + key;\n  const res = UrlFetchApp.fetch(url, {\n    method: 'post', contentType: 'application/json',\n    payload: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] })\n  });\n  return JSON.parse(res.getContentText()).candidates[0].content.parts[0].text;\n}",
          tryUrl: "https://script.google.com/",
          tryLabel: "Открыть Apps Script ↗"
        },
        {
          id: "auto-2",
          title: "2. Управление всеми скриптами сайта через Google Tag Manager",
          minutes: 15,
          goal: "Настраивать события конверсий без постоянных правок кода сайта.",
          action: "Установите один контейнер GTM на сайт, настройте триггер отправки формы и отправку события в GA4.",
          toolIds: ["gtm", "ga4"],
          copyLabel: "Схема событий dataLayer",
          copySnippet: "window.dataLayer = window.dataLayer || [];\nwindow.dataLayer.push({ event: 'lead_submit', plan: 'free_mvp' });",
          tryUrl: "https://tagmanager.google.com/",
          tryLabel: "Открыть GTM ↗"
        },
        {
          id: "auto-3",
          title: "3. Экспорт сырых событий GA4 в BigQuery (1 TiB/мес бесплатно)",
          minutes: 15,
          goal: "Избавиться от сэмплирования отчётов и сохранить вечную историю событий.",
          action: "В настройках администратора GA4 включите ежедневный экспорт в BigQuery Sandbox / Always Free.",
          toolIds: ["bigquery", "ga4"],
          copyLabel: "Безопасный SQL-запрос BigQuery",
          copySnippet: "-- Всегда фильтруйте партицию _TABLE_SUFFIX и не делайте SELECT *\nSELECT event_name, COUNT(*) AS cnt\nFROM `your_project.analytics_123456.events_*`\nWHERE _TABLE_SUFFIX >= FORMAT_DATE('%Y%m%d', DATE_SUB(CURRENT_DATE(), INTERVAL 7 DAY))\nGROUP BY event_name ORDER BY cnt DESC;",
          tryUrl: "https://console.cloud.google.com/bigquery",
          tryLabel: "Открыть BigQuery ↗"
        },
        {
          id: "auto-4",
          title: "4. Связка BigQuery + Looker Studio для живых отчётов",
          minutes: 10,
          goal: "Построить быстрый отчёт для бизнеса или клиентов за $0.",
          action: "Подключите таблицу BigQuery как источник в Looker Studio и настройте автоотправку PDF на почту.",
          toolIds: ["looker-studio", "bigquery"],
          copyLabel: "План автоматической рассылки",
          copySnippet: "Looker Studio -> Поделиться -> Запланировать доставку (каждый понедельник 09:00) -> Отправка PDF руководителю и команде.",
          tryUrl: "https://lookerstudio.google.com/",
          tryLabel: "Открыть Looker Studio ↗"
        },
        {
          id: "auto-5",
          title: "5. Когда переходить с Apps Script на n8n / Cloud Pub/Sub",
          minutes: 10,
          goal: "Не упереться в лимит 6 минут Apps Script на сложных процессах.",
          action: "Если процесс требует >6 минут, сотни вебхуков или работу с CRM/Telegram 24/7 — переносите логику в n8n Self-Hosted (Docker) или Cloud Run + Pub/Sub.",
          toolIds: ["apps-script", "cloud-pubsub", "cloud-run"],
          copyLabel: "Критерий выбора автоматизации",
          copySnippet: "Только Gmail/Sheets/Docs и <6 мин -> Apps Script ($0).\nСложные вебхуки, CRM, парсинг и боты -> n8n Self-Hosted (SUL) или Cloud Run + Pub/Sub.",
          tryUrl: "https://cloud.google.com/pubsub",
          tryLabel: "Документация Pub/Sub ↗"
        }
      ]
    },
    {
      id: "track-gpu-local",
      title: "Бесплатные GPU и приватный локальный AI",
      badge: "ML и $0 токены",
      color: "#4F46E5",
      description: "Запускайте открытые модели Gemma 4 на бесплатных T4 x2 в Kaggle, Colab или на своём ПК вообще без оплаты API.",
      steps: [
        {
          id: "gpu-1",
          title: "1. Получение 30+ часов бесплатных GPU T4 x2 в Kaggle",
          minutes: 15,
          goal: "Иметь стабильный бесплатный GPU-полигон каждую неделю.",
          action: "Зарегистрируйтесь на Kaggle, подтвердите телефон для включения GPU, выберите Accelerator: GPU T4 x2 (до 12 ч за сессию).",
          toolIds: ["kaggle"],
          copyLabel: "Проверка доступных GPU в ноутбуке",
          copySnippet: "!nvidia-smi\nimport torch\nprint('CUDA available:', torch.cuda.is_available(), 'GPUs:', torch.cuda.device_count())",
          tryUrl: "https://www.kaggle.com/code",
          tryLabel: "Открыть Kaggle Code ↗"
        },
        {
          id: "gpu-2",
          title: "2. Связка с Google Drive и agy CLI в Google Colab",
          minutes: 15,
          goal: "Использовать Colab для быстрых скриптов на Python 3.13 или разовых запусков A100.",
          action: "Создайте ноутбук в Google Colab, подключите Google Drive и проверьте среду Python 3.13.",
          toolIds: ["google-colab"],
          copyLabel: "Подключение Google Drive в Colab",
          copySnippet: "from google.colab import drive\ndrive.mount('/content/drive')\n!python --version",
          tryUrl: "https://colab.research.google.com/",
          tryLabel: "Открыть Google Colab ↗"
        },
        {
          id: "gpu-3",
          title: "3. Локальный приватный запуск Gemma 4 через Ollama ($0)",
          minutes: 15,
          goal: "Обрабатывать конфиденциальные документы без отправки в интернет.",
          action: "Установите Ollama (v0.40.x), включите сжатие KV-кэша q8_0 для экономии VRAM и запустите модель под объём вашей памяти (8/16/24 GB).",
          toolIds: ["gemma-4"],
          copyLabel: "Команды запуска Gemma 4 в Ollama",
          copySnippet: "# Экономия памяти KV-кэша на длинном контексте:\nset OLLAMA_KV_CACHE_TYPE=q8_0\n# Для 8 GB RAM/VRAM: gemma4:e4b | Для 16 GB: gemma4:12b\nollama run gemma4:12b",
          tryUrl: "https://ollama.com/",
          tryLabel: "Открыть Ollama ↗"
        },
        {
          id: "gpu-4",
          title: "4. Гигиена безопасности ML (CVE-2026-15717) и выбор Vertex AI",
          minutes: 10,
          goal: "Защитить Windows от уязвимости huggingface_hub и понять, когда нужен Vertex AI.",
          action: "Всегда обновляйте huggingface_hub до актуальной патченой версии, фиксируйте ревизии моделей и используйте Vertex AI только при корпоративных требованиях VPC/SLA.",
          toolIds: ["gemma-4", "vertex-ai"],
          copyLabel: "Команда обновления huggingface_hub",
          copySnippet: "pip install --upgrade huggingface_hub\n# Не передавайте недоверенные UNC-пути в --local-dir (CVE-2026-15717)",
          tryUrl: "https://cloud.google.com/vertex-ai",
          tryLabel: "Документация Vertex AI ↗"
        }
      ]
    }
  ],
  calculatorModels: [
    {
      id: "gemini-4-hydrogen",
      name: "Gemini 4 Hydrogen",
      inputPer1M: 1.50,
      outputPer1M: 7.50,
      supportsBatch: true,
      supportsSsdCache: true,
      note: "Оптимальный баланс цены/качества + бесплатный SSD-кэш"
    },
    {
      id: "gemini-4-neon",
      name: "Gemini 4 Neon",
      inputPer1M: 3.00,
      outputPer1M: 15.00,
      supportsBatch: true,
      supportsSsdCache: true,
      note: "Универсальная frontier-модель 1M контекста"
    },
    {
      id: "gemini-4-carbon",
      name: "Gemini 4 Carbon",
      inputPer1M: 4.00,
      outputPer1M: 20.00,
      supportsBatch: true,
      supportsSsdCache: true,
      note: "Тяжёлая инженерия, сложная архитектура и планирование"
    },
    {
      id: "gemini-3.5-flash-lite",
      name: "Gemini 3.5 Flash-Lite",
      inputPer1M: 0.25,
      outputPer1M: 1.50,
      supportsBatch: true,
      supportsSsdCache: false,
      note: "Минимальная цена для классификации, переводов и черновиков"
    },
    {
      id: "gemini-3.8-flash",
      name: "Gemini 3.8 Flash (цена до 2026-12-31)",
      inputPer1M: 0.75,
      outputPer1M: 3.75,
      supportsBatch: true,
      supportsSsdCache: false,
      note: "Внимание: с 2027-01-01 подорожает в 2x до $1.50 / $7.50"
    },
    {
      id: "gemini-free-tier",
      name: "Gemini API Free Tier (Flash / Gemma)",
      inputPer1M: 0.0,
      outputPer1M: 0.0,
      supportsBatch: false,
      supportsSsdCache: false,
      note: "$0, но ~10–15 RPM / 1,500 RPD и данные могут идти на обучение"
    },
    {
      id: "ollama-gemma-4",
      name: "Gemma 4 локально (Ollama)",
      inputPer1M: 0.0,
      outputPer1M: 0.0,
      supportsBatch: false,
      supportsSsdCache: false,
      note: "$0 за токены, 100% приватно на вашем ПК (16+ GB RAM/VRAM)"
    }
  ]
};
