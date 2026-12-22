// Analytics: events go directly to GA4 via gtag.js (G-J1JRVQT2LY).
function track(event, params = {}) {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("event", event, params);
}

document.addEventListener("click", (ev) => {
  const a = ev.target.closest('a[href*="x.ai/bot"]');
  if (a) track("grok_bot_click", { lang: document.documentElement.lang, page: location.pathname });
});

// Navigation behaviour: which onward links readers actually follow, so weak
// pages can be fixed from evidence instead of guesses.
const hexNumOf = (href) => {
  const m = /\/hexagram\/(\d+)-/.exec(href || "");
  return m ? Number(m[1]) : 0;
};
document.addEventListener("click", (ev) => {
  const a = ev.target.closest("a");
  if (!a) return;
  const href = a.getAttribute("href") || "";
  const base = { lang: document.documentElement.lang, page: location.pathname };
  if (a.closest("section.line h3")) track("line_page_click", { ...base, hexagram_number: hexNumOf(href) });
  else if (a.closest(".rel-lines")) track("related_line_click", { ...base, hexagram_number: hexNumOf(href) });
  else if (a.closest(".changes")) track("changed_hexagram_click", { ...base, hexagram_number: hexNumOf(href) });
  else if (a.closest(".rel")) track("related_hexagram_click", { ...base, hexagram_number: hexNumOf(href) });
  else if (a.closest(".matrix")) track("hexagram_table_click", { ...base, hexagram_number: hexNumOf(href) });
  if (a.classList.contains("btn") && href.includes("#cast")) track("learn_cast_cta_click", base);
});

// Scroll depth on reading pages: 50% and 90%, once each per page view.
// Gate against headless/instant bots that scroll immediately on load with 0s dwell.
(() => {
  const fired = new Set();
  const loadedAt = performance.now();
  let interacted = false;
  for (const evt of ["pointerdown", "keydown", "touchstart", "wheel"]) {
    addEventListener(evt, () => { interacted = true; }, { passive: true, once: true });
  }
  addEventListener("scroll", () => {
    if (navigator.webdriver || document.visibilityState !== "visible") return;
    if (performance.now() - loadedAt < 1500 && !interacted) return;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (max <= 0) return;
    const pct = (h.scrollTop / max) * 100;
    for (const t of [50, 90]) {
      if (pct >= t && !fired.has(t)) {
        fired.add(t);
        track("scroll_depth", { percent: t, lang: document.documentElement.lang, page: location.pathname });
      }
    }
  }, { passive: true });
})();

// Save-to-journal on hexagram and line pages (stays in localStorage on this device).
document.addEventListener("click", (ev) => {
  const btn = ev.target.closest("[data-save-journal]");
  if (!btn) return;
  const KEY = "iching_journal_v1";
  let list = [];
  try { list = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { list = []; }
  if (!Array.isArray(list)) list = [];
  const path = location.pathname;
  const now = Date.now();
  const recentSame = list[0] && list[0].path === path && !list[0].query && (now - Date.parse(list[0].at || 0)) < 60000;
  if (!recentSame) {
    const entry = {
      id: `${now}-${Math.random().toString(36).slice(2, 7)}`,
      at: new Date(now).toISOString(),
      lang: document.documentElement.lang,
      n: Number(btn.dataset.n || 0),
      title: btn.dataset.title || "",
      line: btn.dataset.line || "",
      changed: Number(btn.dataset.changed || 0),
      changedTitle: btn.dataset.changedTitle || "",
      path,
      query: "",
      note: "",
    };
    list = [entry, ...list].slice(0, 50);
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
    track("journal_saved", { lang: document.documentElement.lang, source: "page", hexagram_number: entry.n });
  }
  btn.textContent = btn.dataset.savedLabel || "Saved";
  btn.dataset.saved = "1";
  if (btn.dataset.journalHref && !btn.parentElement?.querySelector(".journal-link")) {
    const link = document.createElement("a");
    link.className = "btn ghost journal-link";
    link.href = btn.dataset.journalHref;
    link.textContent = btn.dataset.journalLabel || "Open journal";
    btn.parentElement?.append(link);
  }
});

// Sidebar interactions: the hexagram builder and highlighting in the 64-hexagram table.
const data = JSON.parse(document.getElementById("hexdata")?.textContent || "[]");
const byLines = new Map(data.map(([n, lines, title, path]) => [lines, { n, title, path }]));
const builder = document.querySelector(".builder");

function paint(lines) {
  if (!builder) return;
  for (const b of builder.querySelectorAll("button")) {
    const i = Number(b.dataset.i);
    b.className = lines[i] === "1" ? "yang" : "yin";
    b.setAttribute("aria-pressed", String(lines[i] === "1"));
  }
  const hit = byLines.get(lines);
  const out = builder.nextElementSibling;
  out.replaceChildren();
  if (hit) {
    const a = document.createElement("a");
    a.href = hit.path;
    a.textContent = hit.title;
    out.append(a);
  }
  for (const td of document.querySelectorAll(".matrix td.built")) td.classList.remove("built");
  if (hit) document.querySelector(`.matrix td[data-n="${hit.n}"]`)?.classList.add("built");
}

if (builder) {
  let lines = builder.dataset.lines;
  paint(lines);
  builder.addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    const i = Number(b.dataset.i);
    lines = lines.slice(0, i) + (lines[i] === "1" ? "0" : "1") + lines.slice(i + 1);
    paint(lines);
    const hit = byLines.get(lines);
    if (hit) track("hexagram_built", { hexagram_number: hit.n, lang: document.documentElement.lang });
  });
  // the casting app announces each new hexagram
  window.addEventListener("iching:cast", (ev) => {
    lines = ev.detail.lines.join("");
    paint(lines);
  });
}
