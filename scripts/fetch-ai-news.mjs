// Автоматический парсер и переводчик ПОЛНЫХ статей про ИИ (с картинками и подзаголовками)
// Запускается ежедневно вечером через GitHub Actions (.github/workflows/daily-ai-news.yml)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_FILE = path.join(ROOT, "data", "live-news.js");

const STRICT_AI_RE =
  /(^|\W)(ai|artificial intelligence|llm|llms|gpt|chatgpt|openai|claude|anthropic|gemini|deepmind|antigravity|deepseek|qwen|kimi|moonshot|zhipu|glm|minimax|grok|xai|ollama|hugging\s?face|diffusers|webgpu|openrouter|manus|midjourney|flux|sora|veo|imagen|nano banana|stitch|gemma|llama|mistral|codex|copilot|mcp|rag|vllm|transformer|diffusion|neural|machine learning|deep learning|vibe.?cod\w*)(\W|$)|нейросет|искусственн\w+\s+интеллект|\bии\b|больш\w+\s+языков\w+\s+модел|вайбкод|ии-агент|генеративн\w+\s+ии|машинн\w+\s+обучен/i;

const NOISE_RE =
  /\b(1с|1c|битрикс|бухгалтер|ипотека|криптобирж|тариф\w* мобильн|iphone case|смартфон\w* скидк)\b/i;

const FEEDS = [
  { name: "Google AI Blog", url: "https://blog.google/technology/ai/rss/", scope: "google", lang: "en", maxItems: 3 },
  { name: "Google DeepMind", url: "https://deepmind.google/blog/rss.xml", scope: "google", lang: "en", maxItems: 3 },
  { name: "OpenAI News", url: "https://openai.com/news/rss.xml", scope: "rivals", lang: "en", maxItems: 3 },
  { name: "Hugging Face Blog", url: "https://huggingface.co/blog/feed.xml", scope: "rivals", lang: "en", maxItems: 3 },
  { name: "Ollama Releases", url: "https://github.com/ollama/ollama/releases.atom", scope: "rivals", lang: "en", maxItems: 2 },
  { name: "Anthropic / Claude", url: "https://news.google.com/rss/search?q=Anthropic+OR+Claude+AI+model+when:7d&hl=en-US&gl=US&ceid=US:en", scope: "rivals", lang: "en", maxItems: 2 },
  { name: "Alibaba Qwen Blog", url: "https://qwenlm.github.io/blog/index.xml", scope: "china", lang: "en", maxItems: 3 },
  { name: "Alibaba Qwen News", url: "https://news.google.com/rss/search?q=Alibaba+Qwen+AI+model+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "china", lang: "en", maxItems: 2 },
  { name: "DeepSeek", url: "https://news.google.com/rss/search?q=DeepSeek+AI+model+OR+release+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "china", lang: "en", maxItems: 2 },
  { name: "Kimi / GLM / MiniMax", url: "https://news.google.com/rss/search?q=(Moonshot+Kimi)+OR+(Zhipu+GLM)+OR+(MiniMax+AI)+OR+(ByteDance+Seed)+AI+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "china", lang: "en", maxItems: 2 },
  { name: "xAI / Grok", url: "https://news.google.com/rss/search?q=xAI+Grok+AI+model+when:14d&hl=en-US&gl=US&ceid=US:en", scope: "rivals", lang: "en", maxItems: 2 },
  { name: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/", scope: "rivals", lang: "en", maxItems: 3 },
  { name: "The Verge AI", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", scope: "rivals", lang: "en", maxItems: 3 },
  { name: "Habr AI (RU)", url: "https://habr.com/ru/rss/hubs/artificial_intelligence/articles/?fl=ru", scope: "rivals", lang: "ru", maxItems: 4 },
  { name: "Tproger (RU)", url: "https://tproger.ru/feed/", scope: "rivals", lang: "ru", maxItems: 4 }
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

function resolveImgUrl(src, baseUrl) {
  if (!src) return "";
  const clean = decodeEntities(src).trim();
  if (!clean || clean.startsWith("data:")) return "";
  if (/(avatar|gravatar|icon|logo|badge|pixel|tracker|emoji|1x1|spacer|doubleclick|googlesyndication)/i.test(clean)) return "";
  if (/\.svg(\?|$)/i.test(clean)) return "";
  try {
    const u = new URL(clean, baseUrl || undefined);
    if (u.protocol !== "https:" && u.protocol !== "http:") return "";
    return u.href;
  } catch {
    return "";
  }
}

function extractAttr(tag, attr) {
  const re = new RegExp(`\\b${attr}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i");
  const m = tag.match(re);
  return m ? decodeEntities(m[1] ?? m[2] ?? "").trim() : "";
}

function htmlToBlocks(html, baseUrl) {
  const cleaned = decodeEntities(html)
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<nav\b[\s\S]*?<\/nav>/gi, " ")
    .replace(/<header\b[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer\b[\s\S]*?<\/footer>/gi, " ")
    .replace(/<aside\b[\s\S]*?<\/aside>/gi, " ")
    .replace(/<form\b[\s\S]*?<\/form>/gi, " ");

  const tokenRe = /<(h2|h3|p|li|blockquote)\b[^>]*>[\s\S]*?<\/\1>|<img\b[^>]*>/gi;
  const tokens = cleaned.match(tokenRe) || [];
  const blocks = [];
  const seenText = new Set();
  const seenImg = new Set();

  for (const tok of tokens) {
    if (/^<img\b/i.test(tok)) {
      const rawSrc = extractAttr(tok, "src") || extractAttr(tok, "data-src") || extractAttr(tok, "data-original");
      const src = resolveImgUrl(rawSrc, baseUrl);
      const width = Number(extractAttr(tok, "width") || 0);
      if (!src || (width > 0 && width < 140) || seenImg.has(src)) continue;
      seenImg.add(src);
      const alt = stripUrls(extractAttr(tok, "alt"));
      blocks.push({ type: "img", src, alt });
    } else {
      const tag = (tok.match(/^<(\w+)/i) || [])[1]?.toLowerCase() || "p";
      const text = stripUrls(stripHtml(tok));
      if (!text) continue;
      if ((tag === "h2" || tag === "h3") && (text.length < 4 || text.length > 180)) continue;
      if ((tag === "p" || tag === "li" || tag === "blockquote") && text.length < 28) continue;
      if (/^(cookie|subscribe|sign up|read more|читать далее|подписаться|share this|advertisement|related|recommended|follow us|all rights reserved|terms of service|privacy policy)/i.test(text)) {
        continue;
      }
      const norm = text.toLowerCase().slice(0, 50);
      if (seenText.has(norm)) continue;
      seenText.add(norm);
      blocks.push({ type: tag === "h2" || tag === "h3" ? "h2" : "p", text });
    }
    if (blocks.length >= 34) break;
  }

  return blocks;
}

async function fetchFullArticle(url) {
  if (!url || /news\.google\.com/i.test(url)) return { coverImage: "", blocks: [] };
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml"
      },
      signal: AbortSignal.timeout(9000)
    });
    if (!res.ok) return { coverImage: "", blocks: [] };
    const html = await res.text();

    let coverImage = "";
    const ogMatch =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) ||
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i);
    if (ogMatch) coverImage = resolveImgUrl(ogMatch[1], url);

    const articleMatch = html.match(/<article\b[\s\S]*?<\/article>/i) || html.match(/<main\b[\s\S]*?<\/main>/i);
    const scopeHtml = articleMatch ? articleMatch[0] : html;
    const blocks = htmlToBlocks(scopeHtml, url);

    if (!coverImage) {
      const firstImg = blocks.find((b) => b.type === "img");
      if (firstImg) coverImage = firstImg.src;
    }
    return { coverImage, blocks };
  } catch {
    return { coverImage: "", blocks: [] };
  }
}

async function translateChunkToRu(text) {
  const clean = String(text || "").trim();
  if (!clean) return "";
  const cyr = (clean.match(/[а-яё]/gi) || []).length;
  const lat = (clean.match(/[a-z]/gi) || []).length;
  if ((cyr > lat && cyr >= 8) || lat < 4) return clean;

  try {
    const mmUrl =
      "https://api.mymemory.translated.net/get?q=" +
      encodeURIComponent(clean) +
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
      encodeURIComponent(clean);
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
    // fallback to original
  }
  return clean;
}

// Переводим длинный абзац целиком, разбивая по границам предложений (ничего не обрывается!)
async function translateFullTextToRu(text) {
  const clean = String(text || "").trim();
  if (!clean) return "";
  if (clean.length <= 420) return translateChunkToRu(clean);

  const sentences = clean.split(/(?<=[.!?])\s+/);
  const chunks = [];
  let buf = "";
  for (const s of sentences) {
    if ((buf + " " + s).trim().length <= 420) {
      buf = (buf ? buf + " " : "") + s;
    } else {
      if (buf) chunks.push(buf);
      if (s.length <= 420) {
        buf = s;
      } else {
        for (let i = 0; i < s.length; i += 400) chunks.push(s.slice(i, i + 400));
        buf = "";
      }
    }
  }
  if (buf) chunks.push(buf);

  const translated = [];
  for (const ch of chunks) {
    translated.push(await translateChunkToRu(ch));
  }
  return translated.join(" ").replace(/\s+/g, " ").trim();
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

function extractFeedImage(block, baseUrl) {
  const m1 = block.match(/<(?:media:content|media:thumbnail|enclosure)\b[^>]+url=["']([^"']+)["'][^>]*>/i);
  if (m1) {
    const u = resolveImgUrl(m1[1], baseUrl);
    if (u) return u;
  }
  const m2 = block.match(/<img\b[^>]+src=["']([^"']+)["']/i);
  if (m2) {
    const u = resolveImgUrl(m2[1], baseUrl);
    if (u) return u;
  }
  return "";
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
    const feedBlocks = htmlToBlocks(rawContent, url);
    const feedImage = extractFeedImage(block, url) || (feedBlocks.find((b) => b.type === "img")?.src || "");
    let summary = stripUrls(stripHtml(extractTag(block, "description") || extractTag(block, "summary") || rawContent));
    if (summary.length > 220) summary = summary.slice(0, 217).replace(/\s+\S*$/, "") + "…";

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
      feedImage,
      feedBlocks,
      url
    });

    if (items.length >= (feed.maxItems || 3)) break;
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

  const sliced = deduped.slice(0, 24);
  const finalItems = [];
  const BATCH = 3;

  for (let i = 0; i < sliced.length; i += BATCH) {
    const chunk = sliced.slice(i, i + BATCH);
    const built = await Promise.all(
      chunk.map(async (item, idx) => {
        // Всегда догружаем полную страницу статьи (если в RSS только короткий тизер или нет картинок)
        let blocks = item.feedBlocks || [];
        let coverImage = item.feedImage || "";
        const feedTextBlocks = blocks.filter((b) => b.type === "p").length;

        if (feedTextBlocks < 6 || !coverImage) {
          const full = await fetchFullArticle(item.url);
          if (full.coverImage && !coverImage) coverImage = full.coverImage;
          if (full.blocks.length > blocks.length) blocks = full.blocks;
        }

        if (blocks.length === 0 && item.summary) {
          blocks = [{ type: "p", text: item.summary }];
        }

        // Убираем дубль обложки, если первая картинка внутри совпадает с coverImage
        if (coverImage && blocks.length && blocks[0].type === "img" && blocks[0].src === coverImage) {
          blocks = blocks.slice(1);
        }

        let ruTitle = item.title;
        let ruBlocks = blocks;

        if (item.lang !== "ru") {
          ruTitle = await translateFullTextToRu(item.title);
          const trBlocks = [];
          for (const b of blocks) {
            if (b.type === "img") {
              const altRu = b.alt ? await translateChunkToRu(b.alt) : "";
              trBlocks.push({ type: "img", src: b.src, alt: altRu });
            } else {
              const tr = await translateFullTextToRu(b.text);
              if (tr) trBlocks.push({ type: b.type, text: tr });
            }
          }
          ruBlocks = trBlocks;
        }

        const firstP = ruBlocks.find((b) => b.type === "p");
        const ruSummary = firstP
          ? firstP.text.length > 210
            ? firstP.text.slice(0, 207).replace(/\s+\S*$/, "") + "…"
            : firstP.text
          : item.summary;

        return {
          id: `news-${item.date}-${i + idx + 1}`,
          date: item.date,
          source: item.source,
          origLang: item.lang,
          scope: item.scope,
          title: ruTitle,
          summary: ruSummary,
          coverImage,
          blocks: ruBlocks,
          url: item.url
        };
      })
    );
    finalItems.push(...built);
  }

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
  const withImg = uniqueFinal.filter((x) => x.coverImage || (x.blocks || []).some((b) => b.type === "img")).length;
  console.log(`\nSaved ${uniqueFinal.length} full AI articles (${withImg} with images) from ${okSources.length}/${FEEDS.length} sources.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
