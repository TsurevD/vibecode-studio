// Экран «Обновления и автолента ИИ»: ежедневный GitHub Actions парсер + кураторский дайджест
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { META, RIVALS, state, esc, toolChip, sectionSubnavHtml } = ctx;
  let updatesMode = "live"; // "live" | "curated"
  let liveFilter = "all"; // "all" | "ru" | "google" | "en"

  function formatSyncTime(iso) {
    if (!iso) return "ожидается запуск";
    try {
      const d = new Date(iso);
      return d.toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch {
      return String(iso).slice(0, 16);
    }
  }

  function renderLiveSection() {
    const live = window.AI_LIVE_NEWS || { updatedAt: "", activeSources: [], items: [] };
    const allItems = live.items || [];
    const ruCount = allItems.filter((x) => x.lang === "ru").length;
    const googleCount = allItems.filter((x) => x.scope === "google").length;
    const chinaCount = allItems.filter((x) => x.scope === "china").length;
    const enCount = allItems.filter((x) => x.lang !== "ru").length;

    const filtered = allItems.filter((x) => {
      if (liveFilter === "ru") return x.lang === "ru";
      if (liveFilter === "google") return x.scope === "google";
      if (liveFilter === "china") return x.scope === "china";
      if (liveFilter === "en") return x.lang !== "ru";
      return true;
    });

    const filterBtns = [
      { id: "all", label: `Все источники (${allItems.length})` },
      { id: "ru", label: `На русском · Habr / Tproger (${ruCount})` },
      { id: "china", label: `Китайские ИИ · Qwen / DeepSeek / Kimi (${chinaCount})` },
      { id: "google", label: `Google / DeepMind (${googleCount})` },
      { id: "en", label: `США и мир (${enCount})` }
    ]
      .map(
        (b) => `<button class="cat-filter-btn ${liveFilter === b.id ? "active" : ""}" type="button" data-live-filter="${b.id}">${esc(b.label)}</button>`
      )
      .join("");

    const cardsHtml = filtered.length
      ? filtered
          .map(
            (item) => `
          <article class="live-news-card">
            <div class="live-news-meta">
              <span class="pill" style="background:var(--accent-bg);color:var(--accent);">${esc(item.source)}</span>
              <span class="live-news-lang">${item.lang === "ru" ? "RU" : "EN"}</span>
              <span class="live-news-date">${esc(item.date)}</span>
            </div>
            <h4><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a></h4>
            ${item.summary ? `<p>${esc(item.summary)}</p>` : ""}
            <div class="live-news-foot">
              <a class="btn btn-sm btn-outline" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">Открыть источник ↗</a>
            </div>
          </article>`
          )
          .join("")
      : `<div class="panel">Пока нет новостей под этот фильтр.</div>`;

    return `
      <div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
        <div>
          <strong style="font-size:15px;">Автопарсер GitHub Actions работает каждый вечер (~19:00)</strong>
          <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
            Последний сбор: <strong>${esc(formatSyncTime(live.updatedAt))}</strong> · Источников: <strong>${(live.activeSources || []).length}</strong> (Google, OpenAI, Claude, Alibaba Qwen, DeepSeek, Kimi/GLM/MiniMax, xAI Grok, Hugging Face, Ollama, Habr, Tproger, TechCrunch, The Verge)
          </div>
        </div>
        <span class="pill" style="background:var(--success-bg);color:var(--success);">Автообновление активно</span>
      </div>
      <div class="cat-pills-row">${filterBtns}</div>
      <div class="live-news-grid">${cardsHtml}</div>
    `;
  }

  function renderCuratedSection() {
    const sevColors = { CRITICAL: "#b91c1c", HIGH: "#b45309", MEDIUM: "#1d4ed8" };
    const digest = RIVALS.twoWeekDigest || [];
    const scope = state.updatesScope || "all";
    const filteredDigest = scope === "all" ? digest : digest.filter((d) => d.scope === scope);
    const googleCount = digest.filter((d) => d.scope === "google").length;
    const rivalsCount = digest.filter((d) => d.scope === "rivals").length;

    const digestBtns = [
      { id: "all", label: `Все разборы (${digest.length})` },
      { id: "google", label: `Google-платформы (${googleCount})` },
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

    return `
      <div class="cat-pills-row">${digestBtns}</div>
      ${digestHtml}
      <details class="details-box" style="margin-top:18px;">
        <summary>
          <span>Показать архив ранних изменений и отключений (${META.updatesFeed.length} записей)</span>
          <span style="font-size:12.5px;color:var(--text-muted);">Развернуть ↓</span>
        </summary>
        <div style="margin-top:16px;">${archiveHtml}</div>
      </details>
    `;
  }

  function renderUpdatesView() {
    const liveCount = ((window.AI_LIVE_NEWS && window.AI_LIVE_NEWS.items) || []).length;
    const curatedCount = (RIVALS.twoWeekDigest || []).length;

    document.getElementById("view-updates").innerHTML = `
      ${sectionSubnavHtml("google", "updates")}
      <div class="section-header">
        <div>
          <h2>Новости и обновления мира ИИ (актуально на ${esc(RIVALS.lastUpdated || "2026-12-16")})</h2>
          <p>Ежедневная автолента из 10 официальных RSS/Atom-источников + кураторский разбор важных релизов и отключений</p>
        </div>
      </div>

      <div class="workspace-tabs" role="tablist" aria-label="Режим ленты новостей">
        <button class="workspace-tab ${updatesMode === "live" ? "active" : ""}" type="button" data-upd-mode="live">Автолента ИИ каждый вечер (${liveCount})</button>
        <button class="workspace-tab ${updatesMode === "curated" ? "active" : ""}" type="button" data-upd-mode="curated">Кураторский дайджест с выводами (${curatedCount})</button>
      </div>

      ${updatesMode === "live" ? renderLiveSection() : renderCuratedSection()}
    `;

    document.querySelectorAll("[data-upd-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        updatesMode = btn.dataset.updMode;
        renderUpdatesView();
      });
    });

    document.querySelectorAll("[data-live-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        liveFilter = btn.dataset.liveFilter;
        renderUpdatesView();
      });
    });

    document.querySelectorAll("[data-update-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.updatesScope = btn.dataset.updateScope;
        renderUpdatesView();
      });
    });
  }

  ctx.registerView("updates", renderUpdatesView);
})();
