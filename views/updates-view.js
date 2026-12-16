// Единый экран «Новости ИИ»: одна чистая лента на русском без дублей и ссылок (обновляется GitHub Actions)
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { esc, sectionSubnavHtml } = ctx;
  let liveFilter = "all"; // "all" | "china" | "google" | "en" | "ru"

  function formatSyncTime(iso) {
    if (!iso) return "ожидается запуск";
    try {
      const d = new Date(iso);
      return d.toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch {
      return String(iso).slice(0, 16);
    }
  }

  function renderUpdatesView() {
    const live = window.AI_LIVE_NEWS || { updatedAt: "", updatedDate: "", activeSources: [], items: [] };
    const allItems = live.items || [];
    const chinaCount = allItems.filter((x) => x.scope === "china").length;
    const googleCount = allItems.filter((x) => x.scope === "google").length;
    const ruCount = allItems.filter((x) => (x.origLang || x.lang) === "ru").length;
    const usWorldCount = allItems.filter((x) => x.scope !== "china" && x.scope !== "google" && (x.origLang || x.lang) !== "ru").length;

    const filtered = allItems.filter((x) => {
      if (liveFilter === "china") return x.scope === "china";
      if (liveFilter === "google") return x.scope === "google";
      if (liveFilter === "ru") return (x.origLang || x.lang) === "ru";
      if (liveFilter === "en") return x.scope !== "china" && x.scope !== "google" && (x.origLang || x.lang) !== "ru";
      return true;
    });

    const filterBtns = [
      { id: "all", label: `Все новости (${allItems.length})` },
      { id: "google", label: `Google / DeepMind (${googleCount})` },
      { id: "china", label: `Китайские ИИ · Qwen / DeepSeek / Kimi (${chinaCount})` },
      { id: "en", label: `OpenAI / Claude / Grok / HF (${usWorldCount})` },
      { id: "ru", label: `Habr / Tproger (${ruCount})` }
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
            <div>
              <div class="live-news-meta">
                <span class="pill" style="background:var(--accent-bg);color:var(--accent);">${esc(item.source)}</span>
                <span class="live-news-date">${esc(item.date)}</span>
              </div>
              <h4 style="margin-top:10px;">${esc(item.title)}</h4>
              ${item.summary ? `<p style="margin-top:8px;">${esc(item.summary)}</p>` : ""}
            </div>
          </article>`
          )
          .join("")
      : `<div class="panel">Пока нет новостей под этот фильтр.</div>`;

    document.getElementById("view-updates").innerHTML = `
      ${sectionSubnavHtml("google", "updates")}
      <div class="section-header">
        <div>
          <h2>Новости мира ИИ — единая лента на русском</h2>
          <p>Автоматический парсинг и перевод через GitHub Actions каждый вечер (~19:00) · Без дублей и внешних ссылок</p>
        </div>
      </div>

      <div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
        <div>
          <strong style="font-size:15px;">Последнее обновление: ${esc(formatSyncTime(live.updatedAt))}</strong>
          <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
            Активных источников: <strong>${(live.activeSources || []).length}</strong> (Google AI, DeepMind, OpenAI, Claude, Alibaba Qwen, DeepSeek, Kimi/GLM/MiniMax, xAI Grok, Hugging Face, Ollama, Habr, Tproger, TechCrunch, The Verge)
          </div>
        </div>
        <span class="pill" style="background:var(--success-bg);color:var(--success);">GitHub Actions · Авто</span>
      </div>

      <div class="cat-pills-row">${filterBtns}</div>
      <div class="live-news-grid">${cardsHtml}</div>
    `;

    document.querySelectorAll("[data-live-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        liveFilter = btn.dataset.liveFilter;
        renderUpdatesView();
      });
    });
  }

  ctx.registerView("updates", renderUpdatesView);
})();
