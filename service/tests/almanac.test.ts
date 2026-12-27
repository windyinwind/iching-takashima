// The 2027 almanac: the notes match the hexagrams the engine casts, the "current month" follows the solar terms, and every page renders.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as engine from "../src/engine/index.ts";
import { MONTHS, YEAR_ENTRY, almanacPath, almanacStrip, currentMonth } from "../src/almanac.ts";
import { OUTLOOK } from "../src/almanac_2027.ts";
import { LANGS, route, sitemap } from "../src/pages.ts";

const ORIGIN = "https://takashima-iching.com";
const at = (s: string) => Date.parse(`${s}+08:00`);

test("each entry was written for the hexagram its solar term gives", () => {
  assert.equal(MONTHS.length, 12);
  MONTHS.forEach((e, i) => assert.equal(Number(e.at.slice(5, 7)), i + 1));
  for (const e of [YEAR_ENTRY, ...MONTHS]) {
    const c = engine.chain({ at: e.at });
    assert.deepEqual([c.hexagram.number, c.moving_position], [e.n, e.p], e.at);
    // The last paragraph (or the one before) names the changed hexagram.
    for (const l of ["zh", "en", "ja"] as const) {
      const text = e[l].body.join("");
      assert.ok(text.includes(`[[${e.n}]]`) && text.includes(`[[${c.changed.number}]]`), `${e.at} ${l}`);
    }
  }
});

test("the current month changes at the solar term and stops after the year", () => {
  assert.equal(currentMonth(at("2026-12-27T12:00:00")), 0);
  assert.equal(currentMonth(at("2027-01-05T22:09:00")), 0);
  assert.equal(currentMonth(at("2027-01-05T22:10:00")), 1);
  assert.equal(currentMonth(at("2027-07-01T00:00:00")), 6);
  assert.equal(currentMonth(at("2028-01-05T00:00:00")), 12);
  assert.equal(currentMonth(at("2028-01-07T00:00:00")), null);
  assert.match(almanacStrip("zh", at("2027-03-10T00:00:00")), /\/zh\/2027\/03/);
  assert.match(almanacStrip("zh", at("2026-12-27T00:00:00")), /href="\/zh\/2027"/);
  assert.equal(almanacStrip("zh", at("2028-02-01T00:00:00")), "");
  assert.match(route("/en/2027", ORIGIN, at("2027-03-10T00:00:00"))!, /<li class="now"><a class="almanac-month" href="\/en\/2027\/03"/);
});

test("all pages render in four languages, link to live pages and are in the sitemap", () => {
  const map = sitemap(ORIGIN);
  for (const l of LANGS) for (const m of [undefined, ...MONTHS.map((_, i) => i + 1)]) {
    const path = almanacPath(l, m), html = route(path, ORIGIN)!;
    assert.ok(html, path);
    assert.ok(map.includes(`<loc>${ORIGIN}${path}</loc>`), path);
    const main = /<main[\s\S]*<\/main>/.exec(html)![0];
    assert.doesNotMatch(main, /\[\[|undefined|NaN/, path);
    for (const [, href] of main.matchAll(/href="(\/[^"#?]*)"/g)) if (href.split("/").filter(Boolean).length > 1) assert.ok(route(href, ORIGIN), `${path} → ${href}`);
  }
  assert.equal(route("/zh/2027/13", ORIGIN), null);
  assert.equal(route("/zh/2027/1", ORIGIN), null);
});

test("the Traditional Chinese pages avoid words the converter gets wrong", () => {
  for (const m of [undefined, ...MONTHS.map((_, i) => i + 1)]) {
    const own = route(almanacPath("hant", m), ORIGIN)!.replace(/<section class="tk">[\s\S]*?<\/section>/g, "");
    assert.doesNotMatch(/<main[\s\S]*<\/main>/.exec(own)![0], /佔|幾案|鍾頭|烤幹|多余|余錢|歷表|答復|征求|覈對|趨于|佔先/, String(m));
  }
});

test("every outlook covers work, money and love without promises or medical claims", () => {
  assert.equal(OUTLOOK.length, 13);
  for (const o of OUTLOOK) for (const l of ["zh", "en", "ja"] as const) {
    assert.equal(o[l].length, 3);
    const text = o[l].flat().join(" ");
    assert.doesNotMatch(text, /必定|必然|一定会|保证|精准|百分百|稳赚|股票|基金|疾病|\bguaranteed?\b|certain to|stocks|必ず|絶対|株/, text);
  }
  for (const l of LANGS) for (const p of ["", "/03"]) {
    const html = route(`/${l}/2027${p}`, ORIGIN)!;
    assert.equal(html.match(/<div class="outlook">[\s\S]*?<\/div>/)![0].match(/<section>/g)!.length, 3);
    assert.doesNotMatch(html, /不作预测|不作預測|no predictions|予言はしません/i);
  }
});

test("pregnancy and other sensitive readings stay out of the topic quotes", () => {
  for (let m = 1; m <= 12; m++) assert.doesNotMatch(route(almanacPath("zh", m), ORIGIN)!, /<dt>(六甲|疾病|战征|家宅)<\/dt>/);
});
