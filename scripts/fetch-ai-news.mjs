// Автоматический парсер и переводчик новостей ТОЛЬКО про ИИ для VibeCode Studio (Node.js 20+, без зависимостей)
// Запускается ежедневно вечером через GitHub Actions (.github/workflows/daily-ai-news.yml)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_FILE = path.join(ROOT, "data", "live-news.js");

// Строгий фильтр: пропускаем ТОЛЬКО статьи про ИИ, нейросети, LLM, агентов и AI-инструменты
const STRICT_AI_RE =
  /(^|\W)(ai|artificial intelligence|llm|llms|gpt|chatgpt|openai|claude|anthropic|gemini|deepmind|antigravity|deepseek|qwen|kimi|moonshot|zhipu|glm|minimax|grok|xai|ollama|hugging\s?face|diffusers|webgpu|openrouter|manus|midjourney|flux|sora|veo|imagen|nano banana|stitch|gemma|llama|mistral|codex|copilot|mcp|rag|vllm|transformer|diffusion|neural|machine learning|deep learning|vibe.?cod\w*)(\W|$)|нейросет|искусственн\w+\s+интеллект|\bии\b|больш\w+\s+языков\w+\s+модел|вайбкод|ии-агент|генеративн\w+\s+ии|машинн\w+\s+обучен/i;

// Отсекаем явный оффтоп (политика/финансы/железо без ИИ-фокуса, 1С-регистры, реклама и т.п.)
const NOISE_RE =
  /\b(1с|1c|битрикс|бухгалтер|ипотека|криптобирж|тариф\w* мобильн|iphone case|смартфон\w* скидк)\b/i;

const FEEDS = [
  { name: "Google AI Blog", url: "https://blog.google/technology/ai/rss/", scope: "google", lang: "en", maxItems: 5 },
  { name: "Google DeepMind", url: "https://deepmind.google/blog/rss.xml", scope: "google", lang: "en", maxItems: 4 },
  { name: "OpenAI News", url: "https://openai.com/news/rss.xml", scope: "rivals", lang: "en", maxItems: 5 },
  { name: "Hugging Face Blog", url: "https://huggingface.co/blog/feed.xml", scope: "rivals", lang: "en", maxItems: 5 },
  { name: "Ollama Releases", url: "https://github.com/ollama/ollama/releases.atom", scope: "rivals", lang: "en", maxItems: 3 },
  { name: "Anthropic / Claude", url: "https://news.google.com/rss/search?q=Anthropic+OR+Claude+AI+model+when:7d&hl=en-US&gl=US&ceid=US:en", scope: "rivals", lang: "en", maxItems: 4 },
  { name: "Alibaba Qwen Blog", url: "https://qwenlm.github.io/blog/index.xml", scope: "china", lang: "en", maxItems: 4 },
  { name: "Alibaba Qwen News", url: "https://news.google.com/rss/search?q=Alibaba+Qwen+AI+model+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "china", lang: "en", maxItems: 4 },
  { name: "DeepSeek", url: "https://news.google.com/rss/search?q=DeepSeek+AI+model+OR+release+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "china", lang: "en", maxItems: 4 },
  { name: "Kimi / GLM / MiniMax", url: "https://news.google.com/rss/search?q=(Moonshot+Kimi)+OR+(Zhipu+GLM)+OR+(MiniMax+AI)+OR+(ByteDance+Seed)+AI+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "china", lang: "en", maxItems: 4 },
  { name: "xAI / Grok", url: "https://news.google.com/rss/search?q=xAI+Grok+AI+model+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "rivals", lang: "en", maxItems: 4 },
  { name: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/", scope: "rivals", lang: "en", maxItems: 4 },
  { name: "The Verge AI", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", scope: "rivals", lang: "en", maxItems: 4 },
  { name: "Habr AI (RU)", url: "https://habr.com/ru/rss/hubs/artificial_intelligence/articles/?fl=ru", scope: "rivals", lang: "ru", maxItems: 5 },
  { name: "Tproger (RU)", url: "https://tproger.ru/feed/", scope: "rivals", lang: "ru", maxItems: 5 }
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
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripUrls(str) {
  return String(str || "")
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function htmlToParagraphs(html) {
  const cleaned = decodeEntities(html)
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<nav\b[\s\S]*?<\/nav>/gi, " ")
    .replace(/<header\b[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer\b[\s\S]*?<\/footer>/gi, " ")
    .replace(/<aside\b[\s\S]*?<\/aside>/gi, " ");

  const pMatches = cleaned.match(/<(p|li|h2|h3)\b[^>]*>[\s\S]*?<\/\1>/gi) || [];
  const rawList = pMatches.length
    ? pMatches.map((m) => stripUrls(stripHtml(m)))
    : stripUrls(stripHtml(cleaned)).split(/(?<=[.!?])\s+(?=[A-ZА-ЯЁ])/);

  const paras = [];
  for (const p of rawList) {
    const t = p.replace(/\s+/g, " ").trim();
    if (t.length < 45) continue;
    if (/^(cookie|subscribe|sign up|read more|читать далее|подписаться|share this)/i.test(t)) continue;
    if (paras.some((prev) => prev.slice(0, 40) === t.slice(0, 40))) continue;
    paras.push(t.length > 440 ? t.slice(0, 437).replace(/\s+\S*$/, "") + "…" : t);
    if (paras.length >= 6) break;
  }
  return paras;
}

async function fetchArticleParagraphs(url) {
  if (!url || /news\.google\.com|github\.com\/.*\/releases/i.test(url)) return [];
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; VibeCodeStudioBot/1.0)",
        Accept: "text/html,application/xhtml+xml"
      },
      signal: AbortSignal.timeout(7000)
    });
    if (!res.ok) return [];
    const html = await res.text();
    const articleMatch = html.match(/<article\b[\s\S]*?<\/article>/i) || html.match(/<main\b[\s\S]*?<\/main>/i);
    const scopeHtml = articleMatch ? articleMatch[0] : html;
    return htmlToParagraphs(scopeHtml);
  } catch {
    return [];
  }
}

async function translateToRu(text) {
  const clean = String(text || "").trim();
  if (!clean) return "";
  const cyr = (clean.match(/[а-яё]/gi) || []).length;
  const lat = (clean.match(/[a-z]/gi) || []).length;
  if ((cyr > lat && cyr >= 8) || lat < 4) return clean;

  try {
    const mmUrl =
      "https://api.mymemory.translated.net/get?q=" +
      encodeURIComponent(clean.slice(0, 460)) +
      "&langpair=en|ru&de=vibecode-studio@users.noreply.github.com";
    const res = await fetch(mmUrl, {
      headers: { "User-Agent": "VibeCodeStudio-NewsBot/1.0" },
      signal: AbortSignal.timeout(9000)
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

  try {
    const url =
      "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ru&dt=t&q=" +
      encodeURIComponent(clean.slice(0, 460));
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(7000)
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
    // keep clean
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
    const rawContent =
      extractTag(block, "content:encoded") ||
      extractTag(block, "content") ||
      extractTag(block, "description") ||
      extractTag(block, "summary");

    if (!title || !url || !/^https?:\/\//i.test(url)) continue;

    const cleanTitle = title.replace(/\s+-\s+[^-]{2,40}$/, "").trim();
    const feedParas = htmlToParagraphs(rawContent);
    let summary = stripUrls(stripHtml(extractTag(block, "description") || extractTag(block, "summary") || rawContent));
    if (summary.length > 220) summary = summary.slice(0, 217).replace(/\s+\S*$/, "") + "…";

    // Строгий фильтр ТОЛЬКО про ИИ (для всех лент!)
    const checkText = `${cleanTitle} ${summary}`;
    if (NOISE_RE.test(checkText)) continue;
    if (!STRICT_AI_RE.test(checkText) && feed.name !== "Ollama Releases") continue;

    const dt = rawDate ? new Date(stripHtml(rawDate)) : null;
    const validDate = dt && !Number.isNaN(dt.getTime()) ? dt : new Date();
    const isoDate = validDate.toISOString().slice(0, 10);

    const textForScope = `${feed.name} ${cleanTitle}`.toLowerCase();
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
      title: cleanTitle,
      summary,
      feedParas,
      url
    });

    if (items.length >= (feed.maxItems || 5)) break;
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
    console.log(`[OK]   ${feed.name.padEnd(20)} -> ${parsed.length} AI items`);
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

  const seen = new Set();
  const deduped = [];
  for (const item of all.sort((a, b) => b.ts - a.ts)) {
    const keyUrl = item.url.replace(/#.*$/, "").replace(/\/+$/, "").toLowerCase();
    const keyTitle = item.title.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, "").slice(0, 56);
    if (seen.has(keyUrl) || (keyTitle.length > 10 && seen.has(keyTitle))) continue;
    seen.add(keyUrl);
    if (keyTitle.length > 10) seen.add(keyTitle);
    deduped.push(item);
  }

  const sliced = deduped.slice(0, 36);
  const finalItems = [];
  const BATCH = 4;

  for (let i = 0; i < sliced.length; i += BATCH) {
    const chunk = sliced.slice(i, i + BATCH);
    const built = await Promise.all(
      chunk.map(async (item, idx) => {
        let paras = item.feedParas || [];
        if (paras.length < 2) {
          const fetched = await fetchArticleParagraphs(item.url);
          if (fetched.length > paras.length) paras = fetched;
        }
        if (paras.length === 0 && item.summary) {
          paras = [item.summary];
        }
        // Берем до 5 содержательных абзацев для комфортного чтения на всю страницу
        paras = paras.slice(0, 5);

        let ruTitle = item.title;
        let ruSummary = item.summary;
        let ruParas = paras;

        if (item.lang !== "ru") {
          ruTitle = await translateToRu(item.title);
          const translatedParas = [];
          for (const p of paras) {
            translatedParas.push(await translateToRu(p));
          }
          ruParas = translatedParas.filter(Boolean);
          ruSummary = ruParas[0]
            ? ruParas[0].length > 210
              ? ruParas[0].slice(0, 207).replace(/\s+\S*$/, "") + "…"
              : ruParas[0]
            : await translateToRu(item.summary);
        } else {
          if (ruSummary && ruSummary.toLowerCase().startsWith(ruTitle.toLowerCase().slice(0, 30))) {
            ruSummary = ruParas[0] || "";
          }
        }

        const id = `news-${item.date}-${i + idx + 1}`;
        return {
          id,
          date: item.date,
          source: item.source,
          origLang: item.lang,
          scope: item.scope,
          title: ruTitle,
          summary: ruSummary,
          paragraphs: ruParas,
          url: item.url
        };
      })
    );
    finalItems.push(...built);
  }

  // Дедупликация после перевода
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
  console.log(`\nSaved ${uniqueFinal.length} AI-only full-text RU articles from ${okSources.length}/${FEEDS.length} sources.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
