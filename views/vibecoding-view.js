// Экран «Вайбкодинг клиентам»: боевые шаблоны, калькулятор сделки, топ-7 ловушек, качество и закон
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { RIVALS, TOOLKIT, state, esc, copyText, saveVibeChecks, sectionSubnavHtml, nextStepBannerHtml } = ctx;

  function fmtMoney(amount, currency) {
    const rounded = Math.round(amount / 10) * 10;
    const str = rounded.toLocaleString("ru-RU");
    return currency === "ILS" ? `₪${str}` : `$${str}`;
  }

  function computeDealMetrics() {
    const rateFx = TOOLKIT.usdToIlsRate || 3.28;
    const cur = state.dealCurrency === "USD" ? "USD" : "ILS";
    const mult = cur === "ILS" ? rateFx : 1;
    const preset = (TOOLKIT.dealPresets || []).find((p) => p.id === state.dealPresetId) || TOOLKIT.dealPresets[0];
    const stack = (TOOLKIT.aiStackCosts || []).find((s) => s.id === state.dealStackId) || TOOLKIT.aiStackCosts[0];
    const platform = (TOOLKIT.platforms || []).find((pl) => pl.id === state.dealPlatformId) || { feePct: 0, label: "Прямой клиент", note: "" };
    const hours = Math.max(1, Number(state.dealHours) || 1);
    const rate = Math.max(5, Number(state.dealRate) || 5);
    const labor = hours * rate;
    const aiCost = Math.round((stack ? stack.devCostUsd : 0) * mult);
    const basePrice = Math.round((labor + aiCost) / 10) * 10;
    const bufferedPrice = Math.round(((labor + aiCost) * 1.2) / 10) * 10;
    const feeFactor = 1 - (platform.feePct || 0) / 100;
    const marginMin = Math.max(0, Math.round(basePrice * feeFactor - aiCost));
    const marginMax = Math.max(0, Math.round(bufferedPrice * feeFactor - aiCost));
    const supportMonthly = state.dealIncludeSupport ? Math.max(Math.round(50 * mult), Math.round((bufferedPrice * 0.12) / 10) * 10) : 0;
    return { cur, mult, rateFx, preset, stack, platform, aiCost, basePrice, bufferedPrice, marginMin, marginMax, supportMonthly };
  }

  function dealResultsHtml() {
    const m = computeDealMetrics();
    const ranges = (m.preset && m.preset.marketRangesUsd) || { fiverr: [0, 0], upwork: [0, 0], israelDirect: [0, 0] };
    const fmtRange = (pair) => `${fmtMoney(pair[0] * m.mult, m.cur)} – ${fmtMoney(pair[1] * m.mult, m.cur)}`;
    return `
      <div class="deal-summary-grid">
        <div class="deal-metric">
          <div class="deal-label">Вилка цены для клиента</div>
          <div class="deal-value">${fmtMoney(m.basePrice, m.cur)} – ${fmtMoney(m.bufferedPrice, m.cur)}</div>
          <div class="deal-sub">Верхняя граница включает +20% буфер на правки и тесты</div>
        </div>
        <div class="deal-metric">
          <div class="deal-label">Расход на ИИ-стек</div>
          <div class="deal-value">${fmtMoney(m.aiCost, m.cur)}</div>
          <div class="deal-sub">${esc(m.stack ? m.stack.note : "")}</div>
        </div>
        <div class="deal-metric">
          <div class="deal-label">Чистыми на руки (после биржи ${m.platform.feePct}%)</div>
          <div class="deal-value" style="color:var(--success)">${fmtMoney(m.marginMin, m.cur)} – ${fmtMoney(m.marginMax, m.cur)}</div>
          <div class="deal-sub">До налогов · Инфра клиента: ${esc(m.preset ? m.preset.clientInfraMonthly : "")}</div>
        </div>
        <div class="deal-metric">
          <div class="deal-label">Поддержка / SLA после сдачи</div>
          <div class="deal-value">${m.supportMonthly ? `${fmtMoney(m.supportMonthly, m.cur)}/мес` : "Без поддержки"}</div>
          <div class="deal-sub">Хостинг, домен и Paid API оформляются на аккаунт клиента</div>
        </div>
      </div>

      <div class="table-wrap" style="margin-top:14px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Площадка / рынок</th>
              <th>Комиссия</th>
              <th>Реальная рыночная вилка (${m.cur === "ILS" ? "₪" : "$"})</th>
              <th>Комментарий</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Fiverr</strong></td>
              <td>20%</td>
              <td><strong>${fmtRange(ranges.fiverr)}</strong></td>
              <td style="font-size:12.5px;">Высокая конкуренция и демпинг — выгодно только на чётких фикс-пакетах.</td>
            </tr>
            <tr>
              <td><strong>Upwork</strong></td>
              <td>10–15%</td>
              <td><strong>${fmtRange(ranges.upwork)}</strong></td>
              <td style="font-size:12.5px;">Хороший спрос на кастомные боты, CRM, интеграции и долгосрочную поддержку.</td>
            </tr>
            <tr>
              <td><strong>Прямой рынок Израиля</strong></td>
              <td>0% (налоги)</td>
              <td><strong>${fmtRange(ranges.israelDirect)}</strong></td>
              <td style="font-size:12.5px;">Osek Patur: без НДС до ₪122 833/год; Osek Murshe: +18% НДС к чеку.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div style="margin-top:10px;font-size:13px;color:var(--text-soft);">
        <strong>Реальность по этому типу заказа:</strong> ${esc(m.preset ? m.preset.marketNote : "")} · <strong>Курс:</strong> $1 ≈ ₪${m.rateFx.toFixed(2)} (дек. 2026).
      </div>
    `;
  }

  function renderVibeCodingView() {
    const guide = RIVALS.vibeCodingGuide || {};
    const checklist = guide.qualityChecklist || [];
    const doneCount = checklist.filter((item) => state.vibeChecks.has(item.id)).length;

    const templates = TOOLKIT.templates || [];
    const activeTpl = templates.find((t) => t.id === state.activeTemplateId) || templates[0];
    const tplBtnsHtml = templates
      .map(
        (t) => `<button class="cat-filter-btn ${activeTpl && activeTpl.id === t.id ? "active" : ""}" type="button" data-tpl-id="${esc(t.id)}">${esc(t.fileName)}</button>`
      )
      .join("");

    const pitfallsHtml = (TOOLKIT.antiPatterns || [])
      .map(
        (ap) => `
      <article class="pitfall-card">
        <h4>${esc(ap.title)}</h4>
        <p style="margin:0 0 6px;font-size:13px;color:var(--danger);"><strong>Где ломается:</strong> ${esc(ap.symptom)}</p>
        <p style="margin:0;font-size:13px;color:var(--text-soft);"><strong>Как делает опытный разработчик:</strong> ${esc(ap.fix)}</p>
      </article>`
      )
      .join("");

    const rolesHtml = (guide.honestRanking || [])
      .map(
        (r) => `
      <article class="starter-card">
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:4px;">${esc(r.role)}</div>
          <h4>${esc(r.winner)}</h4>
          <p>${esc(r.summary)}</p>
        </div>
        <div class="starter-card-foot">
          <strong>${esc(r.score)}</strong>
          <button class="btn btn-sm btn-outline" type="button" data-go-view="rivals">Смотреть рейтинг 10 моделей →</button>
        </div>
      </article>`
      )
      .join("");

    const checksHtml = checklist
      .map((item) => {
        const checked = state.vibeChecks.has(item.id);
        return `
        <article class="checklist-item ${checked ? "is-done" : ""}">
          <label class="step-check-label">
            <input type="checkbox" data-vibe-check="${esc(item.id)}" ${checked ? "checked" : ""} />
            <span>${esc(item.title)}</span>
          </label>
          <p style="margin:6px 0 4px;font-size:13.5px;color:var(--text-muted);"><strong>Почему ломается без этого:</strong> ${esc(item.why)}</p>
          <p style="margin:0;font-size:13.5px;color:var(--text);"><strong>Как делать правильно:</strong> ${esc(item.how)}</p>
        </article>`;
      })
      .join("");

    const legalRowsHtml = (guide.legalRules || [])
      .map(
        (row) => `
      <tr>
        <td><strong>${esc(row.source)}</strong></td>
        <td>${esc(row.studyDemo)}</td>
        <td>${esc(row.clientSale)}</td>
        <td><strong>${esc(row.strictNda)}</strong></td>
        <td style="font-size:13px;">${esc(row.rule)}</td>
      </tr>`
      )
      .join("");

    const salesHtml = (guide.salesSteps || [])
      .map(
        (s) => `
      <div class="detail-block">
        <h4>${esc(s.step)}</h4>
        <p style="margin:0;font-size:13.5px;color:var(--text-soft);">${esc(s.detail)}</p>
      </div>`
      )
      .join("");

    const roadmapHtml = (guide.fourWeekRoadmap || [])
      .map(
        (w) => `
      <article class="combo-card">
        <h4>${esc(w.week)}</h4>
        <div class="combo-audience">${esc(w.focus)}</div>
        <p style="margin:0;font-size:13px;color:var(--text-soft);">${esc(w.tasks)}</p>
      </article>`
      )
      .join("");

    document.getElementById("view-vibecoding").innerHTML = `
      ${sectionSubnavHtml("projects", "vibecoding")}
      <section class="visual-banner-card">
        <div class="visual-banner-copy">
          <span class="hero-kicker">Коммерческая сдача · От SPEC до оплаты</span>
          <h2>Вайбкодинг клиентам: станок, экономика сделки и закон</h2>
          <p>Боевые шаблоны в репозиторий, расчёт маржи заказа в ₪ / $, топ-7 ловушек, чеклист качества и юридически чистая продажа.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <button class="btn btn-primary" type="button" data-go-view="quest">Проверить навыки в квесте</button>
            <button class="btn btn-outline" type="button" data-go-view="learn">4 трека практики →</button>
          </div>
        </div>
        <div class="visual-banner-media">
          <img src="assets/vibe-workflow.jpg" alt="Пайплайн коммерческого вайбкодинга от прототипа до деплоя" loading="lazy" />
        </div>
      </section>

      <div class="panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">1. Боевой набор шаблонов в 1 клик</h3>
            <p style="margin:4px 0 0;font-size:13.5px;color:var(--text-muted);">Скопируйте в проект перед началом работы — экономит часы правок и защищает от дыр.</p>
          </div>
          ${activeTpl ? `<button id="btn-copy-tpl" class="btn btn-primary btn-sm" type="button">Скопировать ${esc(activeTpl.fileName)}</button>` : ""}
        </div>
        <div class="cat-pills-row">${tplBtnsHtml}</div>
        ${
          activeTpl
            ? `<div class="snippet-box" style="margin-top:0;">
                <div class="snippet-head">
                  <span><strong>${esc(activeTpl.title)}</strong> — ${esc(activeTpl.whenToUse)}</span>
                </div>
                <pre class="template-code-pre">${esc(activeTpl.content)}</pre>
              </div>`
            : ""
        }
      </div>

      <div class="panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">2. Калькулятор сделки с клиентом (в ₪ / $ + реальные цены площадок)</h3>
            <p style="margin:4px 0 0;font-size:13.5px;color:var(--text-muted);">Считает цену, комиссию биржи, расход на ИИ и сразу сравнивает с реальным рынком Fiverr, Upwork и Израиля.</p>
          </div>
          <div class="subnav-pills" style="margin:0;">
            <button class="subnav-pill ${state.dealCurrency === "ILS" ? "active" : ""}" type="button" data-deal-cur="ILS">₪ Шекели (ILS)</button>
            <button class="subnav-pill ${state.dealCurrency === "USD" ? "active" : ""}" type="button" data-deal-cur="USD">$ Доллары (USD)</button>
          </div>
        </div>
        <div class="calc-grid">
          <div class="filter-field">
            <label for="d-preset">Тип проекта</label>
            <select id="d-preset">
              ${(TOOLKIT.dealPresets || []).map((p) => `<option value="${esc(p.id)}" ${p.id === state.dealPresetId ? "selected" : ""}>${esc(p.label)}</option>`).join("")}
            </select>
          </div>
          <div class="filter-field">
            <label for="d-platform">Где продаёте (комиссия)</label>
            <select id="d-platform">
              ${(TOOLKIT.platforms || []).map((pl) => `<option value="${esc(pl.id)}" ${pl.id === state.dealPlatformId ? "selected" : ""}>${esc(pl.label)}</option>`).join("")}
            </select>
          </div>
          <div class="filter-field">
            <label for="d-hours">Оценка часов (с тестами)</label>
            <input id="d-hours" type="number" min="4" max="500" step="1" value="${state.dealHours}" />
          </div>
          <div class="filter-field">
            <label for="d-rate">Ваша ставка (${state.dealCurrency === "ILS" ? "₪" : "$"} / час)</label>
            <input id="d-rate" type="number" min="10" max="1500" step="5" value="${state.dealRate}" />
          </div>
          <div class="filter-field">
            <label for="d-stack">Стек ИИ на разработку</label>
            <select id="d-stack">
              ${(TOOLKIT.aiStackCosts || []).map((s) => `<option value="${esc(s.id)}" ${s.id === state.dealStackId ? "selected" : ""}>${esc(s.label)}</option>`).join("")}
            </select>
          </div>
        </div>
        <label style="display:inline-flex;align-items:center;gap:8px;font-size:13.5px;margin-bottom:14px;cursor:pointer;">
          <input id="d-support" type="checkbox" ${state.dealIncludeSupport ? "checked" : ""} />
          Включить предложение ежемесячной поддержки (SLA + правки)
        </label>
        <div id="deal-results">${dealResultsHtml()}</div>
      </div>

      <h3 class="section-title-sm">3. Топ-7 ловушек, на которых горят в вайбкодинге</h3>
      <p class="section-sub-sm">Отличие инженера от новичка — умение заранее обойти эти 7 проблем.</p>
      <div class="pitfalls-grid">${pitfallsHtml}</div>

      <h3 class="section-title-sm">4. Кто реально сильнее из моделей — по ролям</h3>
      <p class="section-sub-sm">Не ищите «одну волшебную модель» — распределяйте роли по цене и качеству.</p>
      <div class="vibe-roles-grid">${rolesHtml}</div>

      <div class="panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <h3 style="margin:0;">5. Чеклист качества перед сдачей проекта клиенту (${doneCount} из ${checklist.length})</h3>
            <p style="margin:4px 0 0;font-size:13.5px;color:var(--text-muted);">Отмечайте пункты по мере проверки — прогресс сохраняется в браузере.</p>
          </div>
          ${doneCount > 0 ? `<button id="btn-reset-vibe" class="btn btn-sm btn-outline" type="button">Сбросить чеклист</button>` : ""}
        </div>
        ${checksHtml}
      </div>

      <div class="panel">
        <h3>6. Лицензии и приватность: что можно и нельзя продавать клиентам</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Источник / Тариф</th>
                <th>Учёба и демо</th>
                <th>Коммерческий проект</th>
                <th>Строгий NDA / ПДн</th>
                <th>Главное правило</th>
              </tr>
            </thead>
            <tbody>${legalRowsHtml}</tbody>
          </table>
        </div>
        <div class="legal-note">
          <strong>Важное уточнение:</strong> материал выше — практический чеклист разработчика, а не индивидуальная юридическая консультация. Для крупных контрактов и международных NDA обязательно согласуйте договор с юристом в вашей юрисдикции.
        </div>
      </div>

      <h3 class="section-title-sm">7. Пять правил законной продажи и 4-недельный план</h3>
      <p class="section-sub-sm">Как оформить права, аккаунты клиента и дойти до первых стабильных заказов.</p>
      <div class="modal-grid" style="margin-bottom:24px;">${salesHtml}</div>
      <div class="roadmap-grid">${roadmapHtml}</div>

      ${nextStepBannerHtml("Следующий шаг маршрута · 4 из 5", "Перейти к рабочему станку: модели и команды Antigravity", "Откройте шпаргалку по 9 моделям меню и всем 38 командам чата и CLI agy.", "agy-commands", "Перейти к «4. Antigravity» →")}
    `;

    document.querySelectorAll("[data-tpl-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTemplateId = btn.dataset.tplId;
        renderVibeCodingView();
      });
    });

    const copyTplBtn = document.getElementById("btn-copy-tpl");
    if (copyTplBtn && activeTpl) {
      copyTplBtn.addEventListener("click", () => copyText(activeTpl.content, `Скопирован шаблон ${activeTpl.fileName}`));
    }

    document.querySelectorAll("[data-deal-cur]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextCur = btn.dataset.dealCur;
        if (nextCur === state.dealCurrency) return;
        const fx = TOOLKIT.usdToIlsRate || 3.28;
        state.dealRate = nextCur === "ILS"
          ? Math.round((state.dealRate * fx) / 5) * 5
          : Math.max(10, Math.round((state.dealRate / fx) / 5) * 5);
        state.dealCurrency = nextCur;
        renderVibeCodingView();
      });
    });

    document.getElementById("d-platform").addEventListener("change", (e) => {
      state.dealPlatformId = e.target.value;
      document.getElementById("deal-results").innerHTML = dealResultsHtml();
    });

    document.getElementById("d-preset").addEventListener("change", (e) => {
      state.dealPresetId = e.target.value;
      const p = (TOOLKIT.dealPresets || []).find((x) => x.id === state.dealPresetId);
      if (p) {
        state.dealHours = p.defaultHours;
        const hInp = document.getElementById("d-hours");
        if (hInp) hInp.value = String(p.defaultHours);
      }
      document.getElementById("deal-results").innerHTML = dealResultsHtml();
    });

    document.getElementById("d-hours").addEventListener("input", (e) => {
      state.dealHours = Math.max(1, Number(e.target.value) || 1);
      document.getElementById("deal-results").innerHTML = dealResultsHtml();
    });

    document.getElementById("d-rate").addEventListener("input", (e) => {
      state.dealRate = Math.max(5, Number(e.target.value) || 5);
      document.getElementById("deal-results").innerHTML = dealResultsHtml();
    });

    document.getElementById("d-stack").addEventListener("change", (e) => {
      state.dealStackId = e.target.value;
      document.getElementById("deal-results").innerHTML = dealResultsHtml();
    });

    document.getElementById("d-support").addEventListener("change", (e) => {
      state.dealIncludeSupport = e.target.checked;
      document.getElementById("deal-results").innerHTML = dealResultsHtml();
    });

    document.querySelectorAll("[data-vibe-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.vibeCheck;
        if (cb.checked) state.vibeChecks.add(id);
        else state.vibeChecks.delete(id);
        saveVibeChecks(state.vibeChecks);
        renderVibeCodingView();
      });
    });

    const resetBtn = document.getElementById("btn-reset-vibe");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.vibeChecks.clear();
        saveVibeChecks(state.vibeChecks);
        renderVibeCodingView();
      });
    }
  }

  ctx.registerView("vibecoding", renderVibeCodingView);
})();
