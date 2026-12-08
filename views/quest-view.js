// Экран «Квиз и Квест ИИ»:
// Режим 1 (для всех): неординарный психологический квиз «Кто ты в мире ИИ?» (8 ситуаций + 6 архетипов)
// Режим 2 (для профи): боевой квест «Архитектор ИИ-стека 2026» (7 миссий + SVG-радар)
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { esc, copyText, showToast, nextStepBannerHtml } = ctx;
  const QUEST_STORAGE_KEY = "vibecode_quest_progress_v1";
  const QUIZ_STORAGE_KEY = "vibecode_ai_personality_v1";

  function loadJson(key, fallback) {
    try {
      const raw = JSON.parse(localStorage.getItem(key) || "null");
      return raw && typeof raw === "object" ? Object.assign({}, fallback, raw) : Object.assign({}, fallback);
    } catch {
      return Object.assign({}, fallback);
    }
  }

  function saveJson(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }

  let activeMode = "personality"; // "personality" | "architect"
  let quizState = loadJson(QUIZ_STORAGE_KEY, { answers: {}, activeIdx: 0, showResult: false });
  let questState = loadJson(QUEST_STORAGE_KEY, { answers: {}, activeIdx: 0, showSummary: false });

  // ===== РЕЖИМ 1: КВИЗ «КТО ТЫ В МИРЕ ИИ?» =====
  function computeQuizResult(quiz) {
    const questions = quiz.questions || [];
    const dimTotals = { prompt: 0, speed: 0, critic: 0, shield: 0 };
    const archTotals = {};
    (quiz.archetypes || []).forEach((a) => {
      archTotals[a.id] = 0;
    });

    let answered = 0;
    questions.forEach((q) => {
      const optId = quizState.answers[q.id];
      if (!optId) return;
      const opt = q.options.find((o) => o.id === optId);
      if (!opt) return;
      answered += 1;
      Object.entries(opt.scores || {}).forEach(([k, v]) => {
        dimTotals[k] = (dimTotals[k] || 0) + v;
      });
      Object.entries(opt.archetypes || {}).forEach(([k, v]) => {
        archTotals[k] = (archTotals[k] || 0) + v;
      });
    });

    const maxPossiblePerDim = Math.max(1, answered * 3);
    const dimPct = {};
    Object.keys(dimTotals).forEach((k) => {
      dimPct[k] = answered ? Math.min(100, Math.max(12, Math.round((dimTotals[k] / maxPossiblePerDim) * 100))) : 0;
    });

    // Нормализация: у архетипов разный суммарный «вес» в вариантах ответов,
    // поэтому сравниваем долю набранного от максимально возможного по каждому архетипу.
    const globalTotals = {};
    questions.forEach((qq) => {
      qq.options.forEach((o) => {
        Object.entries(o.archetypes || {}).forEach(([k, v]) => {
          globalTotals[k] = (globalTotals[k] || 0) + v;
        });
      });
    });

    let winner = (quiz.archetypes || [])[0];
    let bestScore = -1;
    (quiz.archetypes || []).forEach((a) => {
      const s = (archTotals[a.id] || 0) / Math.max(1, globalTotals[a.id] || 1);
      if (s > bestScore) {
        bestScore = s;
        winner = a;
      }
    });

    return { answered, total: questions.length, dimTotals, dimPct, archTotals, winner };
  }

  function renderArchetypeEmblemSvg(arch) {
    const col = (arch && arch.accent) || "#1d4ed8";
    const shapes = {
      conductor: `<circle cx="60" cy="60" r="36" fill="${col}" fill-opacity="0.12" stroke="${col}" stroke-width="2.5"/><circle cx="60" cy="60" r="18" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="5 4"/><circle cx="60" cy="24" r="6" fill="${col}"/><circle cx="91" cy="78" r="6" fill="${col}"/><circle cx="29" cy="78" r="6" fill="${col}"/><circle cx="60" cy="60" r="8" fill="${col}"/>`,
      whisperer: `<polygon points="60,16 96,46 82,94 38,94 24,46" fill="${col}" fill-opacity="0.12" stroke="${col}" stroke-width="2.5"/><polygon points="60,32 78,60 60,88 42,60" fill="${col}" fill-opacity="0.3" stroke="${col}" stroke-width="2"/><circle cx="60" cy="60" r="6" fill="${col}"/>`,
      pilot: `<polygon points="60,16 94,94 60,76 26,94" fill="${col}" fill-opacity="0.16" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/><line x1="60" y1="24" x2="60" y2="74" stroke="${col}" stroke-width="2.5"/>`,
      detective: `<circle cx="54" cy="54" r="28" fill="${col}" fill-opacity="0.12" stroke="${col}" stroke-width="2.5"/><line x1="74" y1="74" x2="96" y2="96" stroke="${col}" stroke-width="5" stroke-linecap="round"/><polyline points="42,54 51,63 68,44" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
      bunker: `<path d="M60 16 L94 30 V58 C94 80 78 96 60 104 C42 96 26 80 26 58 V30 Z" fill="${col}" fill-opacity="0.14" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/><rect x="48" y="54" width="24" height="20" rx="4" fill="${col}"/><path d="M52 54 V46 C52 41 68 41 68 46 V54" fill="none" stroke="${col}" stroke-width="3"/>`,
      alchemist: `<circle cx="48" cy="52" r="24" fill="${col}" fill-opacity="0.18" stroke="${col}" stroke-width="2"/><circle cx="72" cy="52" r="24" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9" stroke-width="2"/><circle cx="60" cy="74" r="24" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b" stroke-width="2"/>`
    };
    return `<svg viewBox="0 0 120 120" class="arch-emblem-svg" role="img" aria-label="${esc(arch ? arch.title : "Архетип")}">${shapes[(arch && arch.id) || "conductor"]}</svg>`;
  }

  function renderPersonalityModeHtml() {
    const quiz = window.AI_PERSONALITY_QUIZ;
    if (!quiz) return `<div class="panel">Данные квиза загружаются…</div>`;
    const questions = quiz.questions || [];
    const res = computeQuizResult(quiz);
    const activeIdx = Math.max(0, Math.min(questions.length - 1, quizState.activeIdx));
    const q = questions[activeIdx];
    const selectedOptId = q ? quizState.answers[q.id] : null;
    const selectedOpt = selectedOptId ? q.options.find((o) => o.id === selectedOptId) : null;
    const allDone = res.answered >= questions.length;
    const pct = Math.round((res.answered / Math.max(1, questions.length)) * 100);

    const dotsHtml = questions
      .map((item, i) => {
        const done = Boolean(quizState.answers[item.id]);
        const current = i === activeIdx && !quizState.showResult;
        return `<button class="quiz-dot-btn ${done ? "is-done" : ""} ${current ? "is-current" : ""}" type="button" data-quiz-jump="${i}" title="Ситуация ${i + 1}">${done ? "✓" : i + 1}</button>`;
      })
      .join("");

    const liveDnaHtml = `
      <div class="quiz-dna-strip">
        ${(quiz.dimensions || [])
          .map(
            (d) => `
          <div class="quiz-dna-item">
            <div class="quiz-dna-head"><span>${esc(d.label)}</span><strong>${res.dimPct[d.id] || 0}%</strong></div>
            <div class="quiz-dna-track"><div class="quiz-dna-fill" style="width:${res.dimPct[d.id] || 0}%;background:${d.color};"></div></div>
          </div>`
          )
          .join("")}
      </div>`;

    const resultCardHtml = res.winner
      ? `
      <article class="arch-passport-card" style="--arch-accent:${res.winner.accent};">
        <div class="arch-passport-top">
          <div class="arch-passport-emblem">${renderArchetypeEmblemSvg(res.winner)}</div>
          <div class="arch-passport-intro">
            <span class="arch-badge">${esc(res.winner.badge)}</span>
            <h3>${esc(res.winner.title)}</h3>
            <p class="arch-tagline">${esc(res.winner.tagline)}</p>
            <p class="arch-desc">${esc(res.winner.description)}</p>
          </div>
        </div>

        <div class="arch-traits-grid">
          <div class="arch-trait-box is-super">
            <div class="arch-trait-lbl">Ваша суперсила</div>
            <p>${esc(res.winner.superpower)}</p>
          </div>
          <div class="arch-trait-box is-krypto">
            <div class="arch-trait-lbl">Ваш криптонит (на что обратить внимание)</div>
            <p>${esc(res.winner.kryptonite)}</p>
          </div>
        </div>

        <div class="arch-stack-box">
          <div class="arch-trait-lbl" style="margin-bottom:8px;">Ваш идеальный набор ИИ-инструментов 2026</div>
          <div class="chips-wrap">
            ${(res.winner.recommendedStack || []).map((s) => `<span class="arch-stack-chip">${esc(s)}</span>`).join("")}
          </div>
        </div>

        <div style="margin-top:16px;">
          <div class="arch-trait-lbl" style="margin-bottom:8px;">Ваш профиль по 4 шкалам стиля</div>
          ${liveDnaHtml}
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px;">
          <button class="btn btn-primary" type="button" id="btn-quiz-copy">Скопировать мой ИИ-паспорт для соцсетей</button>
          <button class="btn btn-outline" type="button" data-go-view="${esc(res.winner.nextView)}">${esc(res.winner.nextLabel)}</button>
          <button class="btn btn-outline" type="button" id="btn-quiz-reset">Пройти заново</button>
        </div>

        <details class="details-box" style="margin-top:18px;">
          <summary>
            <span>Посмотреть все 6 ИИ-архетипов</span>
            <span style="font-size:12.5px;color:var(--accent);font-weight:600;">Развернуть ↓</span>
          </summary>
          <div class="arch-all-grid">
            ${(quiz.archetypes || [])
              .map(
                (a) => `
              <div class="arch-mini-card ${a.id === res.winner.id ? "is-mine" : ""}">
                <div style="font-size:11px;font-weight:750;color:${a.accent};margin-bottom:3px;">${esc(a.badge)}</div>
                <strong>${esc(a.title)}</strong>
                <p>${esc(a.tagline)}</p>
              </div>`
              )
              .join("")}
          </div>
        </details>
      </article>`
      : "";

    const questionCardHtml = q
      ? `
      <article class="quest-mission-card quiz-question-card">
        <div class="quest-mission-head">
          <span class="pill" style="background:var(--accent-bg);color:var(--accent);">${esc(q.tag)}</span>
          <span style="font-size:12.5px;color:var(--text-muted);font-weight:600;">Вопрос ${activeIdx + 1} из ${questions.length}</span>
        </div>
        <h3>${esc(q.prompt)}</h3>

        <div class="quest-options-grid" style="margin-top:16px;">
          ${q.options
            .map((opt) => {
              const isSelected = selectedOptId === opt.id;
              const muted = selectedOpt && !isSelected;
              return `
                <button class="quest-option-btn ${isSelected ? "is-selected tier-good" : ""} ${muted ? "is-muted" : ""}" type="button" data-quiz-opt="${esc(opt.id)}">
                  <span class="quest-opt-letter">${esc(opt.id.toUpperCase())}</span>
                  <span class="quest-opt-text">${esc(opt.text)}</span>
                </button>`;
            })
            .join("")}
        </div>

        ${
          selectedOpt
            ? `
          <div class="quest-feedback tier-good" aria-live="polite">
            <div class="quest-feedback-head">
              <strong>Реакция детектора:</strong>
            </div>
            <p>${esc(selectedOpt.reaction)}</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
              ${
                activeIdx < questions.length - 1
                  ? `<button class="btn btn-primary" type="button" id="btn-quiz-next">Дальше (${activeIdx + 2} из ${questions.length}) →</button>`
                  : `<button class="btn btn-primary" type="button" id="btn-quiz-finish">Открыть мой ИИ-паспорт →</button>`
              }
            </div>
          </div>`
            : `<div class="quest-hint-line">Выберите самый честный вариант — здесь нет «неправильных» ответов, только ваш реальный стиль работы с ИИ.</div>`
        }
      </article>`
      : "";

    return `
      <section class="visual-banner-card">
        <div class="visual-banner-copy">
          <span class="hero-kicker">Неординарный квиз · Подходит каждому, кто пользуется ИИ</span>
          <h2>${esc(quiz.title)}</h2>
          <p>${esc(quiz.subtitle)}</p>
          <div class="quest-hud-bar">
            <div class="quest-hud-pill"><span>Прогресс:</span> <strong>${res.answered}/${questions.length} (${pct}%)</strong></div>
            <div class="quest-hud-pill"><span>Время:</span> <strong>~4 минуты</strong></div>
            <div class="quest-hud-pill"><span>Архетипов:</span> <strong>6</strong></div>
          </div>
        </div>
        <div class="visual-banner-media">
          <img src="assets/quiz-archetypes.jpg" alt="Интерактивный квиз: Кто ты в мире ИИ?" loading="eager" />
        </div>
      </section>

      <div class="quiz-progress-panel">
        <div class="quiz-dots-row">${dotsHtml}</div>
        ${res.answered > 0 && !quizState.showResult ? liveDnaHtml : ""}
      </div>

      ${quizState.showResult && allDone ? resultCardHtml : questionCardHtml}

      ${
        allDone && !quizState.showResult
          ? `<div style="text-align:center;margin:12px 0 20px;"><button class="btn btn-primary" type="button" id="btn-quiz-show-result">Показать мой ИИ-архетип и паспорт →</button></div>`
          : ""
      }
    `;
  }

  // ===== РЕЖИМ 2: БОЕВОЙ КВЕСТ «АРХИТЕКТОР ИИ-СТЕКА 2026» =====
  function computeQuestStats(quest) {
    const missions = quest.missions || [];
    let totalXp = 0;
    const maxXp = missions.length * 150;
    let answeredCount = 0;
    let optimalCount = 0;
    const sums = { code: 0, value: 0, nda: 0, speed: 0 };

    missions.forEach((m) => {
      const optId = questState.answers[m.id];
      if (!optId) return;
      const opt = m.options.find((o) => o.id === optId);
      if (!opt) return;
      answeredCount += 1;
      totalXp += opt.xp || 0;
      if (opt.tier === "optimal") optimalCount += 1;
      sums.code += (opt.metrics && opt.metrics.code) || 0;
      sums.value += (opt.metrics && opt.metrics.value) || 0;
      sums.nda += (opt.metrics && opt.metrics.nda) || 0;
      sums.speed += (opt.metrics && opt.metrics.speed) || 0;
    });

    const denom = Math.max(1, answeredCount);
    const avg = {
      code: +(sums.code / denom).toFixed(1),
      value: +(sums.value / denom).toFixed(1),
      nda: +(sums.nda / denom).toFixed(1),
      speed: +(sums.speed / denom).toFixed(1)
    };

    const ranks = quest.ranks || [];
    const rank = ranks.find((r) => totalXp >= r.minXp) || ranks[ranks.length - 1] || {
      title: "Исследователь ИИ",
      badge: "C-RANK",
      summary: ""
    };

    return { totalXp, maxXp, answeredCount, optimalCount, avg, rank };
  }

  function renderRouteSvg(missions, activeIdx, answers) {
    const count = missions.length;
    const width = 760;
    const height = 96;
    const padX = 54;
    const stepX = count > 1 ? (width - padX * 2) / (count - 1) : 0;
    const cy = 42;

    const lines = [];
    for (let i = 0; i < count - 1; i++) {
      const x1 = padX + i * stepX;
      const x2 = padX + (i + 1) * stepX;
      const done = Boolean(answers[missions[i].id]);
      lines.push(
        `<line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="${done ? "var(--accent)" : "var(--border-strong)"}" stroke-width="${done ? "4" : "2.5"}" stroke-dasharray="${done ? "" : "6 5"}" />`
      );
    }

    const nodes = missions
      .map((m, i) => {
        const cx = padX + i * stepX;
        const ansId = answers[m.id];
        const opt = ansId ? m.options.find((o) => o.id === ansId) : null;
        const isCurrent = i === activeIdx;
        let fill = "var(--surface)";
        let stroke = "var(--border-strong)";
        let textCol = "var(--text-muted)";
        let symbol = String(i + 1);

        if (opt) {
          if (opt.tier === "optimal") {
            fill = "var(--success)";
            stroke = "var(--success)";
            textCol = "#ffffff";
            symbol = "✓";
          } else if (opt.tier === "good") {
            fill = "var(--accent)";
            stroke = "var(--accent)";
            textCol = "#ffffff";
            symbol = "✓";
          } else {
            fill = "var(--warning)";
            stroke = "var(--warning)";
            textCol = "#ffffff";
            symbol = "!";
          }
        } else if (isCurrent) {
          fill = "var(--accent-bg)";
          stroke = "var(--accent)";
          textCol = "var(--accent)";
        }

        const ring = isCurrent
          ? `<circle cx="${cx}" cy="${cy}" r="23" fill="none" stroke="var(--accent)" stroke-width="2" stroke-opacity="0.35" />`
          : "";

        return `
          <g class="quest-svg-node" data-quest-jump="${i}" style="cursor:pointer;">
            ${ring}
            <circle cx="${cx}" cy="${cy}" r="17" fill="${fill}" stroke="${stroke}" stroke-width="2.5" />
            <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="${textCol}">${symbol}</text>
            <text x="${cx}" y="78" text-anchor="middle" font-size="11" font-weight="${isCurrent ? "700" : "500"}" fill="${isCurrent ? "var(--accent)" : "var(--text-muted)"}">Шаг ${i + 1}</text>
          </g>`;
      })
      .join("");

    return `
      <div class="quest-map-wrap">
        <svg viewBox="0 0 ${width} ${height}" class="quest-route-svg" role="img" aria-label="Карта прогресса квеста">
          ${lines.join("")}
          ${nodes}
        </svg>
      </div>`;
  }

  function renderRadarSvg(avg) {
    const cx = 140;
    const cy = 125;
    const rMax = 84;
    const axes = [
      { key: "code", label: "Код", angle: -Math.PI / 2 },
      { key: "speed", label: "Скорость", angle: 0 },
      { key: "value", label: "Цена / $0", angle: Math.PI / 2 },
      { key: "nda", label: "NDA", angle: Math.PI }
    ];

    const gridPolys = [0.25, 0.5, 0.75, 1]
      .map((f) => {
        const pts = axes
          .map((a) => `${(cx + Math.cos(a.angle) * rMax * f).toFixed(1)},${(cy + Math.sin(a.angle) * rMax * f).toFixed(1)}`)
          .join(" ");
        return `<polygon points="${pts}" fill="none" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="${f < 1 ? "3 3" : ""}" />`;
      })
      .join("");

    const axisLines = axes
      .map((a) => {
        const x2 = cx + Math.cos(a.angle) * rMax;
        const y2 = cy + Math.sin(a.angle) * rMax;
        const lx = cx + Math.cos(a.angle) * (rMax + 24);
        const ly = cy + Math.sin(a.angle) * (rMax + 18) + 4;
        return `
          <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1" />
          <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-soft)">${a.label} (${avg[a.key]})</text>`;
      })
      .join("");

    const dataPts = axes
      .map((a) => {
        const ratio = Math.max(0.1, Math.min(1, (avg[a.key] || 0) / 10));
        return `${(cx + Math.cos(a.angle) * rMax * ratio).toFixed(1)},${(cy + Math.sin(a.angle) * rMax * ratio).toFixed(1)}`;
      })
      .join(" ");

    const dots = axes
      .map((a) => {
        const ratio = Math.max(0.1, Math.min(1, (avg[a.key] || 0) / 10));
        const px = cx + Math.cos(a.angle) * rMax * ratio;
        const py = cy + Math.sin(a.angle) * rMax * ratio;
        return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="2" />`;
      })
      .join("");

    return `
      <svg viewBox="0 0 280 250" class="quest-radar-svg" role="img" aria-label="Радар навыков по итогам квеста">
        ${gridPolys}
        ${axisLines}
        <polygon points="${dataPts}" fill="var(--accent)" fill-opacity="0.22" stroke="var(--accent)" stroke-width="2.5" />
        ${dots}
      </svg>`;
  }

  function renderArchitectModeHtml() {
    const quest = window.AI_MODELS_QUEST;
    if (!quest) return "";
    const missions = quest.missions || [];
    const stats = computeQuestStats(quest);
    const activeIdx = Math.max(0, Math.min(missions.length - 1, questState.activeIdx));
    const mission = missions[activeIdx];
    const selectedOptId = mission ? questState.answers[mission.id] : null;
    const selectedOpt = selectedOptId ? mission.options.find((o) => o.id === selectedOptId) : null;
    const allDone = stats.answeredCount >= missions.length;
    const pct = Math.round((stats.answeredCount / Math.max(1, missions.length)) * 100);

    const summaryHtml = `
      <div class="quest-summary-card">
        <div class="quest-summary-left">
          <span class="quest-rank-pill">${esc(stats.rank.badge)}</span>
          <h3>${esc(stats.rank.title)}</h3>
          <p class="quest-summary-desc">${esc(stats.rank.summary)}</p>
          <div class="quest-kpi-row">
            <div class="quest-kpi"><span>Набрано XP</span><strong>${stats.totalXp} / ${stats.maxXp}</strong></div>
            <div class="quest-kpi"><span>Идеальных решений</span><strong>${stats.optimalCount} из ${missions.length}</strong></div>
            <div class="quest-kpi"><span>Защита NDA</span><strong>${stats.avg.nda} / 10</strong></div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <button class="btn btn-primary" type="button" id="btn-quest-copy">Скопировать результат</button>
            <button class="btn btn-outline" type="button" id="btn-quest-review">Разобрать миссии</button>
            <button class="btn btn-outline" type="button" id="btn-quest-reset">Пройти заново</button>
          </div>
        </div>
        <div class="quest-summary-right">${renderRadarSvg(stats.avg)}</div>
      </div>`;

    const missionHtml = mission
      ? `
      <article class="quest-mission-card">
        <div class="quest-mission-head">
          <span class="pill" style="background:var(--accent-bg);color:var(--accent);">${esc(mission.badge)}</span>
          <div class="quest-constraints">
            ${(mission.constraints || []).map((c) => `<span class="quest-tag">${esc(c)}</span>`).join("")}
          </div>
        </div>
        <h3>${esc(mission.title)}</h3>
        <p class="quest-scenario">${esc(mission.scenario)}</p>

        <div class="quest-options-grid">
          ${mission.options
            .map((opt) => {
              const isSelected = selectedOptId === opt.id;
              let stateCls = "";
              if (selectedOpt) {
                if (isSelected) stateCls = `is-selected tier-${opt.tier}`;
                else if (opt.tier === "optimal") stateCls = "is-hint-optimal";
                else stateCls = "is-muted";
              }
              return `
                <button class="quest-option-btn ${stateCls}" type="button" data-quest-opt="${esc(opt.id)}">
                  <span class="quest-opt-letter">${esc(opt.id.toUpperCase())}</span>
                  <span class="quest-opt-text">${esc(opt.label)}</span>
                </button>`;
            })
            .join("")}
        </div>

        ${
          selectedOpt
            ? `
          <div class="quest-feedback tier-${esc(selectedOpt.tier)}" aria-live="polite">
            <div class="quest-feedback-head">
              <strong>${esc(selectedOpt.verdict)}</strong>
              <div class="quest-feedback-pills">
                <span>Код: ${selectedOpt.metrics.code}/10</span>
                <span>Цена/$0: ${selectedOpt.metrics.value}/10</span>
                <span>NDA: ${selectedOpt.metrics.nda}/10</span>
              </div>
            </div>
            <p>${esc(selectedOpt.explanation)}</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
              ${
                activeIdx < missions.length - 1
                  ? `<button class="btn btn-primary" type="button" id="btn-quest-next">Следующая миссия (${activeIdx + 2}/${missions.length}) →</button>`
                  : `<button class="btn btn-primary" type="button" id="btn-quest-finish">Показать мой ранг и радар →</button>`
              }
              <button class="btn btn-outline" type="button" data-go-view="rivals">Проверить в таблице 10 моделей</button>
            </div>
          </div>`
            : `<div class="quest-hint-line">Выберите один из 4 стеков — сразу увидите разбор по актуальным ценам, лимитам и правилам NDA 2026 года.</div>`
        }
      </article>`
      : "";

    return `
      <section class="visual-banner-card quest-hero-banner">
        <div class="visual-banner-copy">
          <span class="hero-kicker">Боевой тренажёр · Реальные тарифы и модели дек. 2026</span>
          <h2>${esc(quest.title)}</h2>
          <p>${esc(quest.subtitle)}</p>
          <div class="quest-hud-bar">
            <div class="quest-hud-pill"><span>Прогресс:</span> <strong>${stats.answeredCount}/${missions.length} (${pct}%)</strong></div>
            <div class="quest-hud-pill"><span>Опыт:</span> <strong>${stats.totalXp} XP</strong></div>
            <div class="quest-hud-pill"><span>Ранг:</span> <strong>${esc(stats.rank.badge)}</strong></div>
          </div>
        </div>
        <div class="visual-banner-media">
          <img src="assets/quest-arena.jpg" alt="Интерактивный квест по ИИ-моделям 2026" loading="eager" />
        </div>
      </section>

      ${renderRouteSvg(missions, activeIdx, questState.answers)}
      ${questState.showSummary && allDone ? summaryHtml : missionHtml}
      ${
        allDone && !questState.showSummary
          ? `<div style="text-align:center;margin:14px 0 22px;"><button class="btn btn-primary" type="button" id="btn-quest-show-summary">Открыть итоговый ранг и радар навыков →</button></div>`
          : ""
      }
    `;
  }

  function renderQuestView() {
    document.getElementById("view-quest").innerHTML = `
      <div class="workspace-tabs" role="tablist" aria-label="Выбор интерактива">
        <button class="workspace-tab ${activeMode === "personality" ? "active" : ""}" type="button" data-arena-mode="personality">★ Квиз для всех: Кто ты в мире ИИ? (18 ситуаций)</button>
        <button class="workspace-tab ${activeMode === "architect" ? "active" : ""}" type="button" data-arena-mode="architect">Боевой квест: Архитектор ИИ-стека (7 миссий)</button>
      </div>

      ${activeMode === "personality" ? renderPersonalityModeHtml() : renderArchitectModeHtml()}

      ${nextStepBannerHtml("Продолжить исследование", "Посмотреть визуальную карту 10 ИИ-моделей и посчитать смету", "Откройте рейтинг моделей по силе кода и бесплатным лимитам или соберите расчёт проекта.", "rivals", "Перейти к «Модели и цены» →")}
    `;

    // Mode switcher
    document.querySelectorAll("[data-arena-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMode = btn.dataset.arenaMode;
        renderQuestView();
      });
    });

    // Personality Quiz events
    const quiz = window.AI_PERSONALITY_QUIZ;
    if (activeMode === "personality" && quiz) {
      const questions = quiz.questions || [];
      const activeIdx = Math.max(0, Math.min(questions.length - 1, quizState.activeIdx));
      const q = questions[activeIdx];
      const res = computeQuizResult(quiz);

      document.querySelectorAll("[data-quiz-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          quizState.activeIdx = Number(btn.dataset.quizJump) || 0;
          quizState.showResult = false;
          saveJson(QUIZ_STORAGE_KEY, quizState);
          renderQuestView();
        });
      });

      document.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!q) return;
          quizState.answers[q.id] = btn.dataset.quizOpt;
          saveJson(QUIZ_STORAGE_KEY, quizState);
          renderQuestView();
        });
      });

      const qNext = document.getElementById("btn-quiz-next");
      if (qNext) {
        qNext.addEventListener("click", () => {
          quizState.activeIdx = Math.min(questions.length - 1, activeIdx + 1);
          saveJson(QUIZ_STORAGE_KEY, quizState);
          renderQuestView();
        });
      }

      const qFinish = document.getElementById("btn-quiz-finish");
      if (qFinish) {
        qFinish.addEventListener("click", () => {
          quizState.showResult = true;
          saveJson(QUIZ_STORAGE_KEY, quizState);
          renderQuestView();
        });
      }

      const qShow = document.getElementById("btn-quiz-show-result");
      if (qShow) {
        qShow.addEventListener("click", () => {
          quizState.showResult = true;
          saveJson(QUIZ_STORAGE_KEY, quizState);
          renderQuestView();
        });
      }

      const qReset = document.getElementById("btn-quiz-reset");
      if (qReset) {
        qReset.addEventListener("click", () => {
          quizState = { answers: {}, activeIdx: 0, showResult: false };
          saveJson(QUIZ_STORAGE_KEY, quizState);
          showToast("Квиз сброшен — можно пройти заново!");
          renderQuestView();
        });
      }

      const qCopy = document.getElementById("btn-quiz-copy");
      if (qCopy && res.winner) {
        qCopy.addEventListener("click", () => {
          const text = `Мой ИИ-архетип в VibeCode Studio: «${res.winner.title}»!\n${res.winner.tagline}\nСуперсила: ${res.winner.superpower}\nМой стек 2026: ${(res.winner.recommendedStack || []).join(", ")}\nУзнай свой архетип за 4 минуты: https://tsurevd.github.io/vibecode-studio/#quest`;
          copyText(text, "ИИ-паспорт скопирован в буфер!");
        });
      }
    }

    // Architect Quest events
    const quest = window.AI_MODELS_QUEST;
    if (activeMode === "architect" && quest) {
      const missions = quest.missions || [];
      const activeIdx = Math.max(0, Math.min(missions.length - 1, questState.activeIdx));
      const mission = missions[activeIdx];
      const stats = computeQuestStats(quest);

      document.querySelectorAll("[data-quest-jump]").forEach((el) => {
        el.addEventListener("click", () => {
          questState.activeIdx = Number(el.dataset.questJump) || 0;
          questState.showSummary = false;
          saveJson(QUEST_STORAGE_KEY, questState);
          renderQuestView();
        });
      });

      document.querySelectorAll("[data-quest-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!mission) return;
          questState.answers[mission.id] = btn.dataset.questOpt;
          saveJson(QUEST_STORAGE_KEY, questState);
          renderQuestView();
        });
      });

      const nextBtn = document.getElementById("btn-quest-next");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          questState.activeIdx = Math.min(missions.length - 1, activeIdx + 1);
          saveJson(QUEST_STORAGE_KEY, questState);
          renderQuestView();
        });
      }

      const finishBtn = document.getElementById("btn-quest-finish");
      if (finishBtn) {
        finishBtn.addEventListener("click", () => {
          questState.showSummary = true;
          saveJson(QUEST_STORAGE_KEY, questState);
          renderQuestView();
        });
      }

      const showSumBtn = document.getElementById("btn-quest-show-summary");
      if (showSumBtn) {
        showSumBtn.addEventListener("click", () => {
          questState.showSummary = true;
          saveJson(QUEST_STORAGE_KEY, questState);
          renderQuestView();
        });
      }

      const reviewBtn = document.getElementById("btn-quest-review");
      if (reviewBtn) {
        reviewBtn.addEventListener("click", () => {
          questState.showSummary = false;
          saveJson(QUEST_STORAGE_KEY, questState);
          renderQuestView();
        });
      }

      const resetBtn = document.getElementById("btn-quest-reset");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          questState = { answers: {}, activeIdx: 0, showSummary: false };
          saveJson(QUEST_STORAGE_KEY, questState);
          showToast("Квест сброшен — можно пройти заново!");
          renderQuestView();
        });
      }

      const copyBtn = document.getElementById("btn-quest-copy");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          const text = `Я прошёл «Квест: Архитектор ИИ-стека 2026» в VibeCode Studio!\nРанг: ${stats.rank.badge} — ${stats.rank.title}\nРезультат: ${stats.totalXp}/${stats.maxXp} XP (${stats.optimalCount}/${missions.length} идеальных решений)\nПопробовать: https://tsurevd.github.io/vibecode-studio/#quest`;
          copyText(text, "Результат квеста скопирован!");
        });
      }
    }
  }

  ctx.registerView("quest", renderQuestView);
})();
