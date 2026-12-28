// The home page: it follows the calendar, renders in four languages, and every link works.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as engine from "../src/engine/index.ts";
import { beijingDate, dailyHexagram, homeMaxAge, homePage } from "../src/home.ts";
import { LANGS, linePath, route } from "../src/pages.ts";

const ORIGIN = "https://takashima-iching.com";
const at = (s: string) => Date.parse(`${s}+08:00`);

test("the hexagram of the day changes at Beijing midnight and can be recast from its date", () => {
  assert.equal(beijingDate(at("2027-01-01T00:00:00") - 1), "2026-12-31");
  assert.equal(beijingDate(at("2027-01-01T00:00:00")), "2027-01-01");
  const seen = new Set<number>();
  for (let i = 0; i < 366; i++) {
    const d = dailyHexagram(at("2027-01-01T12:00:00") + i * 864e5), c = engine.chain({ seed: d.date });
    assert.deepEqual([d.n, d.p], [c.hexagram.number, c.moving_position]);
    assert.ok(d.p >= 0 && d.p < 6, d.date);
    seen.add(d.n);
  }
  assert.ok(seen.size > 55, `only ${seen.size} different hexagrams in a year`);
});

test("the page is never cached past the next day or the next month's hexagram", () => {
  assert.equal(homeMaxAge(at("2027-03-10T12:00:00")), 3600);
  assert.equal(homeMaxAge(at("2027-03-10T23:59:00")), 60);
  assert.equal(homeMaxAge(at("2027-01-05T22:09:00")), 60);
});

test("the month section announces January, follows the solar terms, and goes away after the year", () => {
  assert.match(homePage("zh", "x", at("2026-12-28T12:00:00")), /即将开始<\/p>\s*<h2>1月/);
  assert.match(homePage("zh", "x", at("2027-03-10T12:00:00")), /本月运势<\/p>\s*<h2>3月/);
  const after = homePage("zh", "x", at("2028-02-01T12:00:00"));
  assert.doesNotMatch(after, /2027|home-months/);
  assert.match(after, /今日一卦/);
});

test("it renders in four languages with one h1, working links and all 64 hexagrams", () => {
  for (const l of LANGS) for (const now of [at("2026-12-28T12:00:00"), at("2027-07-20T12:00:00"), at("2028-02-01T12:00:00")]) {
    const html = homePage(l, "x", now), d = dailyHexagram(now);
    assert.equal(html.match(/<h1/g)!.length, 1);
    assert.equal(html.match(/data-n="/g)!.length, 64);
    assert.ok(html.includes(linePath(l, d.n, d.p)));
    assert.doesNotMatch(html, /undefined|NaN|\[\[/);
    for (const [, href] of html.matchAll(/href="(\/[^"#?]*)"/g)) {
      assert.ok(href.startsWith(`/${l}/`), href);
      if (href !== `/${l}/`) assert.ok(route(href, ORIGIN), `${l} → ${href}`);
    }
  }
});

test("the finder matches names people type, in any language", () => {
  const html = homePage("ja", "x", at("2026-12-28T12:00:00"));
  const q = /data-n="15" data-q="([^"]+)"/.exec(html)![1];
  for (const s of ["地山謙", "ちざんけん", "谦", "謙", "15"]) assert.ok(q.includes(s), `${s} not in ${q}`);
});

test("the app and the home page agree on the ids and classes they share", () => {
  const read = (f: string) => readFileSync(fileURLToPath(new URL(`../public/${f}`, import.meta.url)), "utf8");
  const html = homePage("en", "x") + read("index.html");
  for (const f of ["app.js", "home.js"]) for (const [, id] of read(f).matchAll(/(?:\$|querySelector)\("#([a-z-]+)"\)/g)) assert.ok(html.includes(`id="${id}"`), `${f}: #${id}`);
});
