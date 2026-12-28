// Hexagram and line pages: no sidebars, the plain-language answer before the classical text.
import { test } from "node:test";
import assert from "node:assert/strict";
import { PLAIN } from "../src/engine/data.ts";
import { toHant } from "../src/engine/hant.ts";
import { LANGS, type Lang, hexPath, linePath, route } from "../src/pages.ts";

const ORIGIN = "https://takashima-iching.com";
const words = (v: any, l: Lang) => (l === "hant" ? toHant(v.zh) : v[l]).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const bad = /undefined|\[object Object\]|NaN/;

test("every hexagram and line page leads with the plain answer and has no sidebar", () => {
  for (const l of LANGS) for (let n = 1; n <= 64; n++) {
    const pages: [string, any][] = [[hexPath(l, n), PLAIN.hexagrams[String(n)]]];
    for (let p = 0; p < 6; p++) pages.push([linePath(l, n, p), PLAIN.lines[`${n}-${p}`]]);
    for (const [path, plain] of pages) {
      const body = /<body[\s\S]*/.exec(route(path, ORIGIN)!)![0];
      assert.doesNotMatch(body, /class="side|class="matrix/, path);
      assert.doesNotMatch(body, bad, path);
      assert.equal(body.match(/<h1/g)?.length, 1, path);
      const at = body.indexOf(words(plain, l));
      assert.ok(at > 0 && at < body.indexOf("<blockquote"), `${path}: plain answer must come first`);
    }
  }
});

test("both pages link all six lines, and a line page marks its own", () => {
  for (const l of LANGS) {
    const tabs = (path: string) => /<nav class="line-tabs"[\s\S]*?<\/nav>/.exec(route(path, ORIGIN)!)![0];
    const hex = tabs(hexPath(l, 15)), line = tabs(linePath(l, 15, 3));
    for (let p = 0; p < 6; p++) for (const t of [hex, line]) assert.ok(t.includes(`href="${linePath(l, 15, p)}"`));
    assert.doesNotMatch(hex, /aria-current/);
    assert.equal(line.match(/aria-current/g)?.length, 1);
    assert.ok(line.includes(`href="${linePath(l, 15, 3)}" aria-current="page"`));
  }
});
