// Cloudflare Worker: pages for search engines, the casting app, the JSON API, the MCP server and static assets.
import * as engine from "./engine/index.ts";
import { mcp } from "./mcp.ts";
import { retryIn, apiTooMany, mcpTooMany } from "./guardrail.ts";
import { LANGS, type Lang, castLinks, crumbs, htmlLang, route, sitemap, W, GA4_HEAD, ADSENSE_META } from "./pages.ts";
import { infoLinks } from "./info.ts";
import { homeMaxAge, homePage } from "./home.ts";

type Env = { ASSETS: { fetch: (req: Request | string) => Promise<Response> }; CANONICAL_HOST?: string };

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type, Mcp-Session-Id, Mcp-Protocol-Version" };
const CAST_KEYS = ["seed", "piles", "numbers", "at", "variant"];

const json = (data: unknown, status = 200, cache = true) =>
  Response.json(data, {
    status,
    headers: { ...CORS, "Cache-Control": status === 200 && cache ? "public, max-age=86400" : "no-store" },
  });

const hstsHeader = (origin: string): Record<string, string> =>
  origin.startsWith("https://") && !origin.includes("localhost")
    ? { "Strict-Transport-Security": "max-age=31536000; includeSubDomains" }
    : {};

const html = (body: string, origin: string, extra: Record<string, string> = {}) =>
  new Response(body, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600", ...hstsHeader(origin), ...extra } });

const lang = (q: URLSearchParams): engine.Lang => {
  const l = q.get("lang");
  return l === "en" || l === "ja" || l === "hant" ? l : "zh";
};
const listParam = (q: URLSearchParams, k: string) => q.get(k)?.split(/[\s,]+/).filter(Boolean);

function api(path: string, q: URLSearchParams, origin: string): unknown {
  switch (path) {
    case "/api/guide":
      return engine.guide(lang(q));
    case "/api/chain": {
      const c = engine.chain({
        seed: q.get("seed") ?? undefined, piles: listParam(q, "piles"), numbers: listParam(q, "numbers"),
        at: q.get("at") ?? undefined, variant: q.get("variant") ?? "lueshi", lang: lang(q),
      });
      c.titles = {
        hexagram: engine.title(c.hexagram.number, lang(q)),
        changed: c.changed ? engine.title(c.changed.number, lang(q)) : null,
      };
      c.links = castLinks(lang(q), origin, c);
      return c;
    }
    case "/api/read":
      return engine.read(Number(q.get("n")), q.get("pos") || null, lang(q));
    case "/api/takashima":
      return engine.takashima(Number(q.get("n")), q.get("pos") || null, lang(q), q.get("all") === "1");
    case "/api/list":
      return engine.list(q.has("lang") ? lang(q) : undefined);
    case "/api/sources":
      return engine.sources(q.has("lang") ? lang(q) : undefined);
  }
  return undefined;
}

function preferredLang(req: Request): Lang {
  const al = (req.headers.get("Accept-Language") || "").toLowerCase();
  for (const raw of al.split(",")) {
    const tag = raw.split(";")[0].trim();
    if (/^zh-(hant|tw|hk|mo)\b/.test(tag)) return "hant";
    if (/^zh\b/.test(tag)) return "zh";
    if (/^ja\b/.test(tag)) return "ja";
    if (/^en\b/.test(tag)) return "en";
  }
  return "en";
}

const EXAMPLE: Record<Lang, string> = {
  en: "See a complete cast, step by step", zh: "先看一次完整的起卦示例", hant: "先看一次完整的起卦示例", ja: "まず完全な起卦の実例を見る",
};

const LANDING: Record<Lang, { title: string; description: string }> = {
  en: { title: "I Ching 2027 outlook, daily hexagram and casting · Takashima Method",
    description: "The I Ching for 2027 and for this month, a hexagram of the day, and a finder for all 64 hexagrams and 384 lines. Cast your own by Takashima Donshō's method. For reference." },
  zh: { title: "2027 年运势、今日一卦、在线起卦 · 周易 · 高岛略筮",
    description: "2027 丁未年与本月运势，每日一卦，六十四卦三百八十四爻速查。也可按高岛呑象略筮法亲手起一卦，每一步都看得见。供参考。" },
  hant: { title: "2027 年運勢、今日一卦、線上起卦 · 周易 · 高島略筮",
    description: "2027 丁未年與本月運勢，每日一卦，六十四卦三百八十四爻速查。也可按高島呑象略筮法親手起一卦，每一步都看得見。供參考。" },
  ja: { title: "2027年の運勢・今日の一卦・易占い · 易経 · 高島流略筮",
    description: "2027年（丁未）と今月の運勢、毎日替わる今日の一卦、六十四卦・三百八十四爻の早引き。高島呑象の略筮法で自分の卦も立てられます。参考としてどうぞ。" },
};

/** The home page and the casting app behind #cast. A URL that carries a cast opens straight in the app. */
async function landing(req: Request, env: Env, l: Lang, origin: string, noindex: boolean) {
  const page = await env.ASSETS.fetch(new Request(origin + "/index.html"));
  const g = engine.guide(l);
  const meta = LANDING[l];
  let ogTitle = meta.title;
  let ogDesc = meta.description;
  let ogImage = `${origin}/og/default.png`;
  if (noindex) {
    try {
      const q = new URL(req.url).searchParams;
      const c = engine.chain({
        seed: q.get("seed") ?? undefined, piles: listParam(q, "piles"), numbers: listParam(q, "numbers"),
        at: q.get("at") ?? undefined, variant: q.get("variant") ?? "lueshi", lang: l,
      });
      const hexTitle = engine.title(c.hexagram.number, l);
      const changedTitle = c.changed ? engine.title(c.changed.number, l) : null;
      const linePart = c.moving_position != null
        ? (l === "en" ? `Line ${c.moving_position + 1}` : l === "ja" ? `第${c.moving_position + 1}爻` : `第 ${c.moving_position + 1} 爻`)
        : "";
      const arrowPart = changedTitle ? ` → ${changedTitle}` : "";
      ogTitle = `${hexTitle}${linePart ? ` · ${linePart}` : ""}${arrowPart} · ${W[l].site}`;
      ogDesc = l === "en"
        ? `Shared I Ching reading: ${hexTitle}${linePart ? `, ${linePart}` : ""}${arrowPart}. See every step of the cast.`
        : l === "ja"
          ? `共有された易経の卦：${hexTitle}${linePart ? ` ${linePart}` : ""}${arrowPart}。起卦の手順をすべて表示。`
          : l === "hant"
            ? `分享的周易卦象：${hexTitle}${linePart ? ` ${linePart}` : ""}${arrowPart}。查看完整起卦步驟。`
            : `分享的周易卦象：${hexTitle}${linePart ? ` ${linePart}` : ""}${arrowPart}。查看完整起卦步骤。`;
      ogImage = `${origin}/og/${c.hexagram.number}.png`;
    } catch {
      // Invalid cast params fall back to the default landing metadata.
    }
  }
  const steps = g.prepare.map((s: any) =>
    `<li><strong>${escapeHtml(s.step)}</strong>${escapeHtml(s.say)}${s.quote ? `<blockquote class="quote"><span lang="${l === "en" ? "zh" : htmlLang(l)}">${escapeHtml(s.quote)}</span>${s.quote_en ? `<div>“${escapeHtml(s.quote_en)}”</div>` : ""}<cite>${escapeHtml(s.src)}</cite></blockquote>` : ""}</li>`).join("");
  // WebSite is what lets a search result show the site's name instead of the
  // bare domain. Only the landing pages carry it; the hexagram pages already
  // declare their own Article markup.
  const jsonld = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: W[l].site,
    url: `${origin}/${l}/`,
    inLanguage: htmlLang(l),
    description: meta.description,
  })}</script>`;
  const head = [
    GA4_HEAD,
    ADSENSE_META,
    `<link rel="canonical" href="${origin}/${l}/">`,
    ...LANGS.map((x) => `<link rel="alternate" hreflang="${htmlLang(x)}" href="${origin}/${x}/">`),
    `<link rel="alternate" hreflang="x-default" href="${origin}/en/">`,
    `<meta property="og:url" content="${origin}/${l}/">`,
    `<meta property="og:image" content="${ogImage}">`,
    `<meta name="twitter:image" content="${ogImage}">`,
    jsonld,
    // Before first paint, so /#cast never flashes the home page.
    noindex ? "" : `<script>if(/^#(cast|method)\\b/.test(location.hash))document.documentElement.classList.add("casting")</script>`,
    noindex ? `<meta name="robots" content="noindex, follow">` : "",
  ].join("");
  return new HTMLRewriter()
    .on("html", { element: (e) => { e.setAttribute("lang", htmlLang(l)); e.setAttribute("data-lang", l); if (noindex) e.setAttribute("class", "casting"); } })
    .on("title", { element: (e) => { e.setInnerContent(ogTitle); } })
    .on('meta[name="description"]', { element: (e) => e.setAttribute("content", ogDesc) })
    .on('meta[property="og:title"]', { element: (e) => e.setAttribute("content", ogTitle) })
    .on('meta[property="og:description"]', { element: (e) => e.setAttribute("content", ogDesc) })
    .on('meta[name="twitter:card"]', { element: (e) => e.setAttribute("content", "summary_large_image") })
    .on("head", { element: (e) => { e.append(head, { html: true }); } })
    .on("#prep-example", { element: (e) => { e.setInnerContent(EXAMPLE[l]); e.setAttribute("href", `/${l}/learn/worked-example`); } })
    .on("#prep-title", { element: (e) => { e.setInnerContent(g.title); } })
    .on("#prep-intro", { element: (e) => { e.setInnerContent(g.intro); } })
    .on("#prep-steps", { element: (e) => { e.setInnerContent(steps, { html: true }); } })
    .on("a.brand", { element: (e) => { e.setAttribute("href", `/${l}/`); } })
    .on("main", { element: (e) => {
      e.before(`${crumbs(l)}${noindex ? "" : homePage(l, EXAMPLE[l])}<div class="layout app">`, { html: true });
      e.after("</div>", { html: true });
    } })
    .on("footer", { element: (e) => { e.append(`<p class="small">${infoLinks(l)}</p>`, { html: true }); } })
    .on("body", { element: (e) => { e.append(`<script type="module" src="/explore.js"></script>${noindex ? "" : `<script type="module" src="/home.js"></script>`}`, { html: true }); } })
    .transform(new Response(page.body, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": noindex ? "no-store" : `public, max-age=${homeMaxAge()}`, ...hstsHeader(origin) } }));
}

const escapeHtml = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export default {
  async fetch(req: Request, env: Env, ctx: { waitUntil: (p: Promise<unknown>) => void }): Promise<Response> {
    const url = new URL(req.url);
    const path = url.pathname;
    // Pages move to the custom domain once CANONICAL_HOST is set; the API and MCP stay on every host so existing clients keep working.
    const home = env.CANONICAL_HOST;
    // http→https on the canonical host, keyed on the CF-Visitor scheme:
    // wrangler dev simulates the production host over plain http, so keying on
    // url.protocol alone would redirect-loop every local preview.
    const visitorScheme = /"scheme":"([a-z]+)"/.exec(req.headers.get("cf-visitor") ?? "")?.[1];
    const isHttp = visitorScheme !== undefined && visitorScheme !== "https";
    if (home && url.hostname !== "localhost" && (req.method === "GET" || req.method === "HEAD") && path !== "/mcp" && !path.startsWith("/api/") && (url.hostname !== home || isHttp))
      return Response.redirect(`https://${home}${path}${url.search}`, 301);
    const origin = home && url.hostname === home ? `https://${home}` : url.origin;
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...CORS, "Access-Control-Allow-Methods": "GET, POST, OPTIONS" } });
    const ip = req.headers.get("CF-Connecting-IP") ?? "unknown";
    if (path === "/mcp") {
      if (req.method === "POST") {
        const retry = retryIn(ip);
        if (retry !== null) return mcpTooMany(retry, CORS);
      }
      const res = await mcp(req, origin);
      for (const [k, v] of Object.entries(CORS)) res.headers.set(k, v);
      return res;
    }
    if (path.startsWith("/api/")) {
      if (req.method !== "GET") return json({ error: "Use GET." }, 405);
      const retry = retryIn(ip);
      if (retry !== null) return apiTooMany(lang(url.searchParams), retry, CORS);
      // The API is deterministic, so responses are cacheable: repeated identical
      // requests (scrapers included) are absorbed by the edge cache instead of the engine.
      const cache = caches.default;
      const key = new Request(url.toString());
      const hit = await cache.match(key);
      if (hit) {
        const h = new Response(hit.body, hit);
        h.headers.set("X-Cache", "HIT");
        return h;
      }
      try {
        const out = api(path, url.searchParams, origin);
        if (out === undefined) return json({ error: "Not found." }, 404);
        const res = json(out);
        ctx.waitUntil(cache.put(key, res.clone()));
        res.headers.set("X-Cache", "MISS");
        return res;
      } catch (e) {
        if (e instanceof engine.EngineError) return json({ error: e.message }, 400);
        throw e;
      }
    }
    if (path === "/sitemap.xml") return new Response(sitemap(origin), { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=86400" } });
    if (path === "/robots.txt") return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /mcp\nSitemap: ${origin}/sitemap.xml\n`, { headers: { "Content-Type": "text/plain" } });
    if (path === "/favicon.ico") return Response.redirect(`${origin}/favicon.svg`, 301);

    const hasCast = CAST_KEYS.some((k) => url.searchParams.has(k));
    if (path === "/" || path === "/index.html") {
      const rawQ = (url.searchParams.get("lang") || "").toLowerCase();
      const normQ = /^zh-(hant|tw|hk|mo)\b/.test(rawQ) ? "hant" : rawQ === "zh-hans" || rawQ === "zh-cn" ? "zh" : rawQ;
      const l = (normQ as Lang) || preferredLang(req);
      const target = LANGS.includes(l) ? l : "en";
      if (!hasCast) return Response.redirect(`${origin}/${target}/`, 302);
      return landing(req, env, target, origin, true);
    }
    const lm = /^\/(en|zh|hant|ja)\/?$/.exec(path);
    if (lm) {
      // Both forms rendered the same page, so Google saw two URLs for it; the
      // canonical already named the slashed one, so send the other there.
      if (!path.endsWith("/")) return Response.redirect(`${origin}${path}/${url.search}`, 301);
      return landing(req, env, lm[1] as Lang, origin, hasCast);
    }

    const page = route(path.replace(/\/$/, ""), origin);
    if (page) return html(page, origin);
    return env.ASSETS.fetch(req);
  },
};
