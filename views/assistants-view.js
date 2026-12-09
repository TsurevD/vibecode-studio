// Экран «ChatGPT и Claude»: ключевые слова, что они дают, и фишки экономии ресурсов
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { state, esc, sectionSubnavHtml, nextStepBannerHtml } = ctx;
  let activePlatform = "chatgpt";
  let search = "";

  function renderAssistantsView() {
    const guide = window.ASSISTANTS_GUIDE;
    const root = document.getElementById("view-assistants");
    if (!guide || !root) return;

    const platform = guide.platforms.find((p) => p.id === activePlatform) || guide.platforms[0];
    const q = search.trim().toLowerCase();
    const keywords = platform.keywords.filter(
      (k) => !q || (k.term + " " + k.what + " " + k.tip).toLowerCase().includes(q)
    );

    const tabsHtml = guide.platforms
      .map(
        (p) => `<button class="workspace-tab ${p.id === platform.id ? "active" : ""}" type="button" data-asst-platform="${esc(p.id)}">${esc(p.name)} · ${p.keywords.length} функций</button>`
      )
      .join("");

    const keywordsHtml = keywords.length
      ? keywords
          .map(
            (k) => `
        <article class="asst-kw-card" style="--asst-accent:${platform.accent};">
          <div class="asst-kw-head">
            <code class="asst-kw-term">${esc(k.term)}</code>
            <span class="asst-kw-plan">${esc(k.plan)}</span>
          </div>
          <p class="asst-kw-what">${esc(k.what)}</p>
          <div class="asst-kw-tip"><strong>Как использовать:</strong> ${esc(k.tip)}</div>
        </article>`
          )
          .join("")
      : `<div class="panel">Ничего не найдено по запросу «${esc(search)}».</div>`;

    const savingsHtml = platform.savings
      .map(
        (s, i) => `
      <div class="asst-save-item">
        <span class="asst-save-num">${i + 1}</span>
        <div><strong>${esc(s.title)}</strong><p>${esc(s.detail)}</p></div>
      </div>`
      )
      .join("");

    const universalHtml = guide.universalSavings
      .map(
        (s) => `
      <div class="asst-save-item">
        <span class="asst-save-num">✓</span>
        <div><strong>${esc(s.title)}</strong><p>${esc(s.detail)}</p></div>
      </div>`
      )
      .join("");

    root.innerHTML = `
      ${sectionSubnavHtml("models", "assistants")}
      <div class="section-header">
        <div>
          <h2>ChatGPT и Claude: ключевые слова, что они дают и как экономить</h2>
          <p>Короткая шпаргалка по функциям, командам и тарифам + проверенные приёмы экономии лимитов и денег. Обновлено: ${esc(guide.lastUpdated)}.</p>
        </div>
      </div>

      <div class="workspace-tabs" role="tablist" aria-label="Выбор платформы">${tabsHtml}</div>

      <div class="panel" style="border-left:4px solid ${platform.accent};">
        <strong style="font-size:17px;">${esc(platform.name)}</strong>
        <span style="color:var(--text-muted);font-size:13px;"> · ${esc(platform.company)}</span>
        <p style="margin:6px 0 0;color:var(--text-soft);">${esc(platform.summary)}</p>
      </div>

      <div class="asst-layout">
        <section>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
            <h3 style="margin:0;font-size:18px;">Ключевые слова и функции (${keywords.length})</h3>
            <input id="asst-search" class="asst-search" type="search" placeholder="Поиск: Dots, Codex, Skills, MCP…" value="${esc(search)}" />
          </div>
          <div class="asst-kw-grid">${keywordsHtml}</div>
        </section>

        <aside class="asst-save-panel">
          <h3>Экономия ресурсов в ${esc(platform.name)}</h3>
          ${savingsHtml}
          <h3 style="margin-top:20px;">Общие правила для любого ИИ</h3>
          ${universalHtml}
        </aside>
      </div>

      ${nextStepBannerHtml("Посчитать точно", "Сравнить цены токенов в калькуляторе", "Подставьте свой объём запросов и посмотрите итоговую сумму в месяц.", "matrix", "Открыть калькулятор цен →")}
    `;

    root.querySelectorAll("[data-asst-platform]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePlatform = btn.dataset.asstPlatform;
        search = "";
        renderAssistantsView();
      });
    });

    const inp = document.getElementById("asst-search");
    if (inp) {
      inp.addEventListener("input", (e) => {
        search = e.target.value;
        renderAssistantsView();
        const el = document.getElementById("asst-search");
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      });
    }
  }

  ctx.registerView("assistants", renderAssistantsView);
})();
