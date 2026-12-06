// Экран «Сравнение ИИ (10)»: объективный рейтинг платных, бесплатных и локальных моделей
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { RIVALS, toolById, state, esc, ndaBadgeClass, sectionSubnavHtml, nextStepBannerHtml } = ctx;

  function renderModelsScatterSvg(providers, activeFilter) {
    const W = 760;
    const H = 320;
    const padL = 56;
    const padR = 28;
    const padT = 26;
    const padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const toX = (val) => padL + ((Math.max(4, Math.min(10, val)) - 4) / 6) * plotW;
    const toY = (val) => padT + plotH - ((Math.max(4, Math.min(10, val)) - 4) / 6) * plotH;

    const gridLines = [4, 5, 6, 7, 8, 9, 10]
      .map((v) => {
        const x = toX(v);
        const y = toY(v);
        return `
          <line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${padT + plotH}" stroke="var(--border)" stroke-width="1" />
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${padL + plotW}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-width="1" />
          <text x="${x.toFixed(1)}" y="${H - 22}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${v}</text>
          <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="var(--text-muted)">${v}</text>`;
      })
      .join("");

    const midX = toX(7.5);
    const midY = toY(7.8);

    const points = providers
      .map((p, idx) => {
        const r = p.ratings || { code: 7, value: 7, overallVibe: 7 };
        const isBest = activeFilter !== "all" && Array.isArray(p.bestFor) && p.bestFor.includes(activeFilter);
        const isDimmed = activeFilter !== "all" && !isBest;
        // Slight deterministic jitter so overlapping points stay readable
        const jx = ((idx % 3) - 1) * 4;
        const jy = (((idx + 1) % 3) - 1) * 4;
        const cx = toX(r.value || 7) + jx;
        const cy = toY(r.code || 7) + jy;
        const color = p.ndaLevel === "safe" ? "#15803d" : p.ndaLevel === "paid_only" ? "#1d4ed8" : "#d97706";
        const shortName = String(p.name || "").split("(")[0].trim().slice(0, 18);
        const labelY = cy < padT + 26 ? cy + 20 : cy - 12;
        const anchor = cx > W - 110 ? "end" : cx < padL + 80 ? "start" : "middle";
        return `
          <g style="opacity:${isDimmed ? "0.28" : "1"};transition:opacity .2s;">
            ${isBest ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="14" fill="${color}" fill-opacity="0.18" />` : ""}
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isBest ? "8" : "6.5"}" fill="${color}" stroke="var(--surface)" stroke-width="2" />
            <text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="${anchor}" font-size="11.5" font-weight="${isBest ? "700" : "600"}" fill="var(--text)">${esc(shortName)}</text>
          </g>`;
      })
      .join("");

    return `
      <div class="panel scatter-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:8px;">
          <div>
            <h3 style="margin:0;">Визуальная карта 10 ИИ-моделей: Сила в коде vs Цена и $0</h3>
            <p style="margin:3px 0 0;font-size:13px;color:var(--text-muted);">Чем выше точка — тем сильнее код; чем правее — тем выгоднее цена и бесплатные квоты. Цвет показывает статус NDA.</p>
          </div>
          <div class="scatter-legend">
            <span><i style="background:#15803d;"></i> Безопасно для NDA</span>
            <span><i style="background:#1d4ed8;"></i> NDA только Paid API</span>
            <span><i style="background:#d97706;"></i> Осторожно / проверять</span>
          </div>
        </div>
        <div class="scatter-chart-wrap">
          <svg viewBox="0 0 ${W} ${H}" class="scatter-svg" role="img" aria-label="Карта 10 ИИ-моделей: сила в коде против цены">
            <rect x="${midX.toFixed(1)}" y="${padT}" width="${(padL + plotW - midX).toFixed(1)}" height="${(midY - padT).toFixed(1)}" fill="var(--accent)" fill-opacity="0.06" rx="6" />
            ${gridLines}
            <line x1="${midX.toFixed(1)}" y1="${padT}" x2="${midX.toFixed(1)}" y2="${padT + plotH}" stroke="var(--accent)" stroke-opacity="0.35" stroke-dasharray="4 4" />
            <line x1="${padL}" y1="${midY.toFixed(1)}" x2="${padL + plotW}" y2="${midY.toFixed(1)}" stroke="var(--accent)" stroke-opacity="0.35" stroke-dasharray="4 4" />
            <text x="${(padL + plotW - 8).toFixed(1)}" y="${padT + 16}" text-anchor="end" font-size="11" font-weight="700" fill="var(--accent)">Золотой квадрат: топ-код + выгода</text>
            <text x="${padL + 8}" y="${padT + 16}" text-anchor="start" font-size="11" font-weight="600" fill="var(--text-muted)">Премиум-флагманы для сложного кода</text>
            <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-soft)">Цена и бесплатные квоты $0 (4 → 10) →</text>
            <text x="16" y="${H / 2}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-soft)" transform="rotate(-90 16 ${H / 2})">Сила в коде (4 → 10) →</text>
            ${points}
          </svg>
        </div>
      </div>`;
  }

  function renderRivalsView() {
    const filters = RIVALS.taskFilters || [];
    const activeFilter = state.rivalFilter || "all";
    const bannerText = (RIVALS.filterSummaries && RIVALS.filterSummaries[activeFilter]) || "";
    const providers = (RIVALS.providers || [])
      .slice()
      .sort((a, b) => (b.ratings?.overallVibe || 0) - (a.ratings?.overallVibe || 0));

    const filterBtnsHtml = filters
      .map(
        (f) => `<button class="cat-filter-btn ${activeFilter === f.id ? "active" : ""}" type="button" data-rival-filter="${esc(f.id)}">${esc(f.label)}</button>`
      )
      .join("");

    const summaryRowsHtml = providers
      .map((p, idx) => {
        const r = p.ratings || {};
        return `
        <tr>
          <td>
            <strong>${idx + 1}. ${esc(p.name)}</strong>
            <div style="font-size:12px;color:var(--text-muted);">${esc(p.rankLabel || p.company)}</div>
          </td>
          <td><strong>${(r.code || 0).toFixed(1)}/10</strong><div style="font-size:11.5px;color:var(--text-muted);">Итог: ${(r.overallVibe || 0).toFixed(1)}</div></td>
          <td style="font-size:12.5px;">${esc(p.freeTier)}</td>
          <td><span class="pill ${ndaBadgeClass(p.ndaLevel)}">${esc(p.ndaLabel || "Проверить")}</span></td>
          <td style="font-size:12.5px;">${esc(p.tableBest)}</td>
          <td style="font-size:12.5px;color:var(--text-muted);">${esc(p.tableWeak)}</td>
        </tr>`;
      })
      .join("");

    const cardsHtml = providers
      .map((p) => {
        const isBest = activeFilter !== "all" && Array.isArray(p.bestFor) && p.bestFor.includes(activeFilter);
        const isDimmed = activeFilter !== "all" && !isBest;
        const reason = isBest && p.bestForReason ? p.bestForReason[activeFilter] : "";
        const r = p.ratings || { code: 0, architecture: 0, value: 0, nda: 0 };
        const bars = [
          { lbl: "Код / вайбкод", val: r.code },
          { lbl: "Архитектура", val: r.architecture },
          { lbl: "Цена и $0", val: r.value },
          { lbl: "NDA клиента", val: r.nda }
        ];
        return `
        <article class="rival-card ${isBest ? "is-recommended" : ""} ${isDimmed ? "is-dimmed" : ""}">
          <div>
            <div class="rival-head">
              <div>
                <div class="rival-company">${esc(p.company)} · ${esc(p.categoryTag || "")}</div>
                <h3>${esc(p.name)}</h3>
              </div>
              <span class="pill ${ndaBadgeClass(p.ndaLevel)}">${esc(p.ndaLabel || "")}</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="pill" style="background:var(--bg-soft);color:var(--text);">${esc(p.rankLabel || "")}</span>
              ${isBest ? `<span class="pill" style="background:var(--accent-bg);color:var(--accent);">Лучший выбор под фильтр</span>` : ""}
            </div>
            <p class="rival-tagline">${esc(p.tagline)}</p>
          </div>

          ${reason ? `<div class="rival-reason-box"><strong>Почему подходит сюда:</strong> ${esc(reason)}</div>` : ""}

          <div class="rating-bars-mini">
            ${bars
              .map(
                (b) => `
              <div class="rating-bar-line">
                <span>${esc(b.lbl)}</span>
                <div class="rating-bar-track"><div class="rating-bar-fill" style="width:${Math.min(100, (b.val || 0) * 10)}%"></div></div>
                <strong>${(b.val || 0).toFixed(1)}</strong>
              </div>`
              )
              .join("")}
          </div>

          <div class="rival-meta-list">
            <div><strong>Модели:</strong> ${esc(p.models)}</div>
            <div><strong>Бесплатно:</strong> ${esc(p.freeTier)}</div>
            <div><strong>Подписка:</strong> ${esc(p.paidPlan)}</div>
            <div><strong>API:</strong> ${esc(p.apiPrice)}</div>
            <div><strong>Лицензия и NDA:</strong> ${esc(p.licenseAndNda)}</div>
          </div>

          <div class="rival-lists">
            <div>
              <strong style="color:var(--success);">Где силён:</strong>
              <ul>${(p.pros || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
            <div>
              <strong style="color:var(--danger);">Честные минусы:</strong>
              <ul>${(p.cons || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
          </div>

          <div style="padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px;">
            <span style="color:var(--text-muted);">${esc(p.googleEquivalent)}</span>
            ${p.toolId && toolById[p.toolId] ? `<button class="btn btn-sm btn-outline" type="button" data-open-tool="${esc(p.toolId)}">Открыть в каталоге →</button>` : ""}
          </div>
        </article>`;
      })
      .join("");

    const combosHtml = (RIVALS.combos || [])
      .map(
        (c) => `
      <article class="combo-card">
        <h4>${esc(c.title)}</h4>
        <div class="combo-audience">${esc(c.audience)}</div>
        <div class="combo-stack">${esc(c.stack)}</div>
        <p style="margin:0;font-size:13.5px;color:var(--text-soft);">${esc(c.why)}</p>
      </article>`
      )
      .join("");

    document.getElementById("view-rivals").innerHTML = `
      ${sectionSubnavHtml("models", "rivals")}
      <section class="visual-banner-card">
        <div class="visual-banner-copy">
          <span class="hero-kicker">Объективный рейтинг · Обновлено декабрь 2026</span>
          <h2>Объективное сравнение 10 ИИ-моделей и платформ</h2>
          <p>Честная оценка: кто сильнее по коду, где реально бесплатно (DeepSeek, Qwen, Ollama, OpenRouter), а что нельзя брать под NDA.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <button class="btn btn-primary" type="button" data-go-view="quest">Пройти квест по моделям →</button>
            <button class="btn btn-outline" type="button" data-go-view="matrix">Калькулятор цен API</button>
          </div>
        </div>
        <div class="visual-banner-media">
          <img src="assets/models-landscape.jpg" alt="Экосистема облачных и локальных ИИ-моделей 2026" loading="lazy" />
        </div>
      </section>

      <div class="cat-pills-row">${filterBtnsHtml}</div>
      <div class="rivals-banner">${esc(bannerText)}</div>

      ${renderModelsScatterSvg(providers, activeFilter)}

      <div class="panel">
        <h3>Сводный рейтинг: кто реально сильнее (отсортировано по силе для разработки)</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Платформа и роль</th>
                <th>Код (1–10)</th>
                <th>Бесплатный доступ</th>
                <th>Лицензия / NDA</th>
                <th>В чём сильнее всех</th>
                <th>Главный минус</th>
              </tr>
            </thead>
            <tbody>${summaryRowsHtml}</tbody>
          </table>
        </div>
      </div>

      <h3 class="section-title-sm">Подробные карточки по всем 10 платформам</h3>
      <p class="section-sub-sm">Нажмите фильтр сверху, чтобы выделить победителей под вашу задачу или бюджет.</p>
      <div class="rivals-grid">${cardsHtml}</div>

      <h3 class="section-title-sm">3 проверенные связки под разный бюджет</h3>
      <p class="section-sub-sm">Необязательно платить за всё — комбинируйте сильные стороны каждой платформы.</p>
      <div class="combos-grid">${combosHtml}</div>

      ${nextStepBannerHtml("Следующий шаг маршрута · 3 из 5", "Подготовить SPEC.md, смету клиенту и юридическую базу", "Заберите 4 готовых шаблона, посчитайте маржу заказа и проверьте лицензии/NDA.", "vibecoding", "Перейти к «3. Проекты и продажа» →")}
    `;

    document.querySelectorAll("[data-rival-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rivalFilter = btn.dataset.rivalFilter;
        renderRivalsView();
      });
    });
  }

  ctx.registerView("rivals", renderRivalsView);
})();
