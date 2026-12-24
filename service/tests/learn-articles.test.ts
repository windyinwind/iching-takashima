// The Learn articles: figures quoted in the prose must match the data, links must resolve, and text must not repeat.
import { test } from "node:test";
import assert from "node:assert/strict";
import { ARTICLES, LINE_FACTS, TABLES, count } from "../src/learn_articles.ts";
import { getByLines, getByNumber, linesOf } from "../src/engine/core.ts";
import { LEARN, learnPage, relations } from "../src/learn.ts";
import { LANGS, route } from "../src/pages.ts";
import { HEXAGRAMS } from "../src/engine/data.ts";

const ORIGIN = "https://takashima-iching.com";
const nums = (c: { n: number; ji: number; xiong: number }) => [c.n, c.ji, c.xiong];

test("line counts quoted in lines-and-positions", () => {
  assert.equal(LINE_FACTS.length, 384);
  assert.deepEqual(nums(count((x) => x.proper)), [192, 57, 24]);
  assert.deepEqual(nums(count((x) => !x.proper)), [192, 61, 28]);
  assert.deepEqual(nums(count((x) => x.central)), [128, 56, 9]);
  assert.deepEqual(nums(count((x) => !x.central)), [256, 62, 43]);
  assert.deepEqual(nums(count((x) => x.answered)), [192, 66, 29]);
  assert.deepEqual(nums(count((x) => !x.answered)), [192, 52, 23]);
  assert.deepEqual(nums(count((x) => x.pos === 3)), [64, 6, 13]);
  assert.deepEqual(nums(count((x) => x.pos === 6)), [64, 17, 17]);
});

test("twelve of the 192 line pairs run from good only to bad only", () => {
  const at = (hex: number, pos: number) => LINE_FACTS.find((x) => x.hex === hex && x.pos === pos)!;
  const flips = LINE_FACTS.filter((x) => {
    const l = [...linesOf(getByNumber(x.hex))];
    l[x.pos - 1] = 1 - l[x.pos - 1];
    const y = at(getByLines(l).number, x.pos);
    return x.ji && !x.xiong && y.xiong && !y.ji;
  });
  assert.equal(flips.length, 12);
});

test("shapes and nuclear hexagrams quoted in related-hexagrams", () => {
  const all = HEXAGRAMS.map((h: any) => h.number as number);
  const same = all.filter((n: number) => relations(n).inverse === n);
  assert.deepEqual(same, [1, 2, 27, 28, 29, 30, 61, 62]);
  assert.equal(same.length + (64 - same.length) / 2, 36);
  assert.deepEqual(all.filter((n: number) => relations(n).inverse === relations(n).opposite), [11, 12, 17, 18, 53, 54, 63, 64]);
  assert.equal(new Set(all.map((n: number) => relations(n).nuclear)).size, 16);
  assert.deepEqual([...new Set(all.map((n: number) => relations(relations(n).nuclear).nuclear))].sort((a: any, b: any) => a - b), [1, 2, 63, 64]);
});

test("every internal link in the articles resolves and no markup leaks", () => {
  const seen = new Set<string>();
  for (const slug of LEARN) for (const lang of LANGS) {
    const { body } = learnPage(lang, slug)!;
    assert.doesNotMatch(body, /\[\[|\]\]|\{\{|\*\*|undefined|NaN/, `${lang}/${slug}`);
    for (const [, href] of body.matchAll(/href="(\/[^"#]*)/g)) seen.add(href.replace(/\/$/, ""));
  }
  for (const href of seen) if (href.split("/").length > 2) assert.ok(route(href, ORIGIN), href);
});

test("articles are substantial and no sentence is reused", () => {
  for (const lang of ["en", "zh", "ja"] as const) {
    const seen = new Map<string, string>();
    for (const [slug, a] of Object.entries(ARTICLES)) {
      const size = lang === "en" ? a.en.split(/\s+/).length : a[lang].replace(/\s/g, "").length;
      assert.ok(size > (lang === "en" ? 500 : 800), `${lang}/${slug}: ${size}`);
      for (const s of a[lang].split(/(?<=[.?!。？！])\s*|\n+/).filter((x) => x.length > 24)) {
        assert.ok(!seen.has(s), `${lang}: "${s}" in ${seen.get(s)} and ${slug}`);
        seen.set(s, slug);
      }
    }
  }
  assert.ok(Object.values(TABLES).every((f) => f("en").startsWith("<table")));
});
