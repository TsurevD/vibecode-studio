window.GOOGLE_TOOLS_PART1 = [
  // ======================== 1. AI-модели и генеративный AI ========================
  {
    id: "gemini-app",
    name: "Gemini (Web & Mobile App)",
    officialUrl: "https://gemini.google.com/",
    categoryId: "models-genai",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-007"],
    simpleExplanation: "Официальный умный чат-помощник Google для повседневной работы с текстом, кодом, изображениями, PDF и глубокого поиска (Deep Research).",
    capabilities: [
      "Диалоги с моделями семейства Gemini 4, анализ загруженных файлов и изображений",
      "Deep Research — автоматический многостраничный поиск и сбор аналитических отчётов",
      "Canvas для совместного редактирования текста и кода, голосовой режим Gemini Live",
      "Встроенный доступ к генерации картинок (Imagen) и треков/видео"
    ],
    bestFor: [
      "Быстрый поиск и структурирование информации из интернета",
      "Черновики текстов, писем, идей и разбор PDF без написания кода",
      "Личный AI-ассистент на смартфоне и в браузере"
    ],
    useCases: [
      "Сбор аналитического отчёта по рынку через Deep Research за 5 минут",
      "Перевод и краткий пересказ объёмного PDF-договора",
      "Мозговой штурм структуры лендинга в режиме Canvas"
    ],
    pros: [
      "Нулевой порог входа — работает сразу в браузере и на телефоне",
      "Мощный бесплатный уровень без привязки банковской карты",
      "Нативная интеграция с Google-аккаунтом, Deep Research и мультимодальностью"
    ],
    cons: [
      "Не подходит для программной интеграции в свой сайт/бэкенд (нужен Gemini API)",
      "На бесплатном аккаунте история может использоваться для улучшения продуктов (настройка активности)",
      "Лимиты на тяжёлые модели жёстче, чем в платных планах Pro/Ultra"
    ],
    pricingAndFreeLimits: "Бесплатно ($0) с доступом к базовым моделям Gemini и ограниченному Deep Research; расширенные лимиты и frontier-модели открываются в подписках Google AI Plus (~$4.99/мес), Pro ($19.99/мес) и Ultra ($99.99–$199.99/мес) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требуется личный или корпоративный Google-аккаунт",
      "Нет программного REST/SDK доступа — для кода используйте Gemini API или AI Studio"
    ],
    analogues: {
      google: ["google-ai-studio", "notebooklm", "gemini-api"],
      competitors: ["ChatGPT (OpenAI)", "Claude.ai (Anthropic)", "Perplexity AI"]
    },
    integrations: ["google-ai-plans", "notebooklm", "google-workspace-ai", "imagen", "veo", "lyria"],
    projectExamples: [
      "Ежедневный личный ресёрч и подготовка ТЗ перед запуском проекта в Antigravity",
      "Проверка маркетинговых текстов и гипотез"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Лучшая бесплатная точка входа в модели Google для ежедневных нетехнических и аналитических задач без настройки кода.",
    costTier: 1,
    scores: {
      practicality: 9,
      simplicity: 10,
      costValue: 9,
      timeSaving: 9,
      integration: 7,
      commercialPotential: 6,
      uniqueness: 7
    },
    overlaps: ["google-ai-studio", "notebooklm"]
  },
  {
    id: "gemini-4",
    name: "Gemini 4 (Carbon / Neon / Hydrogen / Live)",
    officialUrl: "https://ai.google.dev/gemini-api/docs",
    categoryId: "models-genai",
    status: "VERIFIED",
    lastChecked: "2026-12-08",
    sources: ["SRC-003", "SRC-004", "SRC-005"],
    simpleExplanation: "Главное поколение AI-моделей Google 2026 года: быстрая и экономичная Hydrogen для рутины, универсальная Neon и мощная Carbon для сложной инженерии.",
    capabilities: [
      "Единое контекстное окно 1 000 000 токенов (текст, код, изображения, PDF, длинное видео и аудио)",
      "Управление глубиной рассуждений thinking_level (low / medium / high / xhigh)",
      "Durable Implicit Caching (бесплатный кэш на SSD до 12 часов для повторяющихся контекстов)",
      "Новая gemini-4-live для голосовых и живых ассистентов (TTFT в 3× быстрее при thinking_level: MINIMAL)",
      "Structured Outputs (строгий JSON Schema), tool calling и поиск Google Grounding"
    ],
    bestFor: [
      "Агентное программирование и анализ целых репозиториев в одном окне 1M",
      "Обработка длинных PDF, аудиозаписей звонков и видео без стороннего OCR/Whisper",
      "Баланс скорости и цены в продакшен-приложениях через Hydrogen vs Neon/Carbon"
    ],
    useCases: [
      "Роль Executor (Hydrogen) + Orchestrator (Neon/Carbon) в Google Antigravity",
      "Автоматическая расшифровка и суммаризация часовых видеовстреч через API",
      "Снижение счёта на длинных системных промптах за счёт Durable Implicit Caching"
    ],
    pros: [
      "Плоская цена на всём 1M-окне у семейства Gemini 4",
      "Нативная поддержка видео и аудио «из коробки»",
      "Бесплатный SSD-кэш (Durable Implicit Caching) и скидка 50% в Batch API"
    ],
    cons: [
      "Конфигурация gemini-4-argon отключается 2026-12-15 (авто-роутинг на более дорогой Carbon)",
      "Режим мышления xhigh увеличивает задержку и оплачивается как выходные токены",
      "Топовые модели Carbon/Neon в API и Antigravity требуют платного доступа"
    ],
    pricingAndFreeLimits: "В Gemini API есть бесплатный тир на лёгких моделях (~10–15 RPM, до 1,500 RPD), платный API тарифицируется за 1M токенов с 50% скидкой в Batch API; в подписках — через Free / Plus / Pro ($19.99) / Ultra. Точные ставки по каждой подмодели сверять в прайсинге ai.google.dev [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Запрещено использовать выведенный Gemini 2.5 и отключаемый 2026-12-15 gemini-4-argon",
      "Для приватности коммерческих данных нужен Paid Tier API или Vertex AI"
    ],
    analogues: {
      google: ["gemma-4", "genie-4"],
      competitors: ["Claude 5.5 (Opus / Sonnet)", "OpenAI GPT-6.2 (Astra / Sol)", "DeepSeek-V4.1"]
    },
    integrations: ["google-antigravity", "gemini-api", "google-ai-studio", "vertex-ai", "firebase"],
    projectExamples: [
      "Мультиагентные системы разработки и код-ревью",
      "Ассистенты поддержки по базе PDF и видеоинструкциям"
    ],
    verdict: "Рекомендую изучить",
    verdictReason: "Фундаментальное семейство моделей всей экосистемы Google 2026 года — знание ролей Hydrogen/Neon/Carbon напрямую экономит бюджет и квоты.",
    costTier: 1,
    scores: {
      practicality: 10,
      simplicity: 8,
      costValue: 9,
      timeSaving: 10,
      integration: 10,
      commercialPotential: 10,
      uniqueness: 9
    },
    overlaps: ["gemma-4"]
  },
  {
    id: "gemma-4",
    name: "Gemma 4 (Open-Weight: E2B / E4B / 12B / 26B MoE / 31B)",
    officialUrl: "https://ai.google.dev/gemma",
    categoryId: "models-genai",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-015", "SRC-018", "SRC-027"],
    simpleExplanation: "Бесплатные открытые (open-weight) модели от Google под лицензией Apache 2.0, которые можно скачать и запускать полностью у себя на компьютере или в облаке.",
    capabilities: [
      "Линейка размеров: компактные E2B/E4B, универсальная 12B, быстрая 26B MoE и мощная 31B",
      "Контекстное окно до 256K токенов и лицензия Apache 2.0 (разрешено коммерческое использование)",
      "Специализированные доменные варианты (например, MedGemma 2 / CellGemma)",
      "Простой локальный запуск через Ollama, LM Studio, llama.cpp или в Kaggle/Colab"
    ],
    bestFor: [
      "100% приватной обработки данных без отправки в облачные API",
      "Снижения затрат на токены до $0 при наличии собственного ПК/сервера",
      "Экспериментов с дообучением (fine-tuning) на Kaggle или Colab"
    ],
    useCases: [
      "Локальный ассистент на ноутбуке с 16 GB RAM (Gemma 4 12B в Q4 через Ollama)",
      "Массовая классификация и извлечение данных без лимитов RPM/RPD",
      "Офлайн-скрипты и локальный RAG по приватным документам"
    ],
    pros: [
      "Лицензия Apache 2.0 — полная коммерческая свобода без роялти",
      "Отсутствие утечек данных в сторонние облака при локальном запуске",
      "Работает на потребительском железе (от 8 GB для E2B/E4B до 24 GB VRAM для 31B)"
    ],
    cons: [
      "Уступает облачным frontier-моделям (Gemini 4 Carbon / Neon) в сверхсложной инженерии",
      "Требует локальной памяти (VRAM/RAM) или аренды GPU при больших нагрузках",
      "Длинный контекст требует запаса памяти под KV-кэш (рекомендуется q8_0)"
    ],
    pricingAndFreeLimits: "$0 за веса и коммерческое использование (Apache 2.0). Также доступна в Gemini API Free Tier и через локальные движки Ollama / LM Studio / llama.cpp без оплаты за токены [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Для 12B (Q4) требуется ~8–16 GB RAM/VRAM; для 31B (Q4) — ~20–24 GB VRAM",
      "Обязательно обновлять huggingface_hub при скачивании на Windows (защита от CVE-2026-15717)"
    ],
    analogues: {
      google: ["gemini-4"],
      competitors: ["Llama 4 (Scout/Maverick)", "Qwen 4 / Qwen4-35B-A3B", "DeepSeek-V4.1-Flash"]
    },
    integrations: ["kaggle", "google-colab", "vertex-ai", "gemini-api"],
    projectExamples: [
      "Приватный корпоративный поиск по внутренним регламентам",
      "Локальная предобработка текстов и тегирование до отправки в облачный API"
    ],
    verdict: "Рекомендую изучить",
    verdictReason: "Главный инструмент экономии и приватности: позволяет заменить платные API в рутинных и конфиденциальных задачах за $0.",
    costTier: 0,
    scores: {
      practicality: 8,
      simplicity: 7,
      costValue: 10,
      timeSaving: 7,
      integration: 8,
      commercialPotential: 9,
      uniqueness: 8
    },
    overlaps: ["gemini-4"]
  },
  {
    id: "notebooklm",
    name: "NotebookLM / NotebookLM Plus",
    officialUrl: "https://notebooklm.google/",
    categoryId: "models-genai",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-007", "SRC-029"],
    simpleExplanation: "Умный исследовательский блокнот: вы загружаете свои PDF, ссылки, YouTube-ролики и заметки, а AI отвечает строго по вашим источникам со ссылками на цитаты и умеет делать аудиоподкасты.",
    capabilities: [
      "Индексация набора ваших документов с точными кликабельными ссылками на абзацы-источники",
      "Минимальные галлюцинации за счёт жёсткой привязки к загруженным материалам",
      "Генерация интерактивных аудиообзоров (подкастов), учебных гайдов и брифингов",
      "Командный обмен блокнотами в NotebookLM Plus"
    ],
    bestFor: [
      "Быстрого изучения новой предметной области, книг, документации и курсов",
      "Анализа десятков PDF-договоров, исследований или конспектов встреч",
      "Подготовки учебных материалов и онбординга сотрудников"
    ],
    useCases: [
      "Загрузить 20 PDF спецификаций и за 10 минут получить сравнительную таблицу требований",
      "Превратить длинный технический отчёт в 10-минутный аудиоразбор для прослушивания в дороге",
      "Создать базу ответов для команды по регламентам проекта"
    ],
    pros: [
      "Отвечает по вашим источникам с проверяемыми цитатами",
      "Очень щедрый бесплатный тариф (до 100 блокнотов)",
      "Не требует навыков программирования или настройки векторных БД"
    ],
    cons: [
      "Нет открытого программного API для встраивания в сторонние сайты",
      "Ограничение до 50 источников на блокнот в стандартной бесплатной версии",
      "Урезанные возможности кастомизации промпта по сравнению с AI Studio"
    ],
    pricingAndFreeLimits: "Стандартная версия: $0 (до 100 блокнотов и до 50 источников в каждом). NotebookLM Plus (расширенные лимиты и функции совместной работы) включён в подписки Google AI Plus/Pro/Ultra и планы Google Workspace [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требуется Google-аккаунт",
      "Не подходит как backend-движок для внешнего SaaS (используйте Gemini API + векторную БД)"
    ],
    analogues: {
      google: ["gemini-app", "google-ai-studio"],
      competitors: ["Perplexity Spaces", "ChatGPT Projects", "AnythingLLM / Open WebUI (локально)"]
    },
    integrations: ["gemini-app", "google-ai-plans", "google-workspace-ai"],
    projectExamples: [
      "Изучение документации новых API перед разработкой",
      "Анализ отзывов клиентов и расшифровок интервью"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Самый быстрый бесплатный способ работать с собственной базой документов без программирования RAG-пайплайна.",
    costTier: 0,
    scores: {
      practicality: 9,
      simplicity: 10,
      costValue: 10,
      timeSaving: 10,
      integration: 5,
      commercialPotential: 6,
      uniqueness: 9
    },
    overlaps: ["gemini-app"]
  },
  {
    id: "google-ai-plans",
    name: "Google AI Plans (Free / Plus / Pro / Ultra)",
    officialUrl: "https://one.google.com/",
    categoryId: "models-genai",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-007", "SRC-029"],
    simpleExplanation: "Линейка подписок Google, которая объединяет расширенный доступ к моделям Gemini, квоты Google Antigravity, кредиты видеостудии Flow, NotebookLM Plus и облачное хранилище Google One.",
    capabilities: [
      "Единая подписка на Gemini App, Antigravity (5-часовые квоты), Google Flow, NotebookLM Plus и Workspace AI",
      "Облачное хранилище Google Drive/Photos от 400 GB (Plus) до 5 TB (Pro) и 20–30 TB (Ultra)",
      "Ежемесячные пакеты креативных AI-кредитов (от 200 в Plus до 10 000–25 000 в Ultra)",
      "Повышенные лимиты для агента Jules и приоритетный доступ к frontier-моделям"
    ],
    bestFor: [
      "Оплаты единого пакета для ежедневной разработки в Antigravity и личной работы",
      "Экономии при одновременном использовании облачного диска 5 TB, Gemini и Flow",
      "Снятия жёстких ограничений бесплатного тарифа в интерактивных инструментах"
    ],
    useCases: [
      "Подписка Pro ($19.99/мес) для соло-разработчика в Antigravity + 5 TB диска + 1,000 кредитов Flow",
      "Использование бесплатного уровня ($0) на этапе обучения и тестирования",
      "План Ultra для тяжёлого видеопродакшена в Flow и интенсивного /swarm"
    ],
    pros: [
      "Pro ($19.99/мес) — одно из лучших предложений на рынке по сочетанию IDE-квот, моделей и 5 TB диска",
      "Прозрачное разделение уровней от $0 до Ultra",
      "Единый аккаунт без десятка разрозненных счетов"
    ],
    cons: [
      "НЕ включает API-токены Google AI Studio / Gemini API (биллинг API полностью отдельный!)",
      "План Ultra ($99.99–$199.99/мес) избыточен для большинства индивидуальных задач",
      "Не защищает от быстрого сжигания квот при использовании 4x кастомных агентов в Antigravity"
    ],
    pricingAndFreeLimits: "Free ($0, 50 кредитов Flow/день); Google AI Plus (~$4.99/мес, ~400 GB, 200 кредитов/мес); Google AI Pro ($19.99/мес, 5 TB, 1,000 кредитов/мес, повышенные 5-ч квоты Antigravity); Google AI Ultra ($99.99–$199.99/мес, 20–30 TB, 10,000–25,000 кредитов/мес) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Подписка не даёт бесплатных квот на вызовы Gemini API из кода вашего сайта",
      "5-часовые и недельные лимиты в Antigravity остаются даже на платных тарифах"
    ],
    analogues: {
      google: ["gemini-api", "gcp-core"],
      competitors: ["ChatGPT Plus / Pro", "Claude Pro / Max", "Cursor Pro"]
    },
    integrations: ["gemini-app", "google-antigravity", "google-flow", "notebooklm", "jules", "google-workspace-ai"],
    projectExamples: [
      "Ежемесячный рабочий набор фрилансера или основателя MVP ($19.99 Pro)",
      "Контент-студия с регулярной генерацией видео в Flow"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "На старте достаточно Free ($0) + дешёвого Gemini API по факту использования. Подписку Pro ($19.99) берите, когда упрётесь в квоты Antigravity или нужен Google Flow + 5 TB.",
    costTier: 2,
    scores: {
      practicality: 8,
      simplicity: 9,
      costValue: 8,
      timeSaving: 8,
      integration: 9,
      commercialPotential: 8,
      uniqueness: 8
    },
    overlaps: ["gemini-api"]
  },

  // ======================== 2. AI-агенты и автоматизация ========================
  {
    id: "google-antigravity",
    name: "Google Antigravity (Desktop IDE & agy CLI)",
    officialUrl: "https://antigravity.google/docs",
    categoryId: "agents-automation",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-001", "SRC-002"],
    simpleExplanation: "Основная агентная среда разработки от Google: умеет сама планировать архитектуру, читать и редактировать файлы проекта, запускать команды в терминале, тестировать сайты в браузере и координировать субагентов.",
    capabilities: [
      "Двухфазный режим Orchestrator (Plan Mode) → Executor (быстрое выполнение)",
      "Правила (AGENTS.md / .agents/rules/), навыки (Skills), Python Workflows и расписание (/schedule)",
      "Подключение внешних инструментов через MCP, встроенный браузерный агент и песочница терминала",
      "CLI-интерфейс agy (локально проверена v1.5.6) с headless-режимом (-p) и ACP"
    ],
    bestFor: [
      "Создания сайтов, приложений, MVP и многофайлового рефакторинга",
      "Оркестрации команд знаний и сложных инженерных задач",
      "Автоматической проверки UI в браузере и прогона тестов после правок"
    ],
    useCases: [
      "Развёртывание полного веб-приложения с нуля по плану Orchestrator → Executor",
      "Построение локальной базы знаний команды из нескольких ролей",
      "Автоматический аудит PR и запуск тестов через headless agy -p"
    ],
    pros: [
      "Полный цикл разработки в одном инструменте (код + терминал + браузер + MCP)",
      "Есть бесплатный индивидуальный уровень и простая работа в текущем репозитории",
      "Гибкая система правил AGENTS.md и экономия контекста"
    ],
    cons: [
      "С версии agy >= 1.5.17 кастомные и производные агенты расходуют 4x квоты",
      "Лишние включённые MCP-серверы быстро съедают контекст и 5-часовое окно квот",
      "Нельзя использовать GEMINI_API_KEY для расширения квот agy"
    ],
    pricingAndFreeLimits: "Отдельной подписки нет: доступен бесплатный индивидуальный план и расширенные 5-часовые/недельные окна в планах Google AI Pro ($19.99/мес), Ultra ($99.99–$199.99/мес) или корпоративном Enterprise [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Работайте базовым агентом (1x) с AGENTS.md и Skills, избегая лишних 4x кастомных агентов",
      "Отключайте неиспользуемые MCP командой agy mcp disable <name>"
    ],
    analogues: {
      google: ["google-ai-studio", "jules", "adk"],
      competitors: ["Cursor", "Claude Code", "Windsurf", "GitHub Copilot Workspace"]
    },
    integrations: ["gemini-4", "google-ai-plans", "google-colab", "firebase"],
    projectExamples: [
      "Создание интерактивного Google AI Ecosystem Explorer и базы знаний",
      "Разработка и тестирование веб-приложений, CLI-утилит и ботов"
    ],
    verdict: "Рекомендую изучить",
    verdictReason: "Главный рабочий инструмент разработки в экосистеме Google 2026 года — заменяет ручную рутину и связывает воедино модели, терминал и браузер.",
    costTier: 1,
    scores: {
      practicality: 10,
      simplicity: 8,
      costValue: 9,
      timeSaving: 10,
      integration: 10,
      commercialPotential: 10,
      uniqueness: 9
    },
    overlaps: ["google-ai-studio", "jules", "firebase-studio"]
  },
  {
    id: "jules",
    name: "Jules (Google Coding Agent)",
    officialUrl: "https://jules.google/",
    categoryId: "agents-automation",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-029"],
    simpleExplanation: "Автономный облачный программист от Google для GitHub: вы даёте ему задачу, он сам клонирует ваш репозиторий в облачную VM, пишет код, запускает тесты и открывает готовый Pull Request.",
    capabilities: [
      "Асинхронная работа в облачной виртуальной машине без нагрузки на ваш компьютер",
      "Автоматическое планирование правок, выполнение тестов и генерация аудио-отчётов/диффов",
      "Нативная интеграция с GitHub-репозиториями и создание Pull Request",
      "Параллельный запуск нескольких фоновых задач на платных тарифах"
    ],
    bestFor: [
      "Фоновых рутинных задач: написания юнит-тестов, обновления зависимостей, фиксов мелких багов",
      "Делегирования задач в существующем GitHub-проекте с мобильного или пока занята локальная IDE"
    ],
    useCases: [
      "Поручить Jules покрыть новый модуль тестами и прислать PR на ревью",
      "Обновить устаревшие импорты или зависимости в нескольких репозиториях параллельно"
    ],
    pros: [
      "Не занимает локальный компьютер и позволяет работать асинхронно",
      "Показывает план изменений до финального применения в PR",
      "Есть бесплатный базовый лимит задач"
    ],
    cons: [
      "Работает только с подключёнными GitHub-репозиториями (слабее для локальных прототипов без GitHub)",
      "Менее интерактивен, чем локальная работа в Google Antigravity",
      "На бесплатном тарифе жёсткое ограничение по числу задач в день (~15)"
    ],
    pricingAndFreeLimits: "Бесплатный базовый уровень (порядок ~15 задач/день); расширенное число одновременных задач и многоагентных потоков входит в планы Google AI Pro ($19.99) и Ultra [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требуется привязка аккаунта GitHub и права доступа к репозиторию",
      "В репозитории желательны автотесты, чтобы Jules сам проверял корректность правок"
    ],
    analogues: {
      google: ["google-antigravity", "adk"],
      competitors: ["GitHub Copilot Coding Agent", "OpenAI Codex Web", "Devin"]
    },
    integrations: ["google-ai-plans", "gemini-4"],
    projectExamples: [
      "Поддержка существующих open-source или коммерческих GitHub-проектов",
      "Массовое добавление тестов и исправление типовых issue"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Отличный фоновый помощник для GitHub-репозиториев, но как основная среда разработки удобнее и гибче Google Antigravity.",
    costTier: 1,
    scores: {
      practicality: 8,
      simplicity: 8,
      costValue: 8,
      timeSaving: 9,
      integration: 7,
      commercialPotential: 8,
      uniqueness: 7
    },
    overlaps: ["google-antigravity"]
  },
  {
    id: "adk",
    name: "Agent Development Kit (ADK)",
    officialUrl: "https://google.github.io/adk-docs/",
    categoryId: "agents-automation",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-008", "SRC-029"],
    simpleExplanation: "Открытый Python/кодовый фреймворк от Google для программистов, чтобы собирать собственные многоагентные системы с инструментами, памятью и деплоем в облако.",
    capabilities: [
      "Проектирование иерархий агентов, субагентов, маршрутизаторов и последовательных пайплайнов в коде",
      "Оптимизация под модели Gemini и интеграция с MCP и инструментами Vertex AI",
      "Локальный отладчик (веб-интерфейс трассировки шагов агента) и оценка качества (evals)",
      "Прямой деплой готовых агентов в Cloud Run или Vertex AI Agent Engine"
    ],
    bestFor: [
      "Создания собственных продакшен-агентов (например, AI-оператора поддержки или CRM-ассистента) внутри вашего сервиса",
      "Команд, которым нужен строгий контроль логики агента в Python вместо no-code конструкторов"
    ],
    useCases: [
      "Собрать бэкенд-агента бронирования с проверкой БД и задеплоить его в Cloud Run",
      "Создать мультиагентный пайплайн обработки входящих заявок на базе Gemini API"
    ],
    pros: [
      "Open-source фреймворк — $0 за лицензию",
      "Нативная совместимость с Gemini API, Vertex AI, Cloud Run и протоколом MCP",
      "Встроенный UI для отладки вызовов инструментов и состояния сессии"
    ],
    cons: [
      "Требует уверенного знания Python и архитектуры API (не для новичков без кода)",
      "Меньше готовых бизнес-коннекторов «из коробки», чем в n8n"
    ],
    pricingAndFreeLimits: "Сам фреймворк ADK бесплатный и открытый ($0). Вы оплачиваете только вызовы моделей (через Gemini API или Vertex AI) и хостинг (например, Cloud Run Always Free) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требуется Python-окружение и ключ Gemini API или проект GCP"
    ],
    analogues: {
      google: ["google-antigravity", "vertex-ai"],
      competitors: ["LangGraph / LangChain", "CrewAI", "OpenAI Agents SDK", "AutoGen"]
    },
    integrations: ["gemini-api", "vertex-ai", "cloud-run", "gemini-4"],
    projectExamples: [
      "AI-бот поддержки клиентов с доступом к базе заказов",
      "Корпоративный агент для анализа отчётов и запуска внутренних API"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Стоит изучать, когда вы переходите от личного использования Antigravity к созданию собственных AI-агентов как продукта для клиентов.",
    costTier: 0,
    scores: {
      practicality: 8,
      simplicity: 5,
      costValue: 9,
      timeSaving: 7,
      integration: 9,
      commercialPotential: 9,
      uniqueness: 7
    },
    overlaps: ["google-antigravity", "vertex-ai"]
  },
  {
    id: "apps-script",
    name: "Google Apps Script",
    officialUrl: "https://developers.google.com/apps-script",
    categoryId: "agents-automation",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-032"],
    simpleExplanation: "Бесплатная встроенная среда JavaScript прямо внутри Google Таблиц, Документов, Почты и Диска, позволяющая автоматизировать рутину без покупки серверов.",
    capabilities: [
      "Чтение и запись в Google Sheets, Docs, Gmail, Calendar, Drive и Forms в пару строк кода",
      "Запуск по расписанию (триггеры по времени) или при заполнении Google-формы / правке таблицы",
      "Отправка HTTP-запросов (UrlFetchApp) к Gemini API, Telegram, CRM и вебхукам",
      "Публикация простых внутренних веб-форм и API-эндпоинтов без деплоя сервера"
    ],
    bestFor: [
      "Быстрой и бесплатной автоматизации малого бизнеса на базе Google Таблиц и Gmail",
      "Связки Google Sheets + Gemini API для массовой генерации/классификации строк",
      "Замены платных тарифов Zapier/Make для простых сценариев внутри Google Workspace"
    ],
    useCases: [
      "Скрипт, который каждую ночь забирает заявки из Gmail, обрабатывает их через Gemini API и кладёт в Google Sheets",
      "Автогенерация счетов и договоров в Google Docs/PDF по данным из таблицы",
      "Уведомления в Telegram/Slack при появлении новой строки от клиента"
    ],
    pros: [
      "Абсолютно бесплатно ($0) — не нужен ни хостинг, ни Docker, ни банковская карта",
      "Мгновенная нативная авторизация ко всем сервисам Google Workspace",
      "Код легко пишется с помощью Antigravity или Gemini за 2 минуты"
    ],
    cons: [
      "Жёсткий лимит времени одного выполнения — 6 минут",
      "Низкие дневные квоты на личном @gmail.com (порядка 50–100 писем/ограниченные URL-запросы; выше на платном Workspace)",
      "Ограничение ~30 одновременных выполнений не подходит для нагруженных публичных веб-сервисов"
    ],
    pricingAndFreeLimits: "$0 для любых Google-аккаунтов (@gmail.com и Workspace). Ключевые квоты: 6 мин на запуск, ~30 одновременных выполнений веб-приложения, суточные лимиты на письма и UrlFetch (выше в корпоративном Workspace) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Язык программирования — JavaScript (ES6+ V8 runtime)",
      "Для сложных очередей и интеграций с десятками не-Google сервисов лучше n8n Self-Hosted"
    ],
    analogues: {
      google: ["google-workspace-ai", "cloud-run"],
      competitors: ["n8n (Self-Hosted)", "Zapier", "Make.com", "Microsoft Power Automate"]
    },
    integrations: ["google-workspace-ai", "gemini-api", "bigquery", "looker-studio"],
    projectExamples: [
      "CRM-мини и автоответчик в Google Таблицах для малого бизнеса",
      "Автоматический парсер отчётов и отправка дайджестов на почту"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Один из самых недооценённых бесплатных инструментов экономии: заменяет платные SaaS-коннекторы для всей рутины вокруг Таблиц и Почты.",
    costTier: 0,
    scores: {
      practicality: 9,
      simplicity: 8,
      costValue: 10,
      timeSaving: 9,
      integration: 9,
      commercialPotential: 8,
      uniqueness: 9
    },
    overlaps: ["google-workspace-ai"]
  },
  {
    id: "google-workspace-ai",
    name: "Google Workspace AI (Gemini Agent, Meet Live Translate)",
    officialUrl: "https://workspace.google.com/solutions/ai/",
    categoryId: "agents-automation",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-011"],
    simpleExplanation: "Встроенный AI-помощник прямо в интерфейсе Gmail, Google Документов, Таблиц, Презентаций и Meet (включая живой перевод речи на 63 языка и автоитоги встреч).",
    capabilities: [
      "Универсальный агент Gemini в Workspace для работы с файлами Диска, письмами и таблицами без кода",
      "Meet Gemini 4 Live Translate — синхронный голосовой перевод встреч на 63 языка",
      "Автоматическая генерация саммари писем, черновиков документов и формул таблиц",
      "Создание кратких AI-видеоитогов встреч совместно с Google Vids"
    ],
    bestFor: [
      "Команд, уже работающих в корпоративном Google Workspace, которым нужен AI без программирования",
      "Международных созвонов в Google Meet с разными языками участников"
    ],
    useCases: [
      "Созвон с зарубежным заказчиком в Meet с переводом речи в реальном времени",
      "Быстрая подготовка коммерческого предложения в Docs на базе переписки из Gmail"
    ],
    pros: [
      "Не нужно ничего настраивать — кнопки встроены в привычные сервисы",
      "Корпоративная защита данных Workspace (данные не идут на обучение публичных моделей)",
      "Уникальный перевод речи в Meet на 63 языка на базе Gemini 4"
    ],
    cons: [
      "Платная корпоративная модель (оплата за каждого пользователя в домене быстро увеличивает бюджет)",
      "Меньше гибкости для нестандартных сценариев, чем у Apps Script или Gemini API"
    ],
    pricingAndFreeLimits: "Не входит в бесплатный @gmail.com в полном объёме; предоставляется через платные бизнес-тарифы Google Workspace (со встроенным Gemini) или пользовательские планы Google AI Pro/Ultra для личных аккаунтов. Точную цену за место проверяйте в прайсинге Workspace [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Для корпоративного режима требуется платный домен Google Workspace"
    ],
    analogues: {
      google: ["apps-script", "gemini-app", "notebooklm"],
      competitors: ["Microsoft 365 Copilot", "Notion AI"]
    },
    integrations: ["gemini-4", "google-vids", "apps-script", "notebooklm", "google-ai-plans"],
    projectExamples: [
      "Повышение скорости работы отдела продаж и поддержки в Workspace",
      "Международные переговоры и автоматические протоколы встреч"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Отлично для команд уже на платном Workspace, но для экономии бюджета малого проекта проще использовать Apps Script + Gemini API или обычный Gemini App.",
    costTier: 2,
    scores: {
      practicality: 8,
      simplicity: 10,
      costValue: 6,
      timeSaving: 8,
      integration: 9,
      commercialPotential: 7,
      uniqueness: 7
    },
    overlaps: ["apps-script", "gemini-app"]
  },

  // ======================== 3. Разработка приложений ========================
  {
    id: "google-ai-studio",
    name: "Google AI Studio",
    officialUrl: "https://aistudio.google.com/",
    categoryId: "app-dev",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-005", "SRC-006"],
    simpleExplanation: "Официальная веб-мастерская разработчика от Google: здесь тестируют промпты для Gemini 4, проверяют ответы на файлах и видео, выпускают API-ключи и отслеживают квоты/тиры биллинга.",
    capabilities: [
      "Интерактивная песочница для всех актуальных моделей Gemini 4, 3.x, Gemma, Veo/Imagen/Lyria",
      "Тонкая настройка ThinkingConfig, Structured Outputs (JSON), Function Calling и Grounding",
      "Генерация готового кода интеграции на Python (google-genai), JS/TS (@google/genai) и cURL в один клик",
      "Управление API-ключами и просмотр биллинговых тиров (Free Tier vs Tier 1–3)"
    ],
    bestFor: [
      "Быстрого прототипирования промптов и проверки гипотез до написания кода",
      "Выпуска и контроля GEMINI_API_KEY для сайтов, ботов и автоматизаций",
      "Оценки расхода токенов на реальных PDF, скриншотах и видео"
    ],
    useCases: [
      "Отладить строгую JSON-схему извлечения полей из накладных и скопировать готовый Python-код",
      "Получить бесплатный API-ключ для старта проекта в Antigravity или n8n",
      "Сравнить скорость и качество Gemini 4 Hydrogen и Neon на одном промпте"
    ],
    pros: [
      "Бесплатный интерфейс без необходимости настраивать Google Cloud и IAM",
      "Мгновенный экспорт рабочего кода под актуальный SDK google-genai",
      "Виден точный счётчик входных, выходных и thinking-токенов"
    ],
    cons: [
      "В Free Tier данные запросов могут использоваться Google для улучшения моделей",
      "Не является полноценной IDE для многофайловых проектов (для этого нужен Antigravity)",
      "Для высокой нагрузки (Tier 1 $250/мес, Tier 2 $2,000/мес) нужна привязка биллинга GCP"
    ],
    pricingAndFreeLimits: "Сам веб-инструмент бесплатен ($0). Предоставляет Free Tier API (~10–15 RPM, до 1,500 RPD на лёгких моделях без карты) и платный Pay-as-you-go биллинг через привязанный Cloud Billing [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "В Free Tier запрещено отправлять секреты, ПДн и данные под NDA",
      "Модель gemini-4-argon удаляется из AI Studio 2026-12-15"
    ],
    analogues: {
      google: ["google-antigravity", "vertex-ai", "gemini-app"],
      competitors: ["OpenAI Playground", "Anthropic Console / Workbench", "Groq Console"]
    },
    integrations: ["gemini-api", "gemini-4", "google-colab", "vertex-ai"],
    projectExamples: [
      "Первый шаг при добавлении AI-функций в любой веб-сайт или Telegram-бот",
      "Отладка парсеров документов, чеков и изображений"
    ],
    verdict: "Рекомендую изучить",
    verdictReason: "Обязательный базовый инструмент: здесь рождаются API-ключи, тестируются промпты и проверяется реальная цена токенов до запуска продакшена.",
    costTier: 1,
    scores: {
      practicality: 10,
      simplicity: 9,
      costValue: 10,
      timeSaving: 9,
      integration: 9,
      commercialPotential: 9,
      uniqueness: 8
    },
    overlaps: ["google-antigravity", "vertex-ai", "gemini-app"]
  },
  {
    id: "firebase",
    name: "Firebase (Auth, Hosting, Functions & Firebase AI Logic)",
    officialUrl: "https://firebase.google.com/",
    categoryId: "app-dev",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-009", "SRC-028"],
    simpleExplanation: "Готовый конструктор бэкенда от Google для мобильных и веб-приложений: авторизация пользователей, хостинг, push-уведомления и безопасный вызов Gemini прямо с клиента через Firebase AI Logic.",
    capabilities: [
      "Firebase Auth — готовый вход через Google, Email, телефон и соцсети",
      "Firebase AI Logic — безопасный вызов моделей Gemini из мобильных/веб-приложений с App Check",
      "Firebase Hosting, Push-уведомления (FCM), Crashlytics и Remote Config",
      "Поддержка MCP для Crashlytics и Firestore"
    ],
    bestFor: [
      "Мобильных приложений на Flutter / iOS / Android и realtime-веба",
      "Быстрого запуска авторизации и push-уведомлений без написания своего Auth-сервера"
    ],
    useCases: [
      "Авторизация + хранение профиля (Firestore) + push-уведомления для приложения на Flutter",
      "Защита вызовов Gemini API из мобильного приложения с помощью Firebase App Check"
    ],
    pros: [
      "Молниеносная интеграция с Flutter и Android/iOS",
      "Щедрый бесплатный тариф Spark для авторизации и базовых сервисов",
      "Встроенный Firebase AI Logic решает проблему утечки API-ключа в клиентском коде"
    ],
    cons: [
      "Сильная привязка к экосистеме Google (Vendor Lock-in)",
      "Для использования Cloud Functions, Storage по умолчанию и ряда AI-функций нужна привязка карты (план Blaze)",
      "Для сложных SQL-отчётов и табличных связей уступает Supabase / Neon (Postgres)"
    ],
    pricingAndFreeLimits: "План Spark ($0): Auth (щедрые бесплатные лимиты), Hosting (ограниченный трафик/место), Firestore (1 GB, 50k чтений / 20k записей в день), FCM/Crashlytics бесплатно. План Blaze (Pay-as-you-go) обязателен для Cloud Functions и ряда сервисов, но сохраняет бесплатные квоты [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Обязательно настраивайте Firebase Security Rules и App Check до релиза",
      "Не путать платформу Firebase с закрывающимся IDE Firebase Studio"
    ],
    analogues: {
      google: ["cloud-run", "cloud-firestore"],
      competitors: ["Supabase", "Appwrite", "AWS Amplify", "Clerk + Neon"]
    },
    integrations: ["flutter", "cloud-firestore", "gemini-api", "cloud-run", "ga4"],
    projectExamples: [
      "Мобильный трекер привычек или AI-помощник на Flutter",
      "Веб-чат реального времени с входом через Google"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Стандарт де-факто для мобильных приложений (особенно в связке с Flutter); для чистого SQL-веба рассмотрите Supabase или Neon + Cloud Run.",
    costTier: 1,
    scores: {
      practicality: 9,
      simplicity: 8,
      costValue: 8,
      timeSaving: 9,
      integration: 9,
      commercialPotential: 9,
      uniqueness: 8
    },
    overlaps: ["cloud-run", "cloud-firestore"]
  },
  {
    id: "firebase-studio",
    name: "Firebase Studio",
    officialUrl: "https://firebase.google.com/",
    categoryId: "app-dev",
    status: "DEPRECATED",
    lastChecked: "2026-12-04",
    sources: ["SRC-009"],
    simpleExplanation: "Бывшая облачная браузерная среда разработки от Google (ранее Project IDX), которую Google официально выводит из эксплуатации.",
    capabilities: [
      "Браузерные рабочие пространства для прототипирования веб- и Firebase-приложений",
      "Встроенные AI-подсказки и предпросмотр (функциональность переносится в AI Studio и Antigravity)"
    ],
    bestFor: [
      "Только для завершения/миграции ранее созданных проектов"
    ],
    useCases: [
      "Экспорт старого проекта из Firebase Studio и перенос в Google Antigravity"
    ],
    pros: [
      "Ранее позволяла открывать проект в браузере без локальной настройки"
    ],
    cons: [
      "Регистрация новых workspace уже отключена",
      "Полное закрытие (sunset) назначено на 2027-03-22"
    ],
    pricingAndFreeLimits: "Недоступно для новых проектов — создание новых рабочих пространств отключено [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Официально рекомендуется миграция в Google AI Studio или Google Antigravity до 2027-03-22"
    ],
    analogues: {
      google: ["google-antigravity", "google-ai-studio"],
      competitors: ["GitHub Codespaces", "StackBlitz / Bolt", "Replit"]
    },
    integrations: ["firebase", "google-antigravity", "google-ai-studio"],
    projectExamples: [
      "Не использовать для новых проектов"
    ],
    verdict: "Пока не стоит тратить время",
    verdictReason: "Продукт имеет статус DEPRECATED, закрыт для новых проектов и полностью прекращает работу 2027-03-22. Используйте Google Antigravity или AI Studio.",
    costTier: 0,
    scores: {
      practicality: 1,
      simplicity: 3,
      costValue: 2,
      timeSaving: 1,
      integration: 3,
      commercialPotential: 1,
      uniqueness: 1
    },
    overlaps: ["google-antigravity", "google-ai-studio"]
  },
  {
    id: "flutter",
    name: "Flutter",
    officialUrl: "https://flutter.dev/",
    categoryId: "app-dev",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-031"],
    simpleExplanation: "Бесплатный фреймворк с открытым исходным кодом от Google, позволяющий из одной кодовой базы собрать красивые приложения для iOS, Android, Web, Windows и macOS.",
    capabilities: [
      "Единый код на языке Dart для мобильных, десктопных и веб-приложений с 60/120 fps UI",
      "Hot Reload — мгновенный просмотр правок интерфейса без перезапуска приложения",
      "Огромная библиотека виджетов Material / Cupertino и нативных плагинов",
      "Прямая интеграция с Firebase, Firebase AI Logic и Google Ads"
    ],
    bestFor: [
      "Стартапов, которым нужно одновременно выйти на iOS и Android без найма двух отдельных команд",
      "Кроссплатформенных клиентских приложений для сервисов и MVP"
    ],
    useCases: [
      "Мобильный AI-ассистент под iOS и Android с единым бэкендом на Firebase/Cloud Run",
      "Клиентское приложение для сервиса доставки, фитнеса или обучения"
    ],
    pros: [
      "100% бесплатно и Open Source (нет роялти или лимитов)",
      "Высокая экономия времени и бюджета при разработке сразу под две мобильные ОС",
      "Отличная поддержка со стороны AI-агентов (Antigravity уверенно пишет и тестирует Dart/Flutter)"
    ],
    cons: [
      "Требует изучения языка Dart (если команда знает только JS/React, React Native может быть привычнее)",
      "Для SEO-ориентированных лендингов и контентных сайтов лучше обычный HTML/Next.js/Astro, а не Flutter Web"
    ],
    pricingAndFreeLimits: "100% Free и Open Source (BSD-лицензия). Никаких ограничений на коммерческие проекты нет; платите только за аккаунты публикации Apple App Store ($99/год) и Google Play ($25 разово) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Для сборки под iOS по-прежнему нужен macOS или облачный CI (Codemagic / GitHub Actions macOS)"
    ],
    analogues: {
      google: [],
      competitors: ["React Native / Expo", "Kotlin Multiplatform", "Capacitor / Ionic"]
    },
    integrations: ["firebase", "google-antigravity", "gemini-api", "ga4", "google-ads"],
    projectExamples: [
      "Кроссплатформенное мобильное приложение MVP за 2–4 недели",
      "Корпоративный мобильный клиент для сотрудников"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Лучший способ сэкономить 40–50% бюджета, если вашему проекту действительно нужны нативные приложения для iOS и Android одновременно.",
    costTier: 0,
    scores: {
      practicality: 9,
      simplicity: 7,
      costValue: 10,
      timeSaving: 9,
      integration: 9,
      commercialPotential: 10,
      uniqueness: 8
    },
    overlaps: []
  },
  {
    id: "google-colab",
    name: "Google Colab",
    officialUrl: "https://colab.research.google.com/",
    categoryId: "app-dev",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-010"],
    simpleExplanation: "Облачные интерактивные Python-блокноты (Jupyter) в браузере, где можно бесплатно запускать скрипты, анализировать данные и использовать облачные GPU/TPU без настройки локального ПК.",
    capabilities: [
      "Готовая среда (обновлена до Python 3.13 / Ubuntu 24.04) с предустановленным Antigravity CLI (agy)",
      "Прямое чтение и сохранение файлов/датасетов на ваш Google Диск",
      "Бесплатный доступ к стандартным GPU (обычно T4) при наличии свободных мощностей",
      "Доступ к мощным L4 / A100 / H100 и фоновому выполнению (до 24 ч в Pro+) за Compute Units"
    ],
    bestFor: [
      "Быстрых прототипов на Python, анализа CSV/данных и тестирования моделей",
      "Эпизодических тяжёлых запусков на A100/H100 без покупки или аренды постоянного GPU-сервера",
      "Учебных экспериментов с Gemini API и библиотеками ML"
    ],
    useCases: [
      "Прогнать пакетную обработку данных через google-genai на 1,000 строк из Google Drive",
      "Дообучить небольшую модель LoRA на арендованном на пару часов A100 через Pay-As-You-Go"
    ],
    pros: [
      "Запуск за 10 секунд в браузере, ноль локальной настройки CUDA/драйверов",
      "Тесная связка с Google Drive, BigQuery и предустановленным agy CLI",
      "Гибкий Pay-As-You-Go ($9.99 за 100 CU) без обязательной ежемесячной подписки"
    ],
    cons: [
      "На бесплатном тарифе выделение GPU не гарантировано, квоты динамические, idle-таймаут ~90 минут",
      "Купленные Compute Units сгорают через 90 дней",
      "A100/H100 сжигают 100 CU очень быстро (примерно за 5–19 часов)"
    ],
    pricingAndFreeLimits: "Free ($0, T4 при наличии, до 12 ч, таймаут ~90 мин); Pay-As-You-Go ($9.99 за 100 CU / $49.99 за 500 CU, срок 90 дней); Colab Pro ($9.99/мес, 100 CU); Colab Pro+ ($49.99/мес, 600 CU, фоновая работа до 24 ч) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Не заменяет постоянный продакшен-сервер (данные локального диска VM удаляются после остановки сессии)"
    ],
    analogues: {
      google: ["kaggle", "vertex-ai"],
      competitors: ["Lightning AI", "RunPod", "Hugging Face Spaces", "Локальный Jupyter"]
    },
    integrations: ["google-drive", "google-antigravity", "gemini-api", "bigquery", "kaggle", "gemma-4"].filter(x => x !== "google-drive"),
    projectExamples: [
      "Прототипирование ML/AI-скриптов и парсинга данных",
      "Кратковременный fine-tuning открытых моделей на A100"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Незаменимая песочница для Python и ML в связке с Google Drive; но для бесплатных GPU-задач дольше нескольких часов в неделю стабильнее Kaggle.",
    costTier: 1,
    scores: {
      practicality: 9,
      simplicity: 9,
      costValue: 8,
      timeSaving: 9,
      integration: 8,
      commercialPotential: 7,
      uniqueness: 8
    },
    overlaps: ["kaggle"]
  },

  // ======================== 4. API и интеграции ========================
  {
    id: "gemini-api",
    name: "Gemini API (google-genai / @google/genai)",
    officialUrl: "https://ai.google.dev/gemini-api/docs",
    categoryId: "api-integrations",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-003", "SRC-004", "SRC-005"],
    simpleExplanation: "Главный программный интерфейс (REST и SDK), через который ваши сайты, боты и скрипты обращаются к моделям Gemini 4, Genie 4, Embeddings и кэшированию.",
    capabilities: [
      "Актуальные унифицированные SDK: google-genai (Python) и @google/genai (Node.js/TS)",
      "Interactions API и стриминг реального времени (Live / WebSockets / Genie 4)",
      "Batch API со скидкой 50% для асинхронных массовых задач и бесплатный SSD-кэш для Gemini 4",
      "Вызов функций (Tools), поиск Google Grounding и строгий JSON-вывод"
    ],
    bestFor: [
      "Подключения AI-интеллекта в веб-приложения, Telegram/Discord-боты, n8n и Apps Script",
      "Стартапов и MVP благодаря простому старту по API-ключу и бесплатному тиру"
    ],
    useCases: [
      "Чат-бот поддержки на сайте с базой знаний и строгим JSON-ответом",
      "Ночная пакетная классификация 50,000 карточек товаров через Batch API (-50%)",
      "Генерация описаний товаров по загруженным фотографиям"
    ],
    pros: [
      "Самый быстрый старт: от выпуска ключа в AI Studio до первого ответа в коде — 2 минуты",
      "Реальный бесплатный уровень без привязки карты для прототипов",
      "Экономия за счёт Batch API (-50%) и бесплатного Durable Implicit Caching на Gemini 4"
    ],
    cons: [
      "В Free Tier Google может использовать ваши запросы и ответы для обучения моделей",
      "Устаревшие модели отключаются по жёсткому графику (Gemini 2.5 авто-роутинг, gemini-4-argon отключение 2026-12-15)",
      "Старые Gemini 3.8/3.6 Flash подорожают в 2 раза с 2027-01-01"
    ],
    pricingAndFreeLimits: "Free Tier: ~10–15 RPM и до ~1,500 RPD на лёгких моделях (Flash / Flash-Lite / Gemma) без карты. Paid Tier (через Cloud Billing): оплата за 1M входных/выходных токенов, Batch API даёт скидку 50%, обучение на данных клиента в Paid Tier отключено [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Соблюдайте политику безопасности: не используйте Free Tier для ПДн и NDA",
      "Для корпоративного периметра (VPC/KMS/HIPAA) используйте Vertex AI"
    ],
    analogues: {
      google: ["vertex-ai", "gemini-app"],
      competitors: ["OpenAI API", "Anthropic Claude API", "Groq API", "OpenRouter"]
    },
    integrations: ["google-ai-studio", "gemini-4", "cloud-run", "apps-script", "firebase", "adk"],
    projectExamples: [
      "AI SaaS-сервис обработки резюме, договоров или счетов",
      "Автоматизация контент-пайплайнов и ботов поддержки"
    ],
    verdict: "Рекомендую изучить",
    verdictReason: "Базовый программный кирпичик почти любого AI-продукта на стеке Google — проще и дешевле Vertex AI на этапе запуска.",
    costTier: 1,
    scores: {
      practicality: 10,
      simplicity: 9,
      costValue: 9,
      timeSaving: 10,
      integration: 10,
      commercialPotential: 10,
      uniqueness: 9
    },
    overlaps: ["vertex-ai", "gemini-app"]
  },
  {
    id: "vertex-ai",
    name: "Vertex AI (Google Cloud)",
    officialUrl: "https://cloud.google.com/vertex-ai",
    categoryId: "api-integrations",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-008"],
    simpleExplanation: "Корпоративная AI-платформа внутри Google Cloud: даёт те же модели Gemini и партнёров (Claude, Llama), но с жёсткой безопасностью, SLA, приватными сетями VPC, поиском и обучением своих моделей.",
    capabilities: [
      "Model Garden — единая точка доступа к Gemini 4, Claude (на GCP) и open-weight моделям",
      "Корпоративные гарантии приватности, шифрование собственными ключами (CMEK), выбор региона данных и VPC",
      "Инструменты векторного поиска (Vector Search), оценки моделей, пайплайнов (Vertex Pipelines) и Agent Engine",
      "Возможность использовать единый SDK google-genai с переключением флага vertexai=True"
    ],
    bestFor: [
      "Крупных и регулируемых коммерческих проектов (финтех, медицина, enterprise NDA)",
      "Компаний, уже работающих в Google Cloud с корпоративным биллингом и $300/облачными грантами"
    ],
    useCases: [
      "Развёртывание AI-ассистента банка в закрытом VPC-контуре с хранением данных строго в регионе ЕС",
      "Построение корпоративного RAG-поиска по миллионам документов через Vertex AI Search"
    ],
    pros: [
      "Максимальный уровень безопасности, соответствия стандартам (SOC2/ISO/HIPAA) и IAM-контроля",
      "Доступ не только к Gemini, но и к Claude и открытым моделям в одном биллинге GCP",
      "Бесшовная миграция кода с Gemini API (google-genai поддерживает оба режима)"
    ],
    cons: [
      "Сложная настройка GCP-проектов, IAM-ролей, квот регионов и сервисных аккаунтов",
      "Отсутствует простой вечный Free Tier (работает только через биллинг GCP / триал $300)",
      "Семейство Gemini 2.5 уже выведено на Vertex AI (2026-10-20), а Claude 3 Haiku / Opus 4.5 в статусе вывода"
    ],
    pricingAndFreeLimits: "Бесплатного постоянного тарифа нет. Оплата по токенам и ресурсам GCP (можно использовать приветственный триал $300 в течение 90 дней для новых аккаунтов Google Cloud, если условия применимы) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требуется активный Google Cloud Billing и знание базового IAM"
    ],
    analogues: {
      google: ["gemini-api", "google-ai-studio"],
      competitors: ["AWS Bedrock", "Azure AI Foundry"]
    },
    integrations: ["gcp-core", "gemini-4", "gemini-api", "bigquery", "cloud-run", "adk"],
    projectExamples: [
      "Enterprise SaaS с требованиями к региону данных и аудиту доступа",
      "Мультимодельный роутер Gemini + Claude внутри единой инфраструктуры GCP"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Не тратьте время на Vertex AI на этапе MVP — начинайте с Gemini API, а переходите на Vertex AI, когда появятся корпоративные требования к безопасности, VPC или контракту GCP.",
    costTier: 3,
    scores: {
      practicality: 8,
      simplicity: 4,
      costValue: 6,
      timeSaving: 6,
      integration: 10,
      commercialPotential: 10,
      uniqueness: 7
    },
    overlaps: ["gemini-api", "google-ai-studio"]
  },
  {
    id: "cloud-pubsub",
    name: "Google Cloud Pub/Sub",
    officialUrl: "https://cloud.google.com/pubsub",
    categoryId: "api-integrations",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-028"],
    simpleExplanation: "Надёжная облачная «почтовая очередь» сообщений: позволяет разным частям вашего сервиса общаться асинхронно, чтобы тяжёлые задачи (например, генерация AI-отчётов) не тормозили сайт.",
    capabilities: [
      "Асинхронная доставка событий (publish/subscribe) с гарантированной доставкой",
      "Прямая интеграция с Cloud Run, Cloud Storage, BigQuery и Gmail Watch API",
      "Сглаживание пиковых нагрузок и повторная отправка при временном сбое обработчика"
    ],
    bestFor: [
      "Фоновой обработки вебхуков, очередей писем и длительных AI-запросов",
      "Триггеров от изменений файлов в Cloud Storage или писем в Gmail",
      "Событийной архитектуры микросервисов в Cloud Run"
    ],
    useCases: [
      "Пользователь загрузил видео → событие в Pub/Sub → воркер Cloud Run запускает анализ через Gemini 4",
      "Сбор потоковых событий в BigQuery без написания промежуточного сервера"
    ],
    pros: [
      "10 GB сообщений в месяц входят в Always Free уровень",
      "Нулевое администрирование серверов очередей (в отличие от собственного RabbitMQ/Kafka)",
      "Отличная связка с Cloud Run по push-подписке"
    ],
    cons: [
      "Для малых проектов с парой фоновых задач часто проще cron или встроенные очереди БД",
      "Требует настроенного биллинга GCP (Blaze)"
    ],
    pricingAndFreeLimits: "Always Free: 10 GB объёма сообщений в месяц бесплатно (при наличии активного Cloud Billing аккаунта); сверх лимита — оплата по гигабайтам трафика [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Необходим проект Google Cloud с привязанным биллингом"
    ],
    analogues: {
      google: ["apps-script"],
      competitors: ["Cloudflare Queues", "AWS SQS/SNS", "Upstash QStash", "Redis / BullMQ"]
    },
    integrations: ["cloud-run", "cloud-storage", "bigquery", "gcp-core"],
    projectExamples: [
      "Асинхронный пайплайн обработки документов и медиафайлов",
      "Система надёжной доставки вебхуков в микросервисном бэкенде"
    ],
    verdict: "Полезно для отдельных задач",
    verdictReason: "Отличная бесплатная очередь (10 GB/мес), когда вашему Cloud Run проекту реально нужна асинхронность; в простых MVP можно обойтись без неё.",
    costTier: 1,
    scores: {
      practicality: 8,
      simplicity: 6,
      costValue: 9,
      timeSaving: 7,
      integration: 9,
      commercialPotential: 9,
      uniqueness: 6
    },
    overlaps: []
  },
  {
    id: "apigee",
    name: "Apigee API Management",
    officialUrl: "https://cloud.google.com/apigee",
    categoryId: "api-integrations",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-033"],
    simpleExplanation: "Тяжёлый корпоративный API-шлюз и портал для разработчиков: управляет тысячами внешних API, монетизацией трафика, лимитами партнёров и безопасностью в крупных компаниях.",
    capabilities: [
      "Единый шлюз (API Gateway), трансформации протоколов, OAuth/JWT политики и rate limiting",
      "Готовый портал документации разработчика и инструменты монетизации API",
      "Глубокая корпоративная аналитика API-трафика и защита от атак"
    ],
    bestFor: [
      "Крупного бизнеса, банков и телекомов с десятками публичных/партнёрских API",
      "Enterprise-команд, которым нужен портал разработчиков и сложный комплаенс"
    ],
    useCases: [
      "Банковский open-banking шлюз для сотен финтех-партнёров"
    ],
    pros: [
      "Промышленный стандарт enterprise-управления API"
    ],
    cons: [
      "НЕТ постоянного бесплатного тарифа для продакшена",
      "Очень высокая стоимость и сложность внедрения для соло-разработчика или стартапа"
    ],
    pricingAndFreeLimits: "Постоянного бесплатного тарифа для продакшена нет; доступна только временная оценка через пробные песочницы или стартовые кредиты GCP ($300) [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Требует выделенной инфраструктуры и экспертизы DevOps/API-архитектора"
    ],
    analogues: {
      google: ["cloud-run"],
      competitors: ["Cloudflare API Gateway", "Kong (Open Source)", "AWS API Gateway", "Tyke"]
    },
    integrations: ["gcp-core", "cloud-run", "vertex-ai"],
    projectExamples: [
      "Крупный корпоративный API-портал с монетизацией подписок"
    ],
    verdict: "Пока не стоит тратить время",
    verdictReason: "Для малых и средних проектов, стартапов и MVP это избыточный и дорогой инструмент. Используйте напрямую Cloud Run, Cloudflare Workers или Kong.",
    costTier: 3,
    scores: {
      practicality: 4,
      simplicity: 2,
      costValue: 1,
      timeSaving: 3,
      integration: 8,
      commercialPotential: 7,
      uniqueness: 5
    },
    overlaps: []
  },
  {
    id: "pagespeed-insights",
    name: "PageSpeed Insights & Lighthouse API",
    officialUrl: "https://developers.google.com/speed/docs/insights/v5/get-started",
    categoryId: "api-integrations",
    status: "VERIFIED",
    lastChecked: "2026-12-04",
    sources: ["SRC-036"],
    simpleExplanation: "Бесплатный сервис и API от Google, который проверяет скорость загрузки сайта, показатели Core Web Vitals, SEO и доступность на мобильных и десктопах.",
    capabilities: [
      "Замер Core Web Vitals (LCP, INP, CLS) на основе реальных данных пользователей Chrome (CrUX) и синтетики Lighthouse",
      "Автоматический аудит SEO, Accessibility и Best Practices по URL через REST API",
      "Готовые рекомендации, что замедляет загрузку страницы (скрипты, картинки, рендеринг)"
    ],
    bestFor: [
      "Проверки качества сайтов и лендингов перед запуском и после релизов",
      "Автоматического мониторинга скорости клиентских сайтов в SEO-агентствах"
    ],
    useCases: [
      "Скрипт в Apps Script или Antigravity, который раз в неделю проверяет Core Web Vitals 50 страниц и пишет отчёт в таблицу",
      "Аудит лендинга перед запуском рекламы Google Ads"
    ],
    pros: [
      "Полностью бесплатно, высокий лимит (24,000 запросов в день)",
      "Отражает те же метрики скорости, которые учитывает поиск Google"
    ],
    cons: [
      "Для массового сканирования тысяч страниц локальный запуск Unlighthouse/Lighthouse CLI быстрее",
      "Реальные данные CrUX доступны только для сайтов с достаточным трафиком"
    ],
    pricingAndFreeLimits: "Бесплатно ($0) как через веб-интерфейс, так и через публичный API: лимит 24,000 запросов в день на проект (и порядка 400 запросов за 100 секунд) при использовании API-ключа Google Cloud [Проверено 2026-12-04].",
    limitationsAndReqs: [
      "Для регулярных вызовов API рекомендуется бесплатный API-ключ GCP (без ключа жёсткие лимиты по IP)"
    ],
    analogues: {
      google: ["google-search-console"],
      competitors: ["WebPageTest", "GTmetrix", "Unlighthouse (CLI, бесплатно)"]
    },
    integrations: ["google-search-console", "apps-script", "looker-studio"],
    projectExamples: [
      "Автоматический QA-чек скорости сайта в CI/CD",
      "SEO-аудит и отчёты клиентам"
    ],
    verdict: "Рекомендую использовать",
    verdictReason: "Быстрый, бесплатный и авторитетный способ проверить скорость и техническое здоровье сайта глазами Google.",
    costTier: 0,
    scores: {
      practicality: 9,
      simplicity: 10,
      costValue: 10,
      timeSaving: 9,
      integration: 8,
      commercialPotential: 8,
      uniqueness: 8
    },
    overlaps: []
  },
  {
    id: "google-stitch",
    name: "Google Stitch (AI UI/UX & Vibe Design)",
    categoryId: "app-dev",
    status: "BETA",
    officialUrl: "https://stitch.withgoogle.com/",
    lastChecked: "2026-12-05",
    sources: ["SRC-049"],
    simpleExplanation: "Бесплатный инструмент Google Labs для «вайб-дизайна»: создаёт многоэкранные макеты сайтов и приложений по тексту, голосу или скриншоту и сразу экспортирует код (React + Tailwind, HTML/CSS, Flutter) и макеты для Figma.",
    capabilities: [
      "Бесконечный AI-холст (Infinite Canvas): текст, референс-скриншоты, компоненты и код в одном пространстве",
      "Генерация сразу нескольких связанных экранов (пользовательские сценарии, дашборды, мобильные флоу) по тексту или голосу",
      "Встроенный Design Agent: помнит контекст и структуру всего приложения при правках",
      "Извлечение дизайн-системы, отступов и структуры из загруженных скриншотов-референсов",
      "Экспорт в чистый код (React + Tailwind, HTML/CSS, Flutter) и структурированные макеты для доработки в Figma"
    ],
    bestFor: [
      "Быстрого создания первых 80% дизайна и UI-прототипов для клиентов за 10–15 минут",
      "Вайбкодеров, которым нужен аккуратный современный интерфейс без найма дизайнера на этапе MVP",
      "Подготовки визуального демо перед продажей заказа клиенту"
    ],
    useCases: [
      "Собрать в Stitch 4–5 экранов CRM или лендинга, согласовать с клиентом, экспортировать React + Tailwind и подключить логику в Google Antigravity",
      "Загрузить скриншот удачного сайта и адаптировать его структуру под нишу заказчика"
    ],
    pros: [
      "Полностью бесплатно на этапе Google Labs (~550 генераций в месяц, карта не требуется)",
      "Закрывает главную боль вайбкодеров — «шаблонный дизайн как у ИИ»",
      "Умеет отдавать и макет для Figma, и готовый фронтенд-код (React/Tailwind/Flutter)"
    ],
    cons: [
      "Статус эксперимента Google Labs — возможны изменения лимитов и появление платных тарифов позже",
      "Для сложной корпоративной дизайн-системы финальную полировку всё равно удобно доводить в Figma или коде"
    ],
    pricingAndFreeLimits: "Бесплатно ($0) на этапе Google Labs по обычному Google-аккаунту (без карты): ориентировочно ~550 генераций в месяц (~350 в Standard Mode на базе Gemini Flash и ~200 в Pro / Experimental Mode на базе Gemini Pro) [Проверено 2026-12-05].",
    limitationsAndReqs: [
      "Требуется Google-аккаунт; как и в других бесплатных сервисах Labs, не загружайте туда закрытые NDA-данные клиентов",
      "Экспортированный код нужно проверять на доступность, адаптив и связывать с реальным бэкендом"
    ],
    analogues: {
      google: ["google-ai-studio", "firebase-studio"],
      competitors: ["v0 (Vercel)", "Figma AI", "Lovable", "Bolt.new"]
    },
    integrations: ["google-antigravity", "google-ai-studio", "firebase", "flutter"],
    projectExamples: [
      "Быстрый дизайн-концепт клиентского лендинга или мобильного приложения за 15 минут",
      "Связка: Google Stitch (дизайн + React/Tailwind) → Antigravity (бэкенд и тесты) → Firebase / Cloudflare Pages (деплой)"
    ],
    verdict: "Рекомендую изучить",
    verdictReason: "Незаменимый бесплатный первый шаг для коммерческого вайбкодинга: даёт сильный UI/UX и чистый React/Tailwind до написания бэкенда.",
    costTier: 0,
    scores: {
      practicality: 9,
      simplicity: 10,
      costValue: 10,
      timeSaving: 10,
      integration: 8,
      commercialPotential: 10,
      uniqueness: 9
    },
    overlaps: ["google-ai-studio", "firebase-studio"]
  }
];
