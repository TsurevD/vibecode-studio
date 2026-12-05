// Полный справочник команд Antigravity (чат + терминал agy + флаги сессии)
// Проверено по живому выводу `agy --help`, `agy mcp --help`, `agy plugin --help`, `agy remote-control --help` (2026-12-05)
window.ANTIGRAVITY_COMMANDS = {
  lastUpdated: "2026-12-05",

  groups: [
    { id: "all", label: "Все команды (38)" },
    { id: "slash", label: "Чат: Slash-команды (10)" },
    { id: "cli", label: "Терминал: подкоманды agy (11)" },
    { id: "flags", label: "Флаги запуска сессии (17)" }
  ],

  modelsGuide: [
    {
      name: "Gemini 4 Hydrogen",
      badge: "New · Экономно",
      badgeLevel: "safe",
      role: "Повседневная быстрая модель",
      whenToUse: "Обычные правки, вёрстка, простые скрипты, документация, массовая рутина. Быстрая и бережёт лимиты квоты."
    },
    {
      name: "Gemini 4 Neon",
      badge: "New · 1M контекст",
      badgeLevel: "safe",
      role: "Сильная модель для больших проектов",
      whenToUse: "Многофайловый код, длинные ТЗ/PDF, сложная отладка и архитектура (особенно на уровне High / Extra High)."
    },
    {
      name: "Gemini 4 Carbon",
      badge: "New · Флагман",
      badgeLevel: "paid_only",
      role: "Тяжёлая логика и сложные баги",
      whenToUse: "Когда нужна максимальная глубина рассуждений, сложные алгоритмы или нетривиальная бизнес-логика."
    },
    {
      name: "Orchestrator (Gemini 4 Neon High)",
      badge: "New · Мультиагент",
      badgeLevel: "paid_only",
      role: "Координатор больших задач",
      whenToUse: "Крупные сквозные задачи (исследование → правки → проверка), где важна оркестрация шагов и субагентов."
    },
    {
      name: "Claude Sonnet 5.5",
      badge: "New · Баланс",
      badgeLevel: "safe",
      role: "Быстрый и чистый код",
      whenToUse: "Ежедневный вайбкодинг, аккуратные React/TS компоненты, тесты и естественные тексты без лишней воды."
    },
    {
      name: "Claude Opus 5.5",
      badge: "New · Топ-код",
      badgeLevel: "paid_only",
      role: "Архитектор и строгий ревьюер",
      whenToUse: "Самый сложный рефакторинг, проектирование БД/API и поиск уязвимостей перед сдачей проекта клиенту."
    },
    {
      name: "GPT-OSS 120B",
      badge: "Notice · Open-Weight",
      badgeLevel: "paid_only",
      role: "Второе мнение (линейка OpenAI)",
      whenToUse: "Перекрёстная проверка кода другой семьёй моделей, сравнение ответов и открытые эксперименты."
    },
    {
      name: "Gemini 4 Argon",
      badge: "Leaving Soon",
      badgeLevel: "caution",
      role: "Уходящая модель",
      whenToUse: "Не берите для новых задач — переходите на Gemini 4 Neon или Gemini 4 Carbon."
    },
    {
      name: "Gemini 3.8 Flash",
      badge: "Leaving Soon",
      badgeLevel: "caution",
      role: "Уходящая быстрая модель",
      whenToUse: "Устаревает в меню (`Leaving Soon`) — для быстрых задач переключайтесь на Gemini 4 Hydrogen."
    }
  ],

  quickSituations: [
    {
      situation: "Начинаю новую фичу или проект с нуля",
      commands: "/grill-me → /plan",
      why: "Сначала агент по очереди уточнит требования и скрытые детали, потом составит план шагов без правок кода."
    },
    {
      situation: "Диалог стал длинным и тратит много контекста",
      commands: "/compact",
      why: "Сжимает историю переписки, освобождает память окна и тормозит рост расхода кэша/токенов."
    },
    {
      situation: "Нужно довести задачу до зелёных тестов без пауз",
      commands: "/goal",
      why: "Переводит агента в автономный цикл проверок до полного выполнения цели."
    },
    {
      situation: "Нужно проверить живой сайт или верстку",
      commands: "/browser",
      why: "Открывает встроенного браузер-субагента для кликов, заполнения форм и проверки UI на localhost."
    },
    {
      situation: "Сложный плавающий баг или огромный рефакторинг",
      commands: "/boost, /teamwork или /swarm",
      why: "Подключают глубокий разбор или команду параллельных агентов (учитывайте более высокий расход квоты)."
    },
    {
      situation: "Снизить расход квоты и отключить лишние MCP",
      commands: "agy mcp list · agy mcp disable <name>",
      why: "Отключает неиспользуемые MCP-серверы и напоминает не запускать кастомные --agent (4x расход) без нужды."
    }
  ],

  items: [
    // ---------- 1. ЧАТ: SLASH-КОМАНДЫ (10) ----------
    {
      id: "slash-plan",
      group: "slash",
      command: "/plan",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Включает режим планирования: агент изучает код и пишет пошаговый план БЕЗ изменения файлов.",
      whenToUse: "Перед любой нетривиальной доработкой (3+ файлов), сменой архитектуры или миграцией базы данных — сначала согласуете план, потом запускаете правки.",
      example: "/plan Разбей app.js на модули без поломки маршрутизации"
    },
    {
      id: "slash-grill-me",
      group: "slash",
      command: "/grill-me",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Запускает короткое интервью: агент сам задаёт прицельные вопросы по одному, чтобы вытащить все требования.",
      whenToUse: "Когда идея ещё сырая, заказчик не дал чёткого ТЗ или нужно заранее договориться о стеке, ролях и граничных случаях.",
      example: "/grill-me Хочу сделать CRM для автосервиса"
    },
    {
      id: "slash-goal",
      group: "slash",
      command: "/goal",
      costBadge: "Повышенный расход",
      costLevel: "paid_only",
      what: "Включает автономный цикл достижения цели: агент сам ставит подзадачи, правит код и проверяет результат до полного успеха.",
      whenToUse: "Для чётко проверяемых сквозных задач («почини все падающие тесты и добейся зелёного билда»), которые можно оставить выполняться без ваших подсказок.",
      example: "/goal Почини все ошибки TypeScript и добейся npm run build с кодом 0"
    },
    {
      id: "slash-compact",
      group: "slash",
      command: "/compact",
      costBadge: "Экономит квоту",
      costLevel: "safe",
      what: "Сжимает и суммирует текущую историю диалога, очищая лишний «мусор» из контекстного окна.",
      whenToUse: "Когда сессия затянулась, в истории скопились старые логи команд, ответы стали медленнее или хочется заметно снизить расход токенов.",
      example: "/compact Сохрани только список изменённых файлов и план тестов"
    },
    {
      id: "slash-browser",
      group: "slash",
      command: "/browser",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Подключает встроенный веб-браузер для переходов, кликов, заполнения форм и визуальной проверки интерфейса.",
      whenToUse: "При проверке локального сайта на localhost, диагностике JS-рендеринга, проверке кнопок и адаптива (без костылей через curl).",
      example: "/browser Открой http://127.0.0.1:4173/ и проверь, что все кнопки кликаются"
    },
    {
      id: "slash-schedule",
      group: "slash",
      command: "/schedule",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Создаёт одноразовый таймер или повторяющуюся cron-задачу прямо внутри рабочего процесса.",
      whenToUse: "Когда нужно автоматически проверять статус CI/сборки через N минут или запускать регулярную фоновую проверку по расписанию.",
      example: "/schedule Проверь статус деплоя через 10 минут"
    },
    {
      id: "slash-learn",
      group: "slash",
      command: "/learn",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Сохраняет удачно найденную настройку, исправленную ошибку или правило репозитория для будущих задач.",
      whenToUse: "После того как вы поправили агента или настроили хитрую сборку проекта — чтобы больше не объяснять это с нуля в новом диалоге.",
      example: "/learn Запомни, что в этом проекте тест запускается через vitest run"
    },
    {
      id: "slash-boost",
      group: "slash",
      command: "/boost",
      costBadge: "Повышенный расход",
      costLevel: "paid_only",
      what: "Активирует глубокое многошаговое рассуждение, исследование с разных ракурсов и строгую перекрёстную проверку.",
      whenToUse: "Для самых упрямых проблем: гонки потоков, утечки памяти, сложный рефакторинг или критический аудит безопасности перед сдачей.",
      example: "/boost Найди причину редкой рассинхронизации кэша в auth.ts"
    },
    {
      id: "slash-teamwork",
      group: "slash",
      command: "/teamwork",
      costBadge: "Повышенный расход",
      costLevel: "paid_only",
      what: "Собирает команду специализированных субагентов для параллельной работы над крупной задачей.",
      whenToUse: "Когда в большом проекте нужно одновременно вести фронтенд, бэкенд, миграцию БД и автотесты (обычно доступно на планах AI Pro / Ultra).",
      example: "/teamwork Раздели работу по модулям API, UI и e2e-тестам"
    },
    {
      id: "slash-swarm",
      group: "slash",
      command: "/swarm",
      costBadge: "Высокий расход квоты",
      costLevel: "caution",
      what: "Запускает полномасштабный рой агентов с общей доской координации (Alt+S) и независимым верификатором.",
      whenToUse: "Только для масштабных перестроек целого репозитория, требующих долгой параллельной работы; быстро расходует лимиты подписки.",
      example: "/swarm Переведи все 20 микросервисов на единую схему логирования"
    },

    // ---------- 2. ТЕРМИНАЛ: ПОДКОМАНДЫ AGY (11) ----------
    {
      id: "cli-mcp",
      group: "cli",
      command: "agy mcp",
      subcommands: "list · enable · disable · add · remove",
      costBadge: "Экономит квоту",
      costLevel: "safe",
      what: "Управляет подключёнными MCP-серверами (интеграциями с базами, аналитикой, Figma и т.д.).",
      whenToUse: "Перед работой выключайте ненужные MCP через `disable`, чтобы их схемы не «съедали» контекст на каждом сообщении; включайте через `enable` только под задачу.",
      example: "agy mcp list && agy mcp disable serena"
    },
    {
      id: "cli-plugin",
      group: "cli",
      command: "agy plugin / plugins",
      subcommands: "list · install · uninstall · enable · disable · import · validate · link",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Устанавливает, обновляет, импортирует (из Gemini/Claude) и проверяет плагины и наборы навыков.",
      whenToUse: "Когда нужно добавить готовые скиллы, подключить корпоративный маркетплейс (`link`) или провалидировать свой плагин (`validate --strict`).",
      example: "agy plugin list --json"
    },
    {
      id: "cli-models",
      group: "cli",
      command: "agy models",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Выводит точный список всех моделей, доступных вашему аккаунту прямо сейчас.",
      whenToUse: "Чтобы узнать правильный идентификатор модели перед запуском сессии с флагом `--model`.",
      example: "agy models"
    },
    {
      id: "cli-agent",
      group: "cli",
      command: "agy agent / agents",
      costBadge: "Осторожно: 4x у кастомных",
      costLevel: "caution",
      what: "Показывает список установленных профилей агентов в вашей конфигурации.",
      whenToUse: "Для аудита конфигурации. Помните: запуск кастомных `--agent` в CLI >= 1.5.17 расходует квоту в 4x размере против стандартного агента (1x).",
      example: "agy agent"
    },
    {
      id: "cli-remote-control",
      group: "cli",
      command: "agy remote-control",
      subcommands: "start · status · stop",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Управляет фоновым демоном удалённого доступа к локальной сессии Antigravity CLI.",
      whenToUse: "Когда хотите управлять задачами на рабочем компьютере с другого устройства или проверить, активен ли фоновый сервис.",
      example: "agy remote-control status"
    },
    {
      id: "cli-update",
      group: "cli",
      command: "agy update",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Обновляет саму программу Antigravity CLI до актуального релиза.",
      whenToUse: "При появлении новых моделей, исправлении ошибок терминала или новых флагов запуска.",
      example: "agy update"
    },
    {
      id: "cli-changelog",
      group: "cli",
      command: "agy changelog",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Печатает список недавних изменений и заметки к релизам CLI прямо в терминале.",
      whenToUse: "После `agy update`, чтобы быстро увидеть новые возможности или изменения поведения команд.",
      example: "agy changelog"
    },
    {
      id: "cli-install",
      group: "cli",
      command: "agy install",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Настраивает системный PATH и интеграцию оболочки (PowerShell / Bash / Zsh).",
      whenToUse: "Сразу после первой установки Antigravity на новом ПК или если терминал пишет, что команда `agy` не найдена.",
      example: "agy install"
    },
    {
      id: "cli-acp",
      group: "cli",
      command: "agy acp",
      costBadge: "Для интеграций",
      costLevel: "paid_only",
      what: "Запускает stdio-сервер по протоколу Agent Client Protocol (ACP).",
      whenToUse: "Только если вы подключаете Antigravity как внешний движок внутрь другой совместимой IDE, редактора или собственного инструмента.",
      example: "agy acp"
    },
    {
      id: "cli-mic-serve",
      group: "cli",
      command: "agy mic-serve",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Транслирует микрофон вашего локального ПК в CLI-сессию на другом компьютере.",
      whenToUse: "Когда вы работаете по SSH на удалённом сервере/VM, но хотите диктовать команды голосом с ноутбука.",
      example: "agy mic-serve"
    },
    {
      id: "cli-help",
      group: "cli",
      command: "agy help",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Открывает подробную встроенную справку по CLI или конкретной подкоманде.",
      whenToUse: "В любой непонятной ситуации в терминале, чтобы проверить точные флаги подкоманд без поиска в интернете.",
      example: "agy help mcp"
    },

    // ---------- 3. ФЛАГИ ЗАПУСКА СЕССИИ CLI (17) ----------
    {
      id: "flag-continue",
      group: "flags",
      command: "-c / --continue",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Продолжает самый последний диалог из текущей папки без создания нового чата.",
      whenToUse: "После закрытия терминала или перезагрузки компьютера, чтобы вернуться ровно к текущей задаче с полным контекстом.",
      example: "agy -c"
    },
    {
      id: "flag-conversation",
      group: "flags",
      command: "--conversation <id>",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Восстанавливает конкретный прошлый диалог по его идентификатору.",
      whenToUse: "Когда нужно вернуться к позавчерашней задаче или другому параллельному обсуждению, которое не было последним.",
      example: "agy --conversation <conversation-id>"
    },
    {
      id: "flag-print",
      group: "flags",
      command: "-p / --print (--prompt)",
      costBadge: "Для скриптов / CI",
      costLevel: "safe",
      what: "Выполняет один промпт без интерактивного интерфейса и печатает результат в stdout.",
      whenToUse: "Автоматизация в CI/CD, Git-хуки, генерация описаний к PR или пакетная обработка файлов из скриптов.",
      example: "agy -p \"Проверь package.json на лицензии GPL\""
    },
    {
      id: "flag-prompt-interactive",
      group: "flags",
      command: "-i / --prompt-interactive",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Сразу запускает сессию с переданным первым промптом и оставляет чат открытым для продолжения.",
      whenToUse: "Удобно в ежедневной работе: стартуете задачу одной строкой из терминала и сразу отвечаете агенту дальше.",
      example: "agy -i \"Проверь локальный билд и покажи ошибки\""
    },
    {
      id: "flag-mode",
      group: "flags",
      command: "--mode <plan|accept-edits|auto>",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Задаёт стартовый уровень автономии: только план (`plan`), автопринятие правок (`accept-edits`) или полный автомат (`auto`).",
      whenToUse: "Ставьте `plan` на незнакомых критичных базах, а `accept-edits` — для быстрой рутины в собственном проекте с Git.",
      example: "agy --mode plan"
    },
    {
      id: "flag-effort",
      group: "flags",
      command: "--effort <low|medium|high|xhigh|max>",
      costBadge: "Контроль скорости",
      costLevel: "paid_only",
      what: "Управляет глубиной размышления модели перед ответом (от быстрого `low` до максимального `max`).",
      whenToUse: "`low/medium` — для быстрой косметики и правки текстов; `high/xhigh/max` — для сложной отладки и проектирования архитектуры.",
      example: "agy --effort high -i \"Найди причину утечки памяти\""
    },
    {
      id: "flag-model",
      group: "flags",
      command: "--model <name>",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Принудительно выбирает конкретную модель из списка `agy models` на время текущей сессии.",
      whenToUse: "Когда нужна более лёгкая/быстрая модель для рутины или конкретный флагман для сложного кода.",
      example: "agy --model gemini-3.1-pro-preview"
    },
    {
      id: "flag-sandbox",
      group: "flags",
      command: "--sandbox",
      costBadge: "Безопасность",
      costLevel: "safe",
      what: "Включает терминальную песочницу, ограничивающую доступ команд за пределы безопасного контура.",
      whenToUse: "При разборе чужого неизвестного репозитория или при запуске агента на тестах, где нужно застраховать систему.",
      example: "agy --sandbox -i \"Изучи этот чужой репозиторий\""
    },
    {
      id: "flag-add-dir",
      group: "flags",
      command: "--add-dir <path>",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Подключает дополнительную директорию к текущему рабочему пространству (флаг можно повторять).",
      whenToUse: "Когда фронтенд и бэкенд (или общие схемы типов) лежат в разных соседних папках, и агент должен видеть обе сразу.",
      example: "agy --add-dir ../backend-api --add-dir ../shared-types"
    },
    {
      id: "flag-project",
      group: "flags",
      command: "--project / --new-project",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Привязывает сессию к конкретному проекту по имени/ID или создаёт отдельный новый проект.",
      whenToUse: "Когда параллельно ведёте несколько разных клиентских заказов и хотите аккуратно разделять их контекст.",
      example: "agy --project crm-client-a"
    },
    {
      id: "flag-formats",
      group: "flags",
      command: "--output-format / --input-format",
      costBadge: "Для скриптов",
      costLevel: "safe",
      what: "Переключает ввод/вывод print-режима в `text`, `json` или потоковый `stream-json` (NDJSON).",
      whenToUse: "Когда вызываете `agy -p` из своих Node.js/Python-скриптов и парсите ответы программно.",
      example: "agy -p --output-format json \"Дай список модулей\""
    },
    {
      id: "flag-json-schema",
      group: "flags",
      command: "--json-schema <schema>",
      costBadge: "Для скриптов",
      costLevel: "safe",
      what: "Гарантирует, что финальный ответ CLI строго соответствует заданной JSON-схеме (файл или строка).",
      whenToUse: "Автоматические пайплайны и ревью-боты, где невалидный JSON или лишний текст сломают следующий шаг скрипта.",
      example: "agy -p --output-format json --json-schema ./schema.json \"Оцени PR\""
    },
    {
      id: "flag-print-timeout",
      group: "flags",
      command: "--print-timeout <dur>",
      costBadge: "Для CI/CD",
      costLevel: "safe",
      what: "Ставит жёсткий тайм-аут выполнения в print-режиме (`0s` по умолчанию = ждать до конца).",
      whenToUse: "В GitHub Actions и локальных автоскриптах, чтобы фоновая проверка никогда не зависла дольше отведённых 2–5 минут.",
      example: "agy -p --print-timeout 120s \"Проверь сборку\""
    },
    {
      id: "flag-remote",
      group: "flags",
      command: "--remote-agent / --remote-control",
      costBadge: "Удалённо",
      costLevel: "paid_only",
      what: "Запускает диалог на удалённом агенте (`--remote-agent`) или поднимает удалённое подключение при старте (`--remote-control`).",
      whenToUse: "Когда код и тяжёлая сборка крутятся на удалённой машине или нужно перехватить управление запущенной сессией с другого экрана.",
      example: "agy --remote-control"
    },
    {
      id: "flag-settings",
      group: "flags",
      command: "--settings <json|path>",
      costBadge: "1x стандарт",
      costLevel: "safe",
      what: "Применяет временные настройки `settings.json` только к текущей сессии без сохранения на диск.",
      whenToUse: "Безопасно протестировать новый конфиг или правила на одном запуске, не испортив основные настройки.",
      example: "agy --settings ./test-settings.json"
    },
    {
      id: "flag-misc-script",
      group: "flags",
      command: "--disable-slash-commands / --log-file",
      costBadge: "Для отладки",
      costLevel: "safe",
      what: "Отключает срабатывание slash-команд в print-режиме или перенаправляет лог CLI в свой файл.",
      whenToUse: "Если автоматический скрипт скармливает агенту сырой текст/логи со знаками `/` и нужно гарантировать, что они не сработают как команды.",
      example: "agy -p --disable-slash-commands --log-file ./run.log \"Разбери файл\""
    },
    {
      id: "flag-caution",
      group: "flags",
      command: "--agent / --dangerously-skip-permissions",
      costBadge: "Осторожно: 4x / без защиты",
      costLevel: "caution",
      what: "`--agent` запускает кастомного агента (4x квота в CLI >= 1.5.17); `--dangerously-skip-permissions` отключает все подтверждения действий.",
      whenToUse: "`--agent` используйте только когда реально нужен спец-профиль; `--dangerously-skip-permissions` допустим ТОЛЬКО внутри одноразовой изолированной песочницы/Docker.",
      example: "agy --sandbox"
    }
  ]
};
