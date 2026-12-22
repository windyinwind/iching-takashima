import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { route } from "../src/pages.ts";
import worker from "../src/worker.ts";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const ORIGIN = "https://takashima-iching.com";
const INDEX_HTML = readFileSync(`${ROOT}/service/public/index.html`, "utf8");
const MOCK_ENV = {
  CANONICAL_HOST: "takashima-iching.com",
  ASSETS: {
    fetch: async () => new Response(INDEX_HTML, { headers: { "Content-Type": "text/html; charset=utf-8" } }),
  },
};
const MOCK_CTX = { waitUntil: () => {} };

let prevRewriter: unknown;
before(() => {
  prevRewriter = (globalThis as any).HTMLRewriter;
  (globalThis as any).HTMLRewriter = class {
    private handlers: { selector: string; handler: { element: (el: any) => void } }[] = [];
    on(selector: string, handler: { element: (el: any) => void }) { this.handlers.push({ selector, handler }); return this; }
    transform(res: Response) {
      return (async () => {
        let html = await res.text();
        for (const { selector, handler } of this.handlers) {
          if (selector === "head") {
            let extra = "";
            handler.element({ append: (s: string) => { extra += s; } });
            html = html.replace("</head>", extra + "</head>");
          } else if (selector === "title") {
            let inner = "";
            handler.element({ setInnerContent: (s: string) => { inner = s; } });
            html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${inner}</title>`);
          } else if (selector.startsWith("meta[")) {
            const m = /^meta\[(name|property)="([^"]+)"\]$/.exec(selector);
            if (m) {
              const re = new RegExp(`<meta\\b[^>]*\\b${m[1]}="${m[2]}"[^>]*>`, "i");
              html = html.replace(re, (tag) => {
                let cur = tag;
                handler.element({ setAttribute: (k: string, v: string) => { cur = cur.replace(new RegExp(`(\\s${k}=)"[^"]*"`), `$1"${v}"`); } });
                return cur;
              });
            }
          }
        }
        return new Response(html, { status: res.status, headers: res.headers });
      })();
    }
  };
});
after(() => { (globalThis as any).HTMLRewriter = prevRewriter; });

test("HEAD over http on canonical host returns 301 to https", async () => {
  const res = await worker.fetch(
    new Request("http://takashima-iching.com/en/hexagram/51-zhen/line-1", {
      method: "HEAD",
      headers: { "cf-visitor": '{"scheme":"http"}' },
    }),
    MOCK_ENV as any,
    MOCK_CTX,
  );
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("Location"), "https://takashima-iching.com/en/hexagram/51-zhen/line-1");
});

test("HTTPS responses include Strict-Transport-Security header", async () => {
  const res = await worker.fetch(new Request("https://takashima-iching.com/en/hexagram/39-jian"), MOCK_ENV as any, MOCK_CTX);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("Strict-Transport-Security") || "", /max-age=31536000/);
});

test("shared cast URLs emit dynamic hexagram OG tags without leaking seed", async () => {
  const pilesRes = await worker.fetch(new Request("https://takashima-iching.com/en/?piles=21,22,16"), MOCK_ENV as any, MOCK_CTX);
  assert.equal(pilesRes.status, 200);
  const pilesHtml = await pilesRes.text();
  assert.match(pilesHtml, /<meta property="og:image" content="https:\/\/takashima-iching\.com\/og\/4\.png">/);
  assert.match(pilesHtml, /<meta property="og:title" content="[^"]*Meng[^"]*">/);

  const seedRes = await worker.fetch(new Request("https://takashima-iching.com/en/?seed=secret+question"), MOCK_ENV as any, MOCK_CTX);
  assert.equal(seedRes.status, 200);
  const seedHtml = await seedRes.text();
  assert.doesNotMatch(seedHtml, /secret question/);
  assert.match(seedHtml, /<meta property="og:image" content="https:\/\/takashima-iching\.com\/og\/\d+\.png">/);
});

test("hexagramPage and linePage render page-cta and changed-preview across all 4 languages", () => {
  for (const lang of ["en", "zh", "hant", "ja"] as const) {
    const hexHtml = route(`/${lang}/hexagram/4-meng`, ORIGIN)!;
    assert.match(hexHtml, /class="page-cta"/);
    assert.match(hexHtml, /data-save-journal/);
    assert.ok(hexHtml.includes(`href="/${lang}/#cast"`));

    const lineHtml = route(`/${lang}/hexagram/4-meng/line-5`, ORIGIN)!;
    assert.match(lineHtml, /class="page-cta"/);
    assert.match(lineHtml, /class="changed-preview"/);
    assert.match(lineHtml, /data-save-journal/);
  }
});

test("explore.js gates scroll_depth against bots and handles journal saves", () => {
  const explore = readFileSync(`${ROOT}/service/public/explore.js`, "utf8");
  assert.match(explore, /navigator\.webdriver/);
  assert.match(explore, /visibilityState !== "visible"/);
  assert.match(explore, /iching_journal_v1/);
});

test("app.js implements iching_journal_v1 without sending note text to analytics", () => {
  const app = readFileSync(`${ROOT}/service/public/app.js`, "utf8");
  assert.match(app, /iching_journal_v1/);
  assert.match(app, /track\("journal_saved"/);
  const journalTrack = app.match(/track\("journal_saved",\s*\{[^}]*\}\)/g) || [];
  assert.ok(journalTrack.length >= 1);
  for (const call of journalTrack) {
    assert.doesNotMatch(call, /\bnote\b|\bquery\b/);
  }
});

test("pages load GA4 gtag.js directly without GTM and scripts dispatch via gtag", async () => {
  const hexHtml = route("/en/hexagram/4-meng", ORIGIN)!;
  assert.match(hexHtml, /https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-J1JRVQT2LY/);
  assert.doesNotMatch(hexHtml, /GTM-PK39VX5W/);

  const landingRes = await worker.fetch(new Request("https://takashima-iching.com/en/"), MOCK_ENV as any, MOCK_CTX);
  const landingHtml = await landingRes.text();
  assert.match(landingHtml, /https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-J1JRVQT2LY/);
  assert.doesNotMatch(landingHtml, /GTM-PK39VX5W/);

  for (const file of ["app.js", "explore.js"]) {
    const src = readFileSync(`${ROOT}/service/public/${file}`, "utf8");
    assert.match(src, /window\.gtag\("event", event, params\)/);
  }
});

test("AdSense script loads only on editorial pages while meta verification stays everywhere", async () => {
  for (const p of ["/en/learn/takashima-donsho", "/en/hexagram/4-meng", "/en/trigram/qian"]) {
    const html = route(p, ORIGIN)!;
    assert.match(html, /name="google-adsense-account" content="ca-pub-2386768377934520"/);
    assert.match(html, /pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/);
  }
  for (const p of ["/en/hexagrams", "/en/trigrams", "/en/privacy", "/en/contact", "/en/hexagram/4-meng/line-5"]) {
    const html = route(p, ORIGIN)!;
    assert.match(html, /name="google-adsense-account" content="ca-pub-2386768377934520"/);
    assert.doesNotMatch(html, /adsbygoogle\.js/);
  }
  const landingRes = await worker.fetch(new Request("https://takashima-iching.com/en/"), MOCK_ENV as any, MOCK_CTX);
  const landingHtml = await landingRes.text();
  assert.match(landingHtml, /name="google-adsense-account" content="ca-pub-2386768377934520"/);
  assert.doesNotMatch(landingHtml, /adsbygoogle\.js/);
});

test("en/ja pages do not embed raw Chinese tk-zh blocks and hexagramPage omits templated FAQ", () => {
  for (const p of ["/en/hexagram/27-yi", "/ja/hexagram/27-yi", "/en/hexagram/27-yi/line-1", "/ja/hexagram/27-yi/line-1"]) {
    const html = route(p, ORIGIN)!;
    assert.doesNotMatch(html, /class="tk-zh"/);
    assert.doesNotMatch(html, /class="faq"/);
  }
});

test("new study guides render substantial original content in all 4 languages", () => {
  for (const slug of ["takashima-donsho", "yarrow-vs-coins", "ten-wings", "common-mistakes"]) {
    for (const lang of ["en", "zh", "hant", "ja"] as const) {
      const html = route(`/${lang}/learn/${slug}`, ORIGIN)!;
      assert.ok(html && html.length > 1500, `${lang}/learn/${slug} too short`);
      assert.match(html, /class="muted small article-meta"/);
    }
  }
});
