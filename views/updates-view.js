// Единый экран «Новости ИИ»: лента + полноэкранное чтение каждой статьи внутри сайта, ссылка на оригинал только в конце
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { esc, sectionSubnavHtml } = ctx;
  let liveFilter = "all"; // "all" | "google" | "china" | "en" | "ru"
  let activeArticleId = null;

  function formatSyncTime(iso) {
    if (!iso) return "ожидается запуск";
    try {
      const d = new Date(iso);
      return d.toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch {
      return String(iso).slice(0, 16);
    }
  }

  function renderArticleReader(item, list) {
    const idx = list.findIndex((x) => x.id === item.id);
    const prevItem = idx > 0 ? list[idx - 1] : null;
    const nextItem = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
    const paras = Array.isArray(item.paragraphs) && item.paragraphs.length ? item.paragraphs : item.summary ? [item.summary] : [];

    return `
      ${sectionSubnavHtml("google", "updates")}
      <article class="article-reader">
        <div class="article-reader-topbar">
          <button class="btn btn-outline btn-sm" type="button" id="btn-article-back">← Назад ко всем новостям ИИ</button>
          <div class="article-reader-meta">
            <span class="pill" style="background:var(--accent-bg);color:var(--accent);">${esc(item.source)}</span>
            <span class="live-news-date">${esc(item.date)}</span>
          </div>
        </div>

        <header class="article-reader-header">
          <h2>${esc(item.title)}</h2>
        </header>

        <div class="article-reader-body">
          ${paras.map((p) => `<p>${esc(p)}</p>`).join("")}
        </div>

        <div class="article-reader-nav">
          <div>
            ${prevItem ? `<button class="btn btn-outline btn-sm" type="button" data-open-article="${esc(prevItem.id)}">← Предыдущая новость</button>` : ""}
          </div>
          <div>
            ${nextItem ? `<button class="btn btn-outline btn-sm" type="button" data-open-article="${esc(nextItem.id)}">Следующая новость →</button>` : ""}
          </div>
        </div>

        ${
          item.url
            ? `
          <footer class="article-reader-footer">
            <span>Оригинал публикации (${esc(item.source)}):</span>
            <a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">Открыть оригинал ↗</a>
          </footer>`
            : ""
        }
      </article>
    `;
  }

  function renderUpdatesView() {
    const root = document.getElementById("view-updates");
    if (!root) return;

    const live = window.AI_LIVE_NEWS || { updatedAt: "", updatedDate: "", activeSources: [], items: [] };
    const allItems = live.items || [];

    const filtered = allItems.filter((x) => {
      if (liveFilter === "china") return x.scope === "china";
      if (liveFilter === "google") return x.scope === "google";
      if (liveFilter === "ru") return (x.origLang || x.lang) === "ru";
      if (liveFilter === "en") return x.scope !== "china" && x.scope !== "google" && (x.origLang || x.lang) !== "ru";
      return true;
    });

    if (activeArticleId) {
      const found = allItems.find((x) => x.id === activeArticleId);
      if (found) {
        root.innerHTML = renderArticleReader(found, filtered.length ? filtered : allItems);
        const backBtn = document.getElementById("btn-article-back");
        if (backBtn) {
          backBtn.addEventListener("click", () => {
            activeArticleId = null;
            renderUpdatesView();
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        }
        root.querySelectorAll("[data-open-article]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeArticleId = btn.dataset.openArticle;
            renderUpdatesView();
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        });
        return;
      }
      activeArticleId = null;
    }

    const chinaCount = allItems.filter((x) => x.scope === "china").length;
    const googleCount = allItems.filter((x) => x.scope === "google").length;
    const ruCount = allItems.filter((x) => (x.origLang || x.lang) === "ru").length;
    const usWorldCount = allItems.filter((x) => x.scope !== "china" && x.scope !== "google" && (x.origLang || x.lang) !== "ru").length;

    const filterBtns = [
      { id: "all", label: `Все новости ИИ (${allItems.length})` },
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
          <article class="live-news-card is-clickable" data-open-article="${esc(item.id)}" role="button" tabindex="0">
            <div>
              <div class="live-news-meta">
                <span class="pill" style="background:var(--accent-bg);color:var(--accent);">${esc(item.source)}</span>
                <span class="live-news-date">${esc(item.date)}</span>
              </div>
              <h4 style="margin-top:10px;">${esc(item.title)}</h4>
              ${item.summary ? `<p style="margin-top:8px;">${esc(item.summary)}</p>` : ""}
            </div>
            <div class="live-news-foot">
              <span class="live-read-more">Развернуть статью полностью →</span>
            </div>
          </article>`
          )
          .join("")
      : `<div class="panel">Пока нет новостей под этот фильтр.</div>`;

    root.innerHTML = `
      ${sectionSubnavHtml("google", "updates")}
      <div class="section-header">
        <div>
          <h2>Новости мира ИИ — чтение внутри сайта на русском</h2>
          <p>Только новости про искусственный интеллект · Автосбор и перевод через GitHub Actions каждый вечер (~19:00)</p>
        </div>
      </div>

      <div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
        <div>
          <strong style="font-size:15px;">Последнее обновление: ${esc(formatSyncTime(live.updatedAt))}</strong>
          <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
            Источников: <strong>${(live.activeSources || []).length}</strong> · Нажмите на любую карточку, чтобы развернуть статью на всю страницу внутри сайта.
          </div>
        </div>
        <span class="pill" style="background:var(--success-bg);color:var(--success);">Только про ИИ · Авто</span>
      </div>

      <div class="cat-pills-row">${filterBtns}</div>
      <div class="live-news-grid">${cardsHtml}</div>
    `;

    root.querySelectorAll("[data-live-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        liveFilter = btn.dataset.liveFilter;
        renderUpdatesView();
      });
    });

    root.querySelectorAll("[data-open-article]").forEach((card) => {
      const open = () => {
        activeArticleId = card.dataset.openArticle;
        renderUpdatesView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  ctx.registerView("updates", renderUpdatesView);
})();
