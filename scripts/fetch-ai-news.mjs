// Автоматический парсер новостей ИИ для VibeCode Studio (Node.js 20+, без внешних зависимостей)
// Запускается ежедневно вечером через GitHub Actions (.github/workflows/daily-ai-news.yml)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_FILE = path.join(ROOT, "data", "live-news.js");

const AI_KEYWORD_RE =
  /(^|\W)(ai|llm|gpt|chatgpt|openai|claude|anthropic|gemini|deepmind|antigravity|deepseek|qwen|kimi|grok|xai|ollama|hugging\s?face|diffusers|webgpu|openrouter|manus|midjourney|flux|sora|veo|imagen|banana|agent|rag|mcp)(\W|$)|нейросет|искусственн\w+ интеллект|ии-|вайбкод|чат-бот|модел\w+ ии/i;

const FEEDS = [
  { name: "Google AI Blog", url: "https://blog.google/technology/ai/rss/", scope: "google", lang: "en", maxItems: 5 },
  { name: "Google DeepMind", url: "https://deepmind.google/blog/rss.xml", scope: "google", lang: "en", maxItems: 4 },
  { name: "OpenAI News", url: "https://openai.com/news/rss.xml", scope: "rivals", lang: "en", maxItems: 5 },
  { name: "Hugging Face Blog", url: "https://huggingface.co/blog/feed.xml", scope: "rivals", lang: "en", maxItems: 5 },
  { name: "Ollama Releases", url: "https://github.com/ollama/ollama/releases.atom", scope: "rivals", lang: "en", maxItems: 3 },
  { name: "Anthropic / Claude", url: "https://news.google.com/rss/search?q=Anthropic+OR+Claude+AI+release+when:7d&hl=en-US&gl=US&ceid=US:en", scope: "rivals", lang: "en", maxItems: 4 },
  { name: "Alibaba Qwen Blog", url: "https://qwenlm.github.io/blog/index.xml", scope: "china", lang: "en", maxItems: 4 },
  { name: "Alibaba Qwen News", url: "https://news.google.com/rss/search?q=Alibaba+Qwen+AI+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "china", lang: "en", maxItems: 4 },
  { name: "DeepSeek", url: "https://news.google.com/rss/search?q=DeepSeek+AI+model+OR+release+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "china", lang: "en", maxItems: 5 },
  { name: "Kimi / GLM / MiniMax", url: "https://news.google.com/rss/search?q=(Moonshot+Kimi)+OR+(Zhipu+GLM)+OR+(MiniMax+AI)+OR+(ByteDance+Seed)+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "china", lang: "en", maxItems: 5 },
  { name: "xAI / Grok", url: "https://news.google.com/rss/search?q=xAI+Grok+AI+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "rivals", lang: "en", maxItems: 4 },
  { name: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/", scope: "rivals", lang: "en", maxItems: 4 },
  { name: "The Verge AI", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", scope: "rivals", lang: "en", maxItems: 4 },
  { name: "Habr AI (RU)", url: "https://habr.com/ru/rss/hubs/artificial_intelligence/articles/?fl=ru", scope: "rivals", lang: "ru", maxItems: 5 },
  { name: "Tproger (RU)", url: "https://tproger.ru/feed/", scope: "rivals", lang: "ru", filterAi: true, maxItems: 5 }
];

function decodeEntities(str) {
  return String(str || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function stripHtml(str) {
  return decodeEntities(str)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripUrls(str) {
  return String(str || "").replace(/https?:\/\/\S+/gi, "").replace(/\s+/g, " ").trim();
}

async function translateToRu(text) {
  const clean = String(text || "").trim();
  if (!clean) return "";
  // Уже преимущественно на русском или короткая версия вроде "v0.40.23" — не переводим
  const cyr = (clean.match(/[а-яё]/gi) || []).length;
  const lat = (clean.match(/[a-z]/gi) || []).length;
  if ((cyr > lat && cyr >= 8) || lat < 4) return clean;

  // 1) MyMemory API (50k символов/день бесплатно при передаче de=)
  try {
    const mmUrl =
      "https://api.mymemory.translated.net/get?q=" +
      encodeURIComponent(clean.slice(0, 450)) +
      "&langpair=en|ru&de=vibecode-studio@users.noreply.github.com";
    const res = await fetch(mmUrl, {
      headers: { "User-Agent": "VibeCodeStudio-NewsBot/1.0" },
      signal: AbortSignal.timeout(10000)
    });
    if (res.ok) {
      const data = await res.json();
      const tr = data && data.responseData && data.responseData.translatedText;
      if (tr && !/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(tr)) {
        return decodeEntities(tr).replace(/\s+/g, " ").trim();
      }
    }
  } catch {
    // fallback below
  }

  // 2) Резервный переводчик (Google GTX)
  try {
    const url =
      "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ru&dt=t&q=" +
      encodeURIComponent(clean.slice(0, 450));
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(8000)
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const translated = data[0]
          .map((part) => (Array.isArray(part) && part[0] ? part[0] : ""))
          .join("")
          .replace(/\s+/g, " ")
          .trim();
        if (translated) return translated;
      }
    }
  } catch {
    // fallback to original
  }
  return clean;
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = block.match(re);
  return m ? m[1].trim() : "";
}

function extractAtomLink(block) {
  const m = block.match(/<link[^>]+href=["']([^"']+)["'][^>]*>/i);
  return m ? decodeEntities(m[1]).trim() : "";
}

function parseFeedXml(xml, feed) {
  const items = [];
  const isAtom = /<feed[\s>]/i.test(xml) && /<entry[\s>]/i.test(xml);
  const blockRe = isAtom ? /<entry\b[\s\S]*?<\/entry>/gi : /<item\b[\s\S]*?<\/item>/gi;
  const blocks = xml.match(blockRe) || [];

  for (const block of blocks) {
    const title = stripHtml(extractTag(block, "title"));
    const url = isAtom
      ? extractAtomLink(block) || stripHtml(extractTag(block, "id"))
      : stripHtml(extractTag(block, "link")) || stripHtml(extractTag(block, "guid"));
    const rawDate =
      extractTag(block, "pubDate") ||
      extractTag(block, "published") ||
      extractTag(block, "updated") ||
      extractTag(block, "dc:date");
    const rawDesc =
      extractTag(block, "description") ||
      extractTag(block, "summary") ||
      extractTag(block, "content:encoded") ||
      extractTag(block, "content");

    if (!title || !url || !/^https?:\/\//i.test(url)) continue;

    let summary = stripUrls(stripHtml(rawDesc));
    if (summary.length > 220) summary = summary.slice(0, 217).replace(/\s+\S*$/, "") + "…";

    if (feed.filterAi && !AI_KEYWORD_RE.test(`${title} ${summary}`)) continue;

    const dt = rawDate ? new Date(stripHtml(rawDate)) : null;
    const validDate = dt && !Number.isNaN(dt.getTime()) ? dt : new Date();
    const isoDate = validDate.toISOString().slice(0, 10);

    const textForScope = `${feed.name} ${title}`.toLowerCase();
    const isChina =
      feed.scope === "china" || /\b(qwen|alibaba|deepseek|kimi|moonshot|zhipu|glm|minimax|bytedance|doubao|baidu|ernie|hunyuan)\b/i.test(textForScope);
    const scope =
      feed.scope === "google" || /\b(google|gemini|deepmind|antigravity|vertex|nano banana|stitch|gemma)\b/i.test(textForScope)
        ? "google"
        : isChina
        ? "china"
        : "rivals";

    items.push({
      date: isoDate,
      ts: validDate.getTime(),
      source: feed.name,
      lang: feed.lang,
      scope,
      title,
      summary,
      url
    });

    if (items.length >= (feed.maxItems || 6)) break;
  }
  return items;
}

async function fetchOne(feed) {
  try {
    const res = await fetch(feed.url, {
      headers: {
        "User-Agent": "VibeCodeStudio-NewsBot/1.0 (+https://tsurevd.github.io/vibecode-studio/)",
        Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8"
      },
      signal: AbortSignal.timeout(12000)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const parsed = parseFeedXml(xml, feed);
    console.log(`[OK]   ${feed.name.padEnd(20)} -> ${parsed.length} items`);
    return { ok: true, name: feed.name, items: parsed };
  } catch (err) {
    console.warn(`[WARN] ${feed.name.padEnd(20)} -> ${err.message}`);
    return { ok: false, name: feed.name, items: [] };
  }
}

async function main() {
  const results = await Promise.all(FEEDS.map(fetchOne));
  const okSources = results.filter((r) => r.ok && r.items.length > 0).map((r) => r.name);
  const all = results.flatMap((r) => r.items);

  // Deduplicate by URL and normalized title
  const seen = new Set();
  const deduped = [];
  for (const item of all.sort((a, b) => b.ts - a.ts)) {
    const keyUrl = item.url.replace(/#.*$/, "").replace(/\/+$/, "").toLowerCase();
    const keyTitle = item.title.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, "").slice(0, 60);
    if (seen.has(keyUrl) || (keyTitle.length > 12 && seen.has(keyTitle))) continue;
    seen.add(keyUrl);
    if (keyTitle.length > 12) seen.add(keyTitle);
    deduped.push({
      date: item.date,
      source: item.source,
      lang: item.lang,
      scope: item.scope,
      title: item.title,
      summary: item.summary,
      url: item.url
    });
  }

  const sliced = deduped.slice(0, 48);

  // Переводим англоязычные заголовки и описания на русский небольшими пачками
  const finalItems = [];
  const BATCH = 6;
  for (let i = 0; i < sliced.length; i += BATCH) {
    const chunk = sliced.slice(i, i + BATCH);
    const translatedChunk = await Promise.all(
      chunk.map(async (item) => {
        // Убираем хвост вида " - TechCrunch" из Google News
        const rawTitle = item.title.replace(/\s+-\s+[^-]{2,40}$/, "").trim();
        let rawSummary = item.summary;
        // Если описание совпадает с заголовком (как часто бывает в Google News RSS) — не дублируем
        if (rawSummary && rawSummary.toLowerCase().startsWith(rawTitle.toLowerCase().slice(0, 35))) {
          rawSummary = "";
        }
        const [ruTitle, ruSummary] =
          item.lang === "ru"
            ? [rawTitle, rawSummary]
            : await Promise.all([translateToRu(rawTitle), rawSummary ? translateToRu(rawSummary) : Promise.resolve("")]);

        return {
          date: item.date,
          source: item.source,
          lang: "ru",
          origLang: item.lang,
          scope: item.scope,
          title: ruTitle,
          summary: ruSummary
        };
      })
    );
    finalItems.push(...translatedChunk);
  }

  // Финальная дедупликация после перевода (исключаем одинаковые русские заголовки из разных источников)
  const seenRu = new Set();
  const uniqueFinal = [];
  for (const it of finalItems) {
    const norm = it.title.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, "").slice(0, 48);
    if (norm.length > 10 && seenRu.has(norm)) continue;
    if (norm.length > 10) seenRu.add(norm);
    uniqueFinal.push(it);
  }

  const nowIso = new Date().toISOString();
  const payload = {
    updatedAt: nowIso,
    updatedDate: nowIso.slice(0, 10),
    activeSources: okSources,
    totalCount: uniqueFinal.length,
    items: uniqueFinal
  };

  const out =
    "// Автоматически сгенерировано и переведено на русский GitHub Actions (scripts/fetch-ai-news.mjs)\n" +
    "window.AI_LIVE_NEWS = " +
    JSON.stringify(payload, null, 2) +
    ";\n";

  fs.writeFileSync(OUT_FILE, out, "utf8");
  console.log(`\nSaved ${uniqueFinal.length} unique RU items (without links) from ${okSources.length}/${FEEDS.length} sources to ${OUT_FILE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
