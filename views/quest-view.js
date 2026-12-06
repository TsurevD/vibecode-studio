// Экран «Квест ИИ»: интерактивная игра по выбору ИИ-моделей 2026 с картой маршрута и SVG-радаром навыков
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { esc, copyText, showToast, nextStepBannerHtml } = ctx;
  const QUEST_STORAGE_KEY = "vibecode_quest_progress_v1";

  function loadQuestState() {
    try {
      const raw = JSON.parse(localStorage.getItem(QUEST_STORAGE_KEY) || "{}");
      return {
        answers: raw.answers && typeof raw.answers === "object" ? raw.answers : {},
        activeIdx: Number.isInteger(raw.activeIdx) ? raw.activeIdx : 0,
        showSummary: Boolean(raw.showSummary)
      };
    } catch {
      return { answers: {}, activeIdx: 0, showSummary: false };
    }
  }

  function saveQuestState(qs) {
    try {
      localStorage.setItem(QUEST_STORAGE_KEY, JSON.stringify(qs));
    } catch {
      // ignore storage errors
    }
  }

  let questState = loadQuestState();

  function computeQuestStats(quest) {
    const missions = quest.missions || [];
    let totalXp = 0;
    let maxXp = missions.length * 150;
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

  function renderQuestView() {
    const quest = window.AI_MODELS_QUEST;
    if (!quest) return;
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
            <div class="quest-kpi">
              <span>Набрано XP</span>
              <strong>${stats.totalXp} / ${stats.maxXp}</strong>
            </div>
            <div class="quest-kpi">
              <span>Идеальных решений</span>
              <strong>${stats.optimalCount} из ${missions.length}</strong>
            </div>
            <div class="quest-kpi">
              <span>Защита NDA</span>
              <strong>${stats.avg.nda} / 10</strong>
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <button class="btn btn-primary" type="button" id="btn-quest-copy">Скопировать результат для соцсетей</button>
            <button class="btn btn-outline" type="button" id="btn-quest-review">Разобрать миссии</button>
            <button class="btn btn-outline" type="button" id="btn-quest-reset">Пройти заново</button>
          </div>
        </div>
        <div class="quest-summary-right">
          ${renderRadarSvg(stats.avg)}
        </div>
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
                  : `<button class="btn btn-primary" type="button" id="btn-quest-finish">Показать мой ранг и радар навыков →</button>`
              }
              <button class="btn btn-outline" type="button" data-go-view="rivals">Проверить в таблице 10 моделей</button>
            </div>
          </div>`
            : `<div class="quest-hint-line">Выберите один из 4 стеков — сразу увидите разбор по актуальным ценам, лимитам и правилам NDA 2026 года.</div>`
        }
      </article>`
      : "";

    document.getElementById("view-quest").innerHTML = `
      <section class="visual-banner-card quest-hero-banner">
        <div class="visual-banner-copy">
          <span class="hero-kicker">Интерактивный тренажёр · Реальные тарифы и модели дек. 2026</span>
          <h2>${esc(quest.title)}</h2>
          <p>${esc(quest.subtitle)}</p>
          <div class="quest-hud-bar">
            <div class="quest-hud-pill"><span>Прогресс:</span> <strong>${stats.answeredCount}/${missions.length} (${pct}%)</strong></div>
            <div class="quest-hud-pill"><span>Опыт:</span> <strong>${stats.totalXp} XP</strong></div>
            <div class="quest-hud-pill"><span>Текущий ранг:</span> <strong>${esc(stats.rank.badge)}</strong></div>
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

      ${nextStepBannerHtml("Закрепить на практике", "Сравнить все 10 ИИ-моделей на карте и посчитать смету клиенту", "Откройте визуальную карту «Сила кода vs Цена/$0» или соберите коммерческое предложение.", "rivals", "Перейти к «2. Модели и цены» →")}
    `;

    document.querySelectorAll("[data-quest-jump]").forEach((el) => {
      el.addEventListener("click", () => {
        questState.activeIdx = Number(el.dataset.questJump) || 0;
        questState.showSummary = false;
        saveQuestState(questState);
        renderQuestView();
      });
    });

    document.querySelectorAll("[data-quest-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!mission) return;
        questState.answers[mission.id] = btn.dataset.questOpt;
        saveQuestState(questState);
        renderQuestView();
      });
    });

    const nextBtn = document.getElementById("btn-quest-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        questState.activeIdx = Math.min(missions.length - 1, activeIdx + 1);
        saveQuestState(questState);
        renderQuestView();
      });
    }

    const finishBtn = document.getElementById("btn-quest-finish");
    if (finishBtn) {
      finishBtn.addEventListener("click", () => {
        questState.showSummary = true;
        saveQuestState(questState);
        renderQuestView();
      });
    }

    const showSumBtn = document.getElementById("btn-quest-show-summary");
    if (showSumBtn) {
      showSumBtn.addEventListener("click", () => {
        questState.showSummary = true;
        saveQuestState(questState);
        renderQuestView();
      });
    }

    const reviewBtn = document.getElementById("btn-quest-review");
    if (reviewBtn) {
      reviewBtn.addEventListener("click", () => {
        questState.showSummary = false;
        saveQuestState(questState);
        renderQuestView();
      });
    }

    const resetBtn = document.getElementById("btn-quest-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        questState = { answers: {}, activeIdx: 0, showSummary: false };
        saveQuestState(questState);
        showToast("Квест сброшен — можно пройти заново!");
        renderQuestView();
      });
    }

    const copyBtn = document.getElementById("btn-quest-copy");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const text = `Я прошёл «Квест: Архитектор ИИ-стека 2026» в VibeCode Studio!\nРанг: ${stats.rank.badge} — ${stats.rank.title}\nРезультат: ${stats.totalXp}/${stats.maxXp} XP (${stats.optimalCount}/${missions.length} идеальных решений)\nКод: ${stats.avg.code}/10 · Цена/$0: ${stats.avg.value}/10 · NDA: ${stats.avg.nda}/10 · Скорость: ${stats.avg.speed}/10\nПопробовать: https://tsurevd.github.io/vibecode-studio/#quest`;
        copyText(text, "Результат квеста скопирован!");
      });
    }
  }

  ctx.registerView("quest", renderQuestView);
})();
