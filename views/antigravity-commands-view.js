// Экран «Команды Antigravity»: все slash-команды чата, CLI agy и флаги запуска с примерами
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { AGY_COMMANDS, state, esc, copyText, ndaBadgeClass, nextStepBannerHtml } = ctx;

  function renderAgyCommandsView() {
    const groups = AGY_COMMANDS.groups || [];
    const activeGroup = state.agyGroup || "all";
    const query = (state.agySearch || "").trim().toLowerCase();

    const situationsHtml = (AGY_COMMANDS.quickSituations || [])
      .map(
        (s) => `
      <article class="starter-card">
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:4px;">${esc(s.situation)}</div>
          <h4 class="agy-cmd-code">${esc(s.commands)}</h4>
          <p>${esc(s.why)}</p>
        </div>
      </article>`
      )
      .join("");

    const modelsHtml = (AGY_COMMANDS.modelsGuide || [])
      .map(
        (m) => `
      <article class="starter-card">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
            <strong style="font-size:15px;">${esc(m.name)}</strong>
            <span class="pill ${ndaBadgeClass(m.badgeLevel)}">${esc(m.badge)}</span>
          </div>
          <div style="font-size:12px;font-weight:600;color:var(--accent);margin-bottom:4px;">${esc(m.role)}</div>
          <p>${esc(m.whenToUse)}</p>
        </div>
      </article>`
      )
      .join("");

    const filtered = (AGY_COMMANDS.items || []).filter((item) => {
      if (activeGroup !== "all" && item.group !== activeGroup) return false;
      if (!query) return true;
      const hay = [
        item.command,
        item.subcommands || "",
        item.what,
        item.whenToUse,
        item.example
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(query);
    });

    const groupBtnsHtml = groups
      .map(
        (g) => `<button class="cat-filter-btn ${activeGroup === g.id ? "active" : ""}" type="button" data-agy-group="${esc(g.id)}">${esc(g.label)}</button>`
      )
      .join("");

    const cardsHtml = filtered.length
      ? filtered
          .map(
            (item) => `
          <article class="agy-cmd-card">
            <div>
              <div class="agy-cmd-top">
                <code class="agy-cmd-title">${esc(item.command)}</code>
                <span class="pill ${ndaBadgeClass(item.costLevel)}">${esc(item.costBadge)}</span>
              </div>
              ${item.subcommands ? `<div style="font-size:12px;color:var(--text-muted);margin:6px 0 8px;">Подкоманды: <code>${esc(item.subcommands)}</code></div>` : ""}
              <p style="margin:8px 0 6px;font-size:13.5px;"><strong>Что делает:</strong> ${esc(item.what)}</p>
              <p style="margin:0 0 10px;font-size:13.5px;color:var(--text-soft);"><strong>Когда применять:</strong> ${esc(item.whenToUse)}</p>
            </div>
            <div class="snippet-box" style="margin-top:0;">
              <div class="snippet-head">
                <span>Пример запуска</span>
                <button class="btn btn-sm" type="button" data-copy-agy="${esc(item.id)}">Скопировать</button>
              </div>
              <pre>${esc(item.example)}</pre>
            </div>
          </article>`
          )
          .join("")
      : `<div class="panel">По запросу «${esc(state.agySearch)}» команды не найдены. Нажмите «Все команды (38)» или очистите поиск.</div>`;

    document.getElementById("view-agy-commands").innerHTML = `
      <div class="section-header">
        <div>
          <h2>Команды Antigravity (чат + терминал <code>agy</code>)</h2>
          <p>Справочник всех 38 команд с проверкой по живому <code>agy --help</code>: что делает каждая команда, когда её нажимать и как не сжечь квоту</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-outline" type="button" data-open-tool="google-antigravity">Карточка Antigravity</button>
          <button class="btn btn-outline" type="button" data-go-view="vibecoding">Шаблоны вайбкодинга →</button>
        </div>
      </div>

      <h3 class="section-title-sm">1. Быстрая шпаргалка: какую команду нажать прямо сейчас</h3>
      <p class="section-sub-sm">6 типовых сценариев повседневной работы в Antigravity IDE и терминале.</p>
      <div class="agy-situations-grid">${situationsHtml}</div>

      <h3 class="section-title-sm">2. Модели в меню Antigravity: какую и когда выбирать</h3>
      <p class="section-sub-sm">9 моделей из выпадающего списка + уровни рассуждения: <code>Medium</code> для обычных правок, <code>High / Extra High</code> для архитектуры и сложных багов.</p>
      <div class="agy-situations-grid">${modelsHtml}</div>

      <h3 class="section-title-sm">3. Полный справочник команд (${filtered.length} из ${(AGY_COMMANDS.items || []).length})</h3>
      <div class="cat-pills-row" style="margin-top:10px;">${groupBtnsHtml}</div>

      <div class="filter-bar">
        <div class="filter-field">
          <label for="agy-search">Поиск команды или задачи</label>
          <input id="agy-search" type="search" placeholder="/plan, mcp, sandbox, тесты, квота..." value="${esc(state.agySearch)}" />
        </div>
      </div>

      <div class="agy-cmd-grid">${cardsHtml}</div>

      ${nextStepBannerHtml("Следующий шаг маршрута · 5 из 5", "Проверить хостинг, сервисы Google и свежие отключения", "Откройте каталог 43 инструментов Google, граф взаимосвязей и радар обновлений за 2 недели.", "catalog", "Перейти к «5. Экосистема Google» →")}
    `;

    document.querySelectorAll("[data-agy-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.agyGroup = btn.dataset.agyGroup;
        renderAgyCommandsView();
      });
    });

    const searchInp = document.getElementById("agy-search");
    if (searchInp) {
      searchInp.addEventListener("input", (e) => {
        state.agySearch = e.target.value;
        renderAgyCommandsView();
        const nextInp = document.getElementById("agy-search");
        if (nextInp) {
          nextInp.focus();
          nextInp.setSelectionRange(nextInp.value.length, nextInp.value.length);
        }
      });
    }

    document.querySelectorAll("[data-copy-agy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = (AGY_COMMANDS.items || []).find((x) => x.id === btn.dataset.copyAgy);
        if (item) copyText(item.example, `Скопировано: ${item.command}`);
      });
    });
  }

  ctx.registerView("agy-commands", renderAgyCommandsView);
})();
