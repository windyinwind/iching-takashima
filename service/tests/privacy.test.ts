// The site must not lead to the owner's personal accounts: no email address, no Grok Bot link (its page names the sharer), and no GitHub link except the contact page's issue tracker.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { route, sitemap } from "../src/pages.ts";

const ORIGIN = "https://takashima-iching.com";

test("no page exposes an email address or a personal account", () => {
  const paths = [...sitemap(ORIGIN).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const pages = paths.map((p) => [p, route(p, ORIGIN) ?? ""]).filter(([, html]) => html);
  assert.ok(pages.length > 300);
  pages.push(["index.html", readFileSync(fileURLToPath(new URL("../public/index.html", import.meta.url)), "utf8")]);
  for (const [p, html] of pages) {
    assert.doesNotMatch(html, /[\w.+-]+@[\w-]+\.[a-z]{2,}/i, p);
    assert.doesNotMatch(html, /x\.ai\/bot|Grok Bot/i, p);
    if (!p.endsWith("/contact")) assert.doesNotMatch(html, /github\.com/i, p);
  }
});
