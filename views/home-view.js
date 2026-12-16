// Главный экран «1. Старт»: понятный 3-шаговый навигатор без перегруза
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { META, RIVALS, TOOLS, toolById, state, esc, categoryPill, costLabel, toolChip, nextStepBannerHtml } = ctx;

  const QUICK_TASKS = [
    {
      id: "code",
      tag: "Разработка",
      title: "Собрать сайт или приложение",
      sub: "Дизайн экранов, логика, база данных и деплой.",
      tools: ["google-stitch", "google-antigravity", "gemini-api"],
      cost: "Бесплатно ($0): Stitch (~550 экранов/мес) + Antigravity + Gemini Free Tier.",
      firstStep: "Соберите UI-макеты в Google Stitch (экспорт в HTML/React), затем откройте проект в Antigravity.",
      targetView: "vibecoding",
      targetLabel: "Посчитать смету и взять SPEC.md →",
      rivalTip: "Для сложного коммерческого бэкенда сравните Claude Sonnet 5.5, GPT-6 Astra и DeepSeek V4."
    },
    {
      id: "chat",
      tag: "Тексты и идеи",
      title: "Написать текст, промпт или перевод",
      sub: "Быстрые ответы, редактура, брейншторм без настройки.",
      tools: ["gemini-app", "google-ai-studio"],
      cost: "Бесплатно ($0) в Gemini App и Google AI Studio.",
      firstStep: "Для обычного диалога откройте Gemini App; для тонкой настройки системного промпта — AI Studio.",
      targetView: "rivals",
      targetLabel: "Сравнить с Claude и ChatGPT →",
      rivalTip: "Для живой редактуры и копирайтинга также отлично подходят Claude 5.5 и ChatGPT (GPT-6)."
    },
    {
      id: "docs",
      tag: "Документы",
      title: "Разобрать PDF, книги и записи встреч",
      sub: "Ответы строго по вашим файлам с точными цитатами.",
      tools: ["notebooklm", "gemini-4"],
      cost: "Бесплатно ($0) до 50 источников в блокноте NotebookLM.",
      firstStep: "Создайте блокнот в NotebookLM, загрузите PDF или ссылки на YouTube и задайте вопрос.",
      targetView: "catalog",
      targetLabel: "Открыть в каталоге Google →",
      rivalTip: "В работе с пачками документов и аудио-обзорами NotebookLM лидирует на рынке."
    },
    {
      id: "media",
      tag: "Дизайн и видео",
      title: "Сгенерировать иллюстрации и видео",
      sub: "Обложки для сайтов, рекламные креативы, монтаж сцен.",
      tools: ["imagen", "veo", "google-flow"],
      cost: "Есть бесплатные квоты и кредиты в тарифах Google AI Plus / Pro.",
      firstStep: "Для графики откройте Nano Banana 3 (слои, прозрачный фон, SVG), для видеороликов со звуком — Veo и сцену в Google Flow.",
      targetView: "catalog",
      targetLabel: "Смотреть медиа-сервисы →",
      rivalTip: "По физике движения и звуку в видео Google Veo держит топ-уровень среди платформ."
    },
    {
      id: "automate",
      tag: "Автоматизация",
      title: "Автоматизировать Таблицы и Почту",
      sub: "Скрипты в Google Sheets, сводки писем, отчёты по расписанию.",
      tools: ["apps-script", "google-workspace-ai"],
      cost: "Бесплатно ($0) в обычном Google-аккаунте через Apps Script.",
      firstStep: "В Google Таблице нажмите Расширения → Apps Script и добавьте вызов Gemini API по триггеру.",
      targetView: "wizard",
      targetLabel: "Подобрать стек автоматизации →",
      rivalTip: "Для автономного сбора данных по сторонним сайтам сравните с агентом Manus."
    },
    {
      id: "free_gpu",
      tag: "Локально и GPU",
      title: "Запустить ИИ приватно или на бесплатной GPU",
      sub: "100% офлайн под строгий NDA или ноутбуки с бесплатными T4.",
      tools: ["kaggle", "gemma-4"],
      cost: "Бесплатно ($0): 30+ ч/нед GPU T4 на Kaggle или локально через Ollama.",
      firstStep: "Для облачных тестов откройте Kaggle Notebooks; для работы без интернета скачайте Ollama + Gemma 4 / Qwen4-35B-A3B.",
      targetView: "rivals",
      targetLabel: "Смотреть локальные и $0 модели →",
      rivalTip: "Локальные веса (Ollama + Qwen/Gemma) — единственный вариант, где 0 байт уходит в облако."
    }
  ];

  function getQuestProgressLabel() {
    try {
      const raw = JSON.parse(localStorage.getItem("vibecode_quest_progress_v1") || "{}");
      const count = raw.answers ? Object.keys(raw.answers).length : 0;
      if (count > 0) return `Пройдено ${count} из 7 миссий · Продолжить →`;
    } catch {
      // ignore
    }
    return "Начать квест (7 миссий) →";
  }

  function renderMapView() {
    const selectedTask = QUICK_TASKS.find((t) => t.id === state.startTaskId) || QUICK_TASKS[0];

    const taskCardsHtml = QUICK_TASKS.map(
      (t) => `
      <button class="task-pick-card ${t.id === selectedTask.id ? "active" : ""}" type="button" data-start-task="${esc(t.id)}">
        <span class="task-pick-tag">${esc(t.tag)}</span>
        <div class="task-pick-title">${esc(t.title)}</div>
        <div class="task-pick-sub">${esc(t.sub)}</div>
      </button>`
    ).join("");

    const starterIds = [
      { id: "google-stitch", simple: "Генерация чистого UI-дизайна по тексту и экспорт готовой вёрстки в HTML / React (~550 экранов/мес бесплатно)." },
      { id: "google-antigravity", simple: "Агентная IDE и CLI: редактирует код проекта, запускает терминал, проверяет браузер и деплоит." },
      { id: "google-ai-studio", simple: "Самый быстрый способ бесплатно протестировать модели Gemini 4 и за 10 секунд выпустить API-ключ." },
      { id: "notebooklm", simple: "Работа с вашими PDF, ТЗ и YouTube-видео без выдумок — каждый ответ снабжён точной ссылкой на источник." }
    ];

    const starterHtml = starterIds
      .map((item) => {
        const t = toolById[item.id];
        if (!t) return "";
        return `
        <article class="starter-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              ${categoryPill(t.categoryId)}
              <span class="pill" style="background:var(--bg-soft);color:var(--text-soft);">${esc(costLabel(t.costTier))}</span>
            </div>
            <h4>${esc(t.name)}</h4>
            <p>${esc(item.simple)}</p>
          </div>
          <div class="starter-card-foot">
            <span>Проверено: ${esc(t.lastChecked)}</span>
            <button class="btn btn-sm btn-outline" type="button" data-open-tool="${esc(t.id)}">Подробнее →</button>
          </div>
        </article>`;
      })
      .join("");

    const maxCatCount = Math.max(1, ...META.categories.map((c) => TOOLS.filter((t) => t.categoryId === c.id).length));
    const ecoBarsHtml = META.categories
      .map((cat) => {
        const count = TOOLS.filter((t) => t.categoryId === cat.id).length;
        const pct = Math.round((count / maxCatCount) * 100);
        return `
          <button class="eco-bar-row" type="button" data-go-cat="${esc(cat.id)}">
            <span class="eco-bar-label"><span class="dot" style="background:${cat.color}"></span>${esc(cat.shortName || cat.name)}</span>
            <span class="eco-bar-track"><span class="eco-bar-fill" style="width:${pct}%;background:${cat.color};"></span></span>
            <strong class="eco-bar-val">${count}</strong>
          </button>`;
      })
      .join("");

    const liveItems = (window.AI_LIVE_NEWS && window.AI_LIVE_NEWS.items) || [];
    const topGoogleDigest = liveItems
      .slice(0, 3)
      .map(
        (d) => `
      <div class="digest-mini-item">
        <div class="digest-mini-date">${esc(d.date)} · ${esc(d.source)}</div>
        <strong>${esc(d.title)}</strong>
      </div>`
      )
      .join("");

    const tiersHtml = META.priorityLearningPath
      .map(
        (tier) => `
      <div class="tier-box">
        <span class="tier-badge">Приоритет ${tier.tier}</span>
        <h4>${esc(tier.title)}</h4>
        <p>${esc(tier.goal)}</p>
        <div class="chips-wrap">${tier.toolIds.map(toolChip).join("")}</div>
      </div>`
      )
      .join("");

    const overlapsHtml = META.overlapGroups
      .map(
        (g) => `
      <div class="detail-block">
        <h4>${esc(g.title)}</h4>
        <div class="chips-wrap" style="margin-bottom:8px;">${g.toolIds.map(toolChip).join("")}</div>
        <p style="margin:0;font-size:13.5px;color:var(--text-soft);">${esc(g.summary)}</p>
      </div>`
      )
      .join("");

    document.getElementById("view-map").innerHTML = `
      <section class="hero-editorial">
        <div class="hero-main">
          <span class="hero-kicker">Практический навигатор · Декабрь 2026</span>
          <h2>Понятный путь от выбора ИИ-модели до готового проекта</h2>
          <p class="hero-lead">Никакой каши из десятков сервисов: выберите свою задачу ниже — сайт сразу подскажет лучшие бесплатные и платные модели, даст шаблон ТЗ, посчитает честную смету и защитит от ошибок с NDA.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" type="button" data-go-view="vibecoding">Рассчитать стоимость проекта</button>
            <button class="btn btn-outline" type="button" data-go-view="rivals">Рейтинг 10 ИИ-моделей</button>
            <button class="btn btn-outline" type="button" data-go-view="assistants">ChatGPT и Claude: шпаргалка</button>
            <button class="btn btn-outline" type="button" data-go-view="quest">★ Квест по моделям</button>
          </div>
          <div class="hero-mini-kpis" aria-label="Ключевые разделы">
            <div class="hero-mini-kpi"><strong>10</strong><span>ИИ-платформ в сравнении</span></div>
            <div class="hero-mini-kpi"><strong>${TOOLS.length}</strong><span>сервиса Google AI</span></div>
            <div class="hero-mini-kpi"><strong>₪ / $</strong><span>калькулятор заказа</span></div>
            <div class="hero-mini-kpi"><strong>7 миссий</strong><span>интерактивный квест</span></div>
          </div>
        </div>
        <div class="hero-visual-frame">
          <img src="assets/hero-studio.jpg" alt="VibeCode Studio — навигатор по ИИ-моделям и разработке" loading="eager" />
        </div>
      </section>

      <!-- ШАГ 1: Интерактивный выбор задачи -->
      <section class="home-block">
        <div class="block-heading">
          <span class="step-pill">Шаг 1</span>
          <div>
            <h3>Какая у вас сейчас задача?</h3>
            <p>Нажмите на карточку — готовая связка инструментов и первый шаг появятся сразу под ней.</p>
          </div>
        </div>

        <div class="task-picker-grid">${taskCardsHtml}</div>

        <div class="task-answer-box" aria-live="polite">
          <div class="task-answer-top">
            <div>
              <span class="answer-kicker">Рекомендуемое решение</span>
              <h4>${esc(selectedTask.title)}</h4>
            </div>
            <button class="btn btn-primary btn-sm" type="button" data-go-view="${esc(selectedTask.targetView)}">${esc(selectedTask.targetLabel)}</button>
          </div>
          <div class="task-answer-grid task-answer-grid-3">
            <div class="answer-item">
              <div class="answer-label">1. Какие инструменты открыть</div>
              <div class="chips-wrap" style="margin-bottom:6px;">${selectedTask.tools.map(toolChip).join("")}</div>
              <div style="font-size:12.5px;color:var(--text-muted);">${esc(selectedTask.cost)}</div>
            </div>
            <div class="answer-item">
              <div class="answer-label">2. С чего начать прямо сейчас</div>
              <div style="font-size:14px;color:var(--text);">${esc(selectedTask.firstStep)}</div>
            </div>
            <div class="answer-item">
              <div class="answer-label">3. Альтернатива у конкурентов</div>
              <div style="font-size:13.5px;color:var(--text-soft);margin-bottom:8px;">${esc(selectedTask.rivalTip)}</div>
              <button class="btn btn-sm btn-outline" type="button" data-go-view="rivals">Таблица 10 ИИ-моделей →</button>
            </div>
          </div>
        </div>
      </section>

      <!-- ШАГ 2: Логика работы в 4 этапа + Тренажёр-квест -->
      <section class="home-block">
        <div class="block-heading">
          <span class="step-pill">Шаг 2</span>
          <div>
            <h3>Весь процесс работы в 4 понятных разделах</h3>
            <p>Двигайтесь по порядку от выбора модели до деплоя — или проверьте интуицию в интерактивном квесте.</p>
          </div>
        </div>

        <div class="workflow-steps-bar" aria-label="Маршрут по разделам сайта">
          <button class="workflow-step-btn" type="button" data-go-view="rivals">
            <div class="workflow-step-num">Раздел 2 · Модели</div>
            <div class="workflow-step-title">Выбрать ИИ и проверить NDA</div>
            <div class="workflow-step-sub">2D-карта «Код vs Цена», лимиты $0 и калькулятор токенов</div>
          </button>
          <button class="workflow-step-btn" type="button" data-go-view="vibecoding">
            <div class="workflow-step-num">Раздел 3 · Смета и ТЗ</div>
            <div class="workflow-step-title">Оценить заказ в ₪ / $</div>
            <div class="workflow-step-sub">Цены Fiverr/Upwork/Израиль, 4 шаблона SPEC и чеклист сдачи</div>
          </button>
          <button class="workflow-step-btn" type="button" data-go-view="agy-commands">
            <div class="workflow-step-num">Раздел 4 · Antigravity</div>
            <div class="workflow-step-title">Собрать проект без рутины</div>
            <div class="workflow-step-sub">Шпаргалка по 9 моделям и 38 командам чата и терминала</div>
          </button>
          <button class="workflow-step-btn" type="button" data-go-view="catalog">
            <div class="workflow-step-num">Раздел 5 · Экосистема</div>
            <div class="workflow-step-title">Задеплоить и масштабировать</div>
            <div class="workflow-step-sub">${TOOLS.length} сервиса Google, граф связей и свежие обновления</div>
          </button>
        </div>

        <div class="visual-banner-card quest-promo-card" style="margin-top:16px;margin-bottom:0;">
          <div class="visual-banner-media">
            <img src="assets/quiz-archetypes.jpg" alt="Неординарный квиз: Кто ты в мире ИИ?" loading="lazy" />
          </div>
          <div class="visual-banner-copy">
            <span class="hero-kicker">Новинка · Подходит любому человеку, который работает с ИИ</span>
            <h3 style="margin:4px 0 8px;font-size:20px;">Квиз «Кто ты в мире ИИ?» + Боевой квест на 7 миссий</h3>
            <p>18 неординарных жизненных ситуаций без занудного кода: узнайте свой ИИ-архетип (от «Дирижёра Роя» до «Цифрового Бункерщика»), суперсилу, криптонит и персональный стек 2026. А для профи внутри ждёт боевой квест на 7 миссий.</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
              <button class="btn btn-primary" type="button" data-go-view="quest">Узнать свой ИИ-архетип за 4 мин →</button>
            </div>
          </div>
        </div>
      </section>

      <!-- ШАГ 3: 4 базовых сервиса Google и карта экосистемы -->
      <section class="home-block">
        <div class="block-heading">
          <span class="step-pill">Шаг 3</span>
          <div>
            <h3>Базовый минимум Google AI (4 главных сервиса)</h3>
            <p>Не нужно учить все ${TOOLS.length} продукта сразу — эти четыре закрывают 90% повседневных задач.</p>
          </div>
        </div>

        <div class="starter-grid">${starterHtml}</div>

        <div class="home-two-col">
          <div class="panel" style="margin-bottom:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
              <div>
                <h4 style="margin:0;font-size:16px;">Все ${TOOLS.length} сервиса Google по 8 категориям</h4>
                <p style="margin:2px 0 0;font-size:12.5px;color:var(--text-muted);">Нажмите на категорию, чтобы отфильтровать каталог</p>
              </div>
              <button class="btn btn-sm btn-outline" type="button" data-go-view="graph">Граф связей →</button>
            </div>
            <div class="eco-bars-chart">${ecoBarsHtml}</div>
          </div>

          <div class="panel" style="margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;">
                <h4 style="margin:0;font-size:16px;">Свежие новости мира ИИ</h4>
                <button class="btn btn-sm btn-outline" type="button" data-go-view="updates">Все ${liveItems.length} →</button>
              </div>
              <div class="digest-stack">${topGoogleDigest}</div>
            </div>
            <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);font-size:12.5px;color:var(--text-muted);">
              Следим за отключениями старых моделей и новыми бесплатными лимитами.
            </div>
          </div>
        </div>

        <details class="details-box" style="margin-top:18px;">
          <summary>
            <span>Справочник: 3 уровня приоритета изучения и где сервисы Google дублируют друг друга</span>
            <span style="font-size:12.5px;color:var(--accent);font-weight:600;">Развернуть ↓</span>
          </summary>
          <div style="margin-top:18px;">
            <h4 style="margin:0 0 10px;">Маршрут изучения в 3 уровня</h4>
            <div class="tiers-grid">${tiersHtml}</div>
            <h4 style="margin:24px 0 8px;">Где инструменты Google пересекаются по функциям</h4>
            <div class="modal-grid">${overlapsHtml}</div>
          </div>
        </details>
      </section>

      ${nextStepBannerHtml("Следующий раздел · 2 из 5", "Сравните 10 ИИ-моделей на визуальной карте «Код против Цены»", "Посмотрите честный расклад по Claude, ChatGPT, Google, DeepSeek, Qwen и локальному Ollama.", "rivals", "Перейти к «Модели и цены» →")}
    `;

    document.querySelectorAll("[data-start-task]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.startTaskId = btn.dataset.startTask;
        renderMapView();
      });
    });

    document.querySelectorAll("[data-go-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.goCat;
        if (typeof ctx.switchView === "function") ctx.switchView("catalog");
      });
    });
  }

  ctx.registerView("map", renderMapView);
})();
