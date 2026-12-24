import test from "node:test";
import assert from "node:assert/strict";
import { route, sitemap } from "../src/pages.ts";
import worker from "../src/worker.ts";

const ORIGIN = "https://takashima-iching.com";
const MOCK_ENV = {
  CANONICAL_HOST: "takashima-iching.com",
  ASSETS: { fetch: async () => new Response("<!doctype html><html><head><title></title><meta name=\"description\" content=\"\"></head><body><main><div id=\"prepare\"><h2 id=\"prep-title\"></h2><p id=\"prep-intro\"></p><ol id=\"prep-steps\"></ol></div></main><footer></footer></body></html>") },
};
const MOCK_CTX = { waitUntil: () => {} };

function extractJsonLd(html: string) {
  const m = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html);
  assert.ok(m, "expected application/ld+json script tag");
  return JSON.parse(m[1]);
}

test("linePage, trigramPage, learnPage, and index pages emit valid BreadcrumbList JSON-LD", () => {
  const samplePaths = [
    "/en/hexagram/15-qian/line-3",
    "/ja/hexagram/15-qian/line-3",
    "/zh/hexagram/11-tai/line-6",
    "/hant/hexagram/11-tai/line-6",
    "/en/trigram/qian",
    "/zh/learn/the-eight-trigrams",
    "/en/learn/lines-and-positions",
    "/en/hexagrams",
    "/ja/trigrams",
  ];
  for (const p of samplePaths) {
    const html = route(p, ORIGIN);
    assert.ok(html, `expected HTML for ${p}`);
    const ld = extractJsonLd(html);
    assert.equal(ld["@context"], "https://schema.org");
    assert.equal(ld.breadcrumb["@type"], "BreadcrumbList");
    assert.ok(ld.breadcrumb.itemListElement.length >= 1);
  }
});

test("GSC-targeted meta descriptions include query keywords", () => {
  const jaLine = route("/ja/hexagram/15-qian/line-3", ORIGIN)!;
  assert.match(jaLine, /<meta name="description" content="[^"]*第3爻[^"]*">/);

  const enPos = route("/en/learn/lines-and-positions", ORIGIN)!;
  assert.match(enPos, /<meta name="description" content="[^"]*Yin and yang line positions[^"]*">/);

  const zhTri = route("/zh/learn/the-eight-trigrams", ORIGIN)!;
  assert.match(zhTri, /<meta name="description" content="[^"]*周易八卦详解[^"]*">/);
});

test("canonical host forces https origin even without cf-visitor redirect", async () => {
  const res = await worker.fetch(new Request("http://takashima-iching.com/en/hexagram/39-jian"), MOCK_ENV as any, MOCK_CTX);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /<link rel="canonical" href="https:\/\/takashima-iching\.com\/en\/hexagram\/39-jian">/);
});

test("sitemap uses updated lastmod", () => {
  const xml = sitemap(ORIGIN);
  assert.match(xml, /<lastmod>2026-12-24<\/lastmod>/);
});
