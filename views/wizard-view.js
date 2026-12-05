// Экран «Подбор под задачу» (wizard)
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { META, state, esc, copyText, toolChip, sectionSubnavHtml } = ctx;

  function renderWizardView() {
    const scenario = META.wizardScenarios.find((s) => s.id === state.wizardTaskId) || META.wizardScenarios[0];
    const rec = scenario.optionsByBudget[state.wizardBudget];
    const extraPrivacyWarnings = state.wizardPrivacy === "sensitive"
      ? [
          "Режим приватности (ПДн / NDA / Секреты): НЕ используйте Gemini API Free Tier и личные бесплатные чат-аккаунты — переключайтесь на Gemini API Paid Tier, Vertex AI (VPC) или локальную Gemma 4 через Ollama."
        ]
      : [];
    const allWarnings = extraPrivacyWarnings.concat(rec.warnings || []);

    document.getElementById("view-wizard").innerHTML = `
      ${sectionSubnavHtml("projects", "wizard")}
      <div class="section-header">
        <div>
          <h2>Что использовать для моей задачи?</h2>
          <p>Выберите цель, бюджет и уровень конфиденциальности данных — получите рекомендуемый стек и ссылку, которой можно поделиться</p>
        </div>
        <button id="btn-share-wizard" class="btn btn-primary" type="button">Поделиться стеком (ссылка)</button>
      </div>

      <div class="panel">
        <div class="wizard-controls">
          <div class="filter-field">
            <label for="w-task">1. Моя задача</label>
            <select id="w-task">
              ${META.wizardScenarios.map((s) => `<option value="${s.id}" ${s.id === state.wizardTaskId ? "selected" : ""}>${esc(s.title)}</option>`).join("")}
            </select>
          </div>
          <div class="filter-field">
            <label for="w-budget">2. Бюджет</label>
            <select id="w-budget">
              <option value="free" ${state.wizardBudget === "free" ? "selected" : ""}>Минимальный / Бесплатно ($0)</option>
              <option value="paid" ${state.wizardBudget === "paid" ? "selected" : ""}>Готов платить за масштаб / SLA</option>
            </select>
          </div>
          <div class="filter-field">
            <label for="w-privacy">3. Данные и приватность</label>
            <select id="w-privacy">
              <option value="public" ${state.wizardPrivacy === "public" ? "selected" : ""}>Публичные или тестовые данные</option>
              <option value="sensitive" ${state.wizardPrivacy === "sensitive" ? "selected" : ""}>Есть ПДн клиентов, NDA или коммерческая тайна</option>
            </select>
          </div>
        </div>
      </div>

      <div class="wizard-result">
        <h3 style="margin:0 0 6px;">${esc(scenario.title)}</h3>
        <p style="margin:0 0 14px;color:var(--text-muted);font-size:13.5px;">${esc(scenario.description)}</p>
        <h4 style="margin:0 0 8px;font-size:14px;">Рекомендуемые инструменты Google:</h4>
        <div class="chips-wrap" style="margin-bottom:14px;">${rec.stack.map(toolChip).join("")}</div>
        <p style="margin:0;font-size:14px;">${esc(rec.summary)}</p>
        <div class="alt-box"><strong>Где можно сэкономить (альтернатива):</strong> ${esc(rec.cheaperAlternative)}</div>
        ${allWarnings.length ? `<div class="warning-box"><strong>Важные ограничения и риски:</strong><ul style="margin:6px 0 0;padding-left:18px;">${allWarnings.map((w) => `<li>${esc(w)}</li>`).join("")}</ul></div>` : ""}
      </div>
    `;

    document.getElementById("w-task").addEventListener("change", (e) => { state.wizardTaskId = e.target.value; ctx.syncHashFromState(); renderWizardView(); });
    document.getElementById("w-budget").addEventListener("change", (e) => { state.wizardBudget = e.target.value; ctx.syncHashFromState(); renderWizardView(); });
    document.getElementById("w-privacy").addEventListener("change", (e) => { state.wizardPrivacy = e.target.value; ctx.syncHashFromState(); renderWizardView(); });
    document.getElementById("btn-share-wizard").addEventListener("click", () => {
      ctx.syncHashFromState();
      copyText(window.location.href, "Ссылка на подбор стека скопирована");
    });
  }

  ctx.registerView("wizard", renderWizardView);
})();
