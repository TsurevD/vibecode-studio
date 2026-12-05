// Экран «Обновления (2 нед.)»: дайджест по Google-платформам и конкурентам + архив
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { META, RIVALS, state, esc, toolChip, sectionSubnavHtml } = ctx;

  function renderUpdatesView() {
    const sevColors = { CRITICAL: "#b91c1c", HIGH: "#b45309", MEDIUM: "#1d4ed8" };
    const digest = RIVALS.twoWeekDigest || [];
    const scope = state.updatesScope || "google";
    const filteredDigest = scope === "all" ? digest : digest.filter((d) => d.scope === scope);
    const googleCount = digest.filter((d) => d.scope === "google").length;
    const rivalsCount = digest.filter((d) => d.scope === "rivals").length;

    const digestBtns = [
      { id: "google", label: `Акцент: Google-платформы (${googleCount})` },
      { id: "all", label: `Все обновления за 2 недели (${digest.length})` },
      { id: "rivals", label: `Конкуренты и IDE (${rivalsCount})` }
    ]
      .map(
        (b) => `<button class="cat-filter-btn ${scope === b.id ? "active" : ""}" type="button" data-update-scope="${b.id}">${esc(b.label)}</button>`
      )
      .join("");

    const digestHtml = filteredDigest
      .map((u) => {
        const col = sevColors[u.severity] || "#1d4ed8";
        return `
        <article class="update-item" style="--sev-color:${col}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <div>
              <span class="pill" style="background:${col}1a;color:${col};border:1px solid ${col}44;">${esc(u.severity)}</span>
              <span class="pill" style="background:var(--bg-soft);color:var(--text);margin-left:6px;">${esc(u.platform)}</span>
              <span style="font-size:12.5px;color:var(--text-muted);margin-left:8px;">Дата: ${esc(u.date)}</span>
            </div>
          </div>
          <h3 style="margin:4px 0 6px;font-size:16.5px;">${esc(u.title)}</h3>
          <p style="margin:0 0 10px;font-size:13.5px;color:var(--text-soft);">${esc(u.summary)}</p>
          <div class="update-action-box"><strong>Что делать разработчику / вайбкодеру:</strong> ${esc(u.actionForBuilder)}</div>
          <div class="chips-wrap">${(u.toolIds || []).map(toolChip).join("")}</div>
        </article>`;
      })
      .join("");

    const archiveHtml = META.updatesFeed
      .map((u) => {
        const col = sevColors[u.severity] || "#1d4ed8";
        return `
        <article class="update-item" style="--sev-color:${col}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <div>
              <span class="pill" style="background:${col}1a;color:${col};border:1px solid ${col}44;">${esc(u.severity)}</span>
              <span style="font-size:12.5px;color:var(--text-muted);margin-left:8px;">Дата: ${esc(u.date)} · Источник: ${esc(u.source)}</span>
            </div>
          </div>
          <h3 style="margin:4px 0 6px;font-size:15.5px;">${esc(u.title)}</h3>
          <p style="margin:0 0 10px;font-size:13.5px;color:var(--text-soft);">${esc(u.summary)}</p>
          <div class="chips-wrap">${(u.toolIds || []).map(toolChip).join("")}</div>
        </article>`;
      })
      .join("");

    document.getElementById("view-updates").innerHTML = `
      ${sectionSubnavHtml("google", "updates")}
      <div class="section-header">
        <div>
          <h2>Обновления за последние 2 недели (21 ноя – 5 дек 2026)</h2>
          <p>Главный фокус на платформах Google (Flow, Gemini 4 / 2.5 Pro, Vertex AI, Antigravity, Firebase) + важные релизы конкурентов</p>
        </div>
      </div>

      <div class="cat-pills-row">${digestBtns}</div>
      ${digestHtml}

      <details class="details-box">
        <summary>
          <span>Показать полный архив изменений и отключений (${META.updatesFeed.length} записей)</span>
          <span style="font-size:12.5px;color:var(--text-muted);">Нажмите, чтобы развернуть</span>
        </summary>
        <div style="margin-top:16px;">${archiveHtml}</div>
      </details>
    `;

    document.querySelectorAll("[data-update-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.updatesScope = btn.dataset.updateScope;
        renderUpdatesView();
      });
    });
  }

  ctx.registerView("updates", renderUpdatesView);
})();
