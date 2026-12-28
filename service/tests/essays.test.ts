// The hexagram essays: complete, fresh, distinct from one another, and rendered; only the Japanese line pages are indexed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import essays from "../src/essays.json" with { type: "json" };
import { LANGS, hexPath, linePath, route, sitemap } from "../src/pages.ts";

const ORIGIN = "https://takashima-iching.com";
const ALL = essays as Record<string, Record<string, { title: string; body: string[] }>>;

test("essays.json matches content/essays", () => {
  execFileSync("python3", [fileURLToPath(new URL("../scripts/gen_essays.py", import.meta.url)), "--check"]);
});

test("titles are unique and no sentence is reused between essays", () => {
  for (const lang of ["en", "zh", "ja"]) {
    const seen = new Map<string, string>();
    for (const [n, e] of Object.entries(ALL)) {
      const parts = [e[lang].title, ...e[lang].body.join(" ").split(/(?<=[.?!。？！])\s*/)].filter((s) => s.length > 24);
      for (const s of [e[lang].title, ...parts.slice(1)]) {
        assert.ok(!seen.has(s) || seen.get(s) === n, `${lang}: "${s}" in both ${seen.get(s)} and ${n}`);
        seen.set(s, n);
      }
    }
  }
});

test("every hexagram page renders its essay with resolved links", () => {
  for (const l of LANGS) for (let n = 1; n <= 64; n++) {
    const html = route(hexPath(l, n), ORIGIN)!;
    const essay = /<section class="essay"><h2>[^<]+<\/h2><p>[\s\S]*?<\/section>/.exec(html)?.[0];
    assert.ok(essay, `${l} ${n}`);
    assert.doesNotMatch(essay, /\[\[|undefined/, `${l} ${n}`);
    assert.doesNotMatch(html, /name="robots"/);
  }
});

test("every trigram page renders its essay with resolved links", () => {
  for (const l of LANGS) for (const slug of ["qian", "dui", "li", "zhen", "xun", "kan", "gen", "kun"]) {
    const essay = /<section class="essay"><h2>[^<]+<\/h2><p>[\s\S]*?<\/section>/.exec(route(`/${l}/trigram/${slug}`, ORIGIN)!)?.[0];
    assert.ok(essay, `${l} ${slug}`);
    assert.doesNotMatch(essay, /\[\[|undefined/, `${l} ${slug}`);
  }
});

test("only the Japanese line pages are indexed and in the sitemap", () => {
  const xml = sitemap(ORIGIN);
  for (const l of LANGS) {
    const html = route(linePath(l, 5, 2), ORIGIN)!, indexed = l === "ja";
    assert.equal(html.includes('<meta name="robots" content="noindex, follow">'), !indexed, l);
    assert.equal(xml.split(`<loc>${ORIGIN}/${l}/`).filter((u) => /^[^<]*\/line-/.test(u)).length, indexed ? 384 : 0, l);
  }
  // An indexed page must not name noindex pages as its translations.
  assert.deepEqual([...route(linePath("ja", 5, 2), ORIGIN)!.matchAll(/rel="alternate" hreflang="([^"]+)"/g)].map((m) => m[1]), ["ja"]);
});
