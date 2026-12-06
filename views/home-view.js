// Главный экран «С чего начать»: быстрый подбор задачи, 4 базовых инструмента и 2-недельный дайджест Google
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { META, RIVALS, TOOLS, toolById, state, esc, categoryPill, costLabel, toolChip, nextStepBannerHtml } = ctx;

  const QUICK_TASKS = [
    {
      id: "chat",
      title: "Просто спросить / написать текст",
      sub: "Переписка, идеи, перевод, черновики без настройки.",
      tools: ["gemini-app", "google-ai-studio"],
      cost: "Бесплатно ($0) в обычном Gemini и AI Studio.",
      firstStep: "Если нужен быстрый бытовой чат — откройте Gemini App. Если хотите контролировать модель и системную инструкцию — откройте Google AI Studio.",
      rivalTip: "Для живых текстов и редактуры также часто выбирают Claude или ChatGPT."
    },
    {
      id: "code",
      title: "Написать код или собрать сайт",
      sub: "Помощь с проектом, страницами, API и ошибками.",
      tools: ["google-stitch", "google-antigravity", "gemini-api"],
      cost: "Бесплатно ($0): Google Stitch (~550 экранов/мес), Antigravity и Gemini API Free Tier.",
      firstStep: "Сначала набросайте экраны и дизайн в Google Stitch (экспорт в React/HTML), затем подключите логику и БД в Google Antigravity.",
      rivalTip: "Для сложного рефакторинга и коммерческих заказов сравните Claude Pro, ChatGPT, DeepSeek и Google."
    },
    {
      id: "docs",
      title: "Разобрать PDF, книги и ссылки",
      sub: "Конспекты, ответы строго по вашим файлам без выдумок.",
      tools: ["notebooklm", "gemini-4"],
      cost: "Бесплатно ($0) до 50 источников в блокноте NotebookLM.",
      firstStep: "Создайте блокнот в NotebookLM, загрузите 2–5 PDF или YouTube-роликов и задайте вопрос с цитатами.",
      rivalTip: "В работе с большими пачками документов и аудио-разборами NotebookLM сейчас сильнее большинства конкурентов."
    },
    {
      id: "media",
      title: "Сгенерировать картинки и видео",
      sub: "Обложки, ролики для соцсетей, монтаж сцен.",
      tools: ["imagen", "veo", "google-flow"],
      cost: "Есть бесплатные квоты и кредиты в тарифах Google AI Plus / Pro.",
      firstStep: "Для изображений откройте Imagen / Nano Banana, для видео и сцен — Veo 3.1 Lite или Gemini Omni 1.2 в Google Flow.",
      rivalTip: "По качеству видеогенерации Google Veo уверенно держит лидерство среди массовых платформ."
    },
    {
      id: "automate",
      title: "Автоматизировать Таблицы и Почту",
      sub: "Скрипты для Google Sheets, Gmail и ежедневных отчётов.",
      tools: ["apps-script", "google-workspace-ai"],
      cost: "Бесплатно ($0) внутри обычного Google-аккаунта через Apps Script.",
      firstStep: "Откройте Google Таблицу → Расширения → Apps Script и подключите вызов Gemini API по расписанию.",
      rivalTip: "Если нужно, чтобы ИИ сам ходил по сторонним сайтам и собирал слайды — посмотрите Manus."
    },
    {
      id: "free_gpu",
      title: "Обучать модели и запускать ИИ бесплатно",
      sub: "Бесплатные GPU/TPU или приватный запуск на своём ПК.",
      tools: ["kaggle", "gemma-4"],
      cost: "Бесплатно ($0): 30+ часов GPU T4 в неделю на Kaggle или локальная Gemma 4 / Qwen в Ollama.",
      firstStep: "Возьмите бесплатный ноутбук с GPU на Kaggle или скачайте открытую Gemma 4 / Qwen через Ollama для запуска без интернета.",
      rivalTip: "Таких бесплатных GPU-квот и открытых весов (Gemma 4) у Claude, ChatGPT и Manus нет."
    }
  ];

  function renderMapView() {
    const selectedTask = QUICK_TASKS.find((t) => t.id === state.startTaskId) || QUICK_TASKS[0];

    const taskCardsHtml = QUICK_TASKS.map(
      (t) => `
      <button class="task-pick-card ${t.id === selectedTask.id ? "active" : ""}" type="button" data-start-task="${esc(t.id)}">
        <div class="task-pick-title">${esc(t.title)}</div>
        <div class="task-pick-sub">${esc(t.sub)}</div>
      </button>`
    ).join("");

    const starterIds = [
      { id: "google-ai-studio", simple: "Веб-песочница, чтобы бесплатно пробовать модели Gemini 4 и сразу получить API-ключ." },
      { id: "notebooklm", simple: "Умный блокнот: загружаете свои PDF, статьи и ссылки — ИИ отвечает только по ним и даёт цитаты." },
      { id: "google-antigravity", simple: "Среда разработки с ИИ-агентами: сама редактирует файлы проекта, запускает команды и проверяет сайт." },
      { id: "gemini-4", simple: "Линейка моделей нового поколения от лёгкой Hydrogen до флагмана Carbon и 1M Neon." }
    ];

    const starterHtml = starterIds
      .map((item) => {
        const t = toolById[item.id];
        if (!t) return "";
        return `
        <article class="starter-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              ${categoryPill(t.categoryId)}
              <span class="pill" style="background:var(--bg-soft);color:var(--text-soft);">${esc(costLabel(t.costTier))}</span>
            </div>
            <h4>${esc(t.name)}</h4>
            <p>${esc(item.simple)}</p>
          </div>
          <div class="starter-card-foot">
            <span>Проверено: ${esc(t.lastChecked)}</span>
            <button class="btn btn-sm btn-primary" type="button" data-open-tool="${esc(t.id)}">Открыть карточку</button>
          </div>
        </article>`;
      })
      .join("");

    const topGoogleDigest = (RIVALS.twoWeekDigest || [])
      .filter((d) => d.scope === "google")
      .slice(0, 3)
      .map(
        (d) => `
      <div class="digest-mini-item">
        <div class="digest-mini-date">${esc(d.date)} · ${esc(d.platform)}</div>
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

    const catsHtml = META.categories
      .map((cat) => {
        const list = TOOLS.filter((t) => t.categoryId === cat.id);
        return `
        <div class="cat-card" style="--cat-color:${cat.color}">
          <div class="cat-card-header">
            <h3>${esc(cat.name)}</h3>
            <span class="cat-count">${list.length}</span>
          </div>
          <p class="cat-desc">${esc(cat.description)}</p>
          <div class="chips-wrap">${list.map((t) => toolChip(t.id)).join("")}</div>
        </div>`;
      })
      .join("");

    const overlapsHtml = META.overlapGroups
      .map(
        (g) => `
      <div class="detail-block">
        <h4>${esc(g.title)}</h4>
        <div class="chips-wrap" style="margin-bottom:8px;">${g.toolIds.map(toolChip).join("")}</div>
        <p style="margin:0;font-size:13px;color:var(--text-soft);">${esc(g.summary)}</p>
      </div>`
      )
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

    document.getElementById("view-map").innerHTML = `
      <section class="hero-editorial">
        <div class="hero-main">
          <span class="hero-kicker">Сервис для коммерческого вайбкодинга · Актуально на декабрь 2026</span>
          <h2>От выбора ИИ-модели до платной сдачи проекта клиенту</h2>
          <p class="hero-lead">Всё собрано по логике реальной работы: сначала выбираете модель и считаете бюджет, затем берёте готовый SPEC и смету, работаете по шпаргалке Antigravity и проверяете хостинг/обновления Google.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" type="button" data-go-view="quest">Пройти квест по ИИ-моделям</button>
            <button class="btn btn-outline" type="button" data-go-view="rivals">Сравнить 10 ИИ-моделей</button>
            <button class="btn btn-outline" type="button" data-go-view="vibecoding">Шаблоны и смета</button>
          </div>
          <div class="hero-mini-kpis" aria-label="Сводка сервиса">
            <div class="hero-mini-kpi"><strong>10</strong><span>ИИ-моделей</span></div>
            <div class="hero-mini-kpi"><strong>${TOOLS.length}</strong><span>сервисов Google</span></div>
            <div class="hero-mini-kpi"><strong>38</strong><span>команд Antigravity</span></div>
            <div class="hero-mini-kpi"><strong>₪ / $</strong><span>смета Fiverr · Upwork · IL</span></div>
          </div>
        </div>
        <div class="hero-visual-frame">
          <img src="assets/hero-studio.jpg" alt="VibeCode Studio — архитектура коммерческого вайбкодинга" loading="eager" />
        </div>
      </section>

      <section class="visual-banner-card quest-promo-card">
        <div class="visual-banner-media">
          <img src="assets/quest-arena.jpg" alt="Квест по ИИ-моделям 2026" loading="lazy" />
        </div>
        <div class="visual-banner-copy">
          <span class="hero-kicker">Новое · Интерактивный тренажёр на реальных данных дек. 2026</span>
          <h3 style="margin:6px 0 8px;font-size:21px;">Квест: Архитектор ИИ-стека 2026 (7 боевых миссий)</h3>
          <p>Проверьте себя в 7 реальных задачах — от финтеха под строгим NDA и MVP за $0 до массового API на 500k отзывов и офлайн-клиники. В конце — ваш ранг (S/A/B/C) и визуальный радар навыков.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
            <button class="btn btn-primary" type="button" data-go-view="quest">Запустить квест →</button>
            <button class="btn btn-outline" type="button" data-go-view="rivals">Смотреть карту 10 моделей</button>
          </div>
        </div>
      </section>

      <div class="workflow-steps-bar" aria-label="Маршрут коммерческого вайбкодинга">
        <button class="workflow-step-btn" type="button" data-go-view="rivals">
          <div class="workflow-step-num">Шаг 1 · Модели и цены</div>
          <div class="workflow-step-title">Выбрать модель и NDA</div>
          <div class="workflow-step-sub">10 моделей (платные, $0, локально) + калькулятор токенов</div>
        </button>
        <button class="workflow-step-btn" type="button" data-go-view="vibecoding">
          <div class="workflow-step-num">Шаг 2 · Проекты и продажа</div>
          <div class="workflow-step-title">SPEC, смета и закон</div>
          <div class="workflow-step-sub">4 шаблона, расчёт цены клиенту, чеклист качества и NDA</div>
        </button>
        <button class="workflow-step-btn" type="button" data-go-view="agy-commands">
          <div class="workflow-step-num">Шаг 3 · Antigravity</div>
          <div class="workflow-step-title">Сборка в IDE и CLI</div>
          <div class="workflow-step-sub">9 моделей меню + 38 команд (/plan, /compact, agy mcp)</div>
        </button>
        <button class="workflow-step-btn" type="button" data-go-view="catalog">
          <div class="workflow-step-num">Шаг 4 · Экосистема Google</div>
          <div class="workflow-step-title">Хостинг и обновления</div>
          <div class="workflow-step-sub">42 сервиса Google, граф связей и радар отключений</div>
        </button>
      </div>

      <div class="digest-strip">
        <div class="digest-strip-head">
          <div>
            <strong>Главное на платформах Google за последние 2 недели (21 ноя – 5 дек 2026)</strong>
            <div style="font-size:12.5px;color:var(--text-muted);">Отключения Veo 3.1 / Gemini 2.5 Pro / Vertex AI Extensions + расширение Gemini 4 и Antigravity</div>
          </div>
          <button class="btn btn-sm btn-outline" type="button" data-go-view="updates">Все 10 обновлений →</button>
        </div>
        <div class="digest-list">${topGoogleDigest}</div>
      </div>

      <h3 class="section-title-sm">1. Что вы хотите сделать прямо сейчас?</h3>
      <p class="section-sub-sm">Нажмите на любую карточку — рекомендация обновится сразу под выбором.</p>
      <div class="task-picker-grid">${taskCardsHtml}</div>

      <div class="task-answer-box" aria-live="polite">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <strong style="font-size:16px;">Рекомендация для задачи: ${esc(selectedTask.title)}</strong>
          <button class="btn btn-sm btn-outline" type="button" data-go-view="wizard">Открыть детальный подбор стека →</button>
        </div>
        <div class="task-answer-grid">
          <div class="answer-item">
            <div class="answer-label">Что открыть у Google</div>
            <div class="chips-wrap">${selectedTask.tools.map(toolChip).join("")}</div>
          </div>
          <div class="answer-item">
            <div class="answer-label">Сколько это стоит</div>
            <div style="font-size:13.5px;">${esc(selectedTask.cost)}</div>
          </div>
          <div class="answer-item">
            <div class="answer-label">Первый шаг прямо сейчас</div>
            <div style="font-size:13.5px;">${esc(selectedTask.firstStep)}</div>
          </div>
          <div class="answer-item">
            <div class="answer-label">А если сравнить с конкурентами?</div>
            <div style="font-size:13.5px;margin-bottom:6px;">${esc(selectedTask.rivalTip)}</div>
            <button class="btn btn-sm btn-outline" type="button" data-go-view="rivals">Открыть сравнение 10 моделей →</button>
          </div>
        </div>
      </div>

      <h3 class="section-title-sm">2. Четыре главных инструмента Google, с которых стоит начать</h3>
      <p class="section-sub-sm">Все ${TOOLS.length} сервисов учить не нужно — в 90% случаев достаточно этих четырёх.</p>
      <div class="starter-grid">${starterHtml}</div>

      <div class="panel" style="margin-top:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <h3 style="margin:0;">Визуальный срез экосистемы Google AI (${TOOLS.length} сервисов по 8 категориям)</h3>
            <p style="margin:4px 0 0;font-size:13px;color:var(--text-muted);">Нажмите на любую полосу, чтобы сразу открыть эту категорию в каталоге.</p>
          </div>
          <button class="btn btn-sm btn-outline" type="button" data-go-view="graph">Открыть граф связей →</button>
        </div>
        <div class="eco-bars-chart">${ecoBarsHtml}</div>
      </div>

      <details class="details-box">
        <summary>
          <span>Показать полную карту: все 8 категорий (${TOOLS.length} инструментов), 3 уровня приоритета и дублирования</span>
          <span style="font-size:12.5px;color:var(--text-muted);">Нажмите, чтобы развернуть</span>
        </summary>
        <div style="margin-top:18px;">
          <h4 style="margin:0 0 10px;">Маршрут изучения в 3 уровня</h4>
          <div class="tiers-grid">${tiersHtml}</div>
          <h4 style="margin:24px 0 8px;">Все 8 категорий</h4>
          <div class="map-grid">${catsHtml}</div>
          <h4 style="margin:24px 0 8px;">Где инструменты Google дублируют друг друга</h4>
          <div class="modal-grid">${overlapsHtml}</div>
        </div>
      </details>

      ${nextStepBannerHtml("Следующий шаг маршрута · 2 из 5", "Выбрать оптимальную ИИ-модель и проверить цену токенов", "Сравните 10 платных, бесплатных и локальных моделей по силе кода и безопасности для NDA.", "rivals", "Перейти к «2. Модели и цены» →")}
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
