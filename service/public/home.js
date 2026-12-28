// Home page: the hexagram and line finder. Without JavaScript the grid still links to every hexagram.
const box = document.querySelector("#find-out"), input = document.querySelector("#find-q");
const cells = [...document.querySelectorAll(".find-grid a")];
const norm = (s) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
// Names in every language, without tone marks, so "qian", "謙" and "ちざんけん" all match.
const index = cells.map((a) => ({ a, n: a.dataset.n, q: norm(a.dataset.q) }));

function pick(a) {
  for (const c of cells) c.toggleAttribute("aria-current", c === a);
  const link = (href, text, cls) => Object.assign(document.createElement("a"), { href, textContent: text, className: cls });
  const row = document.createElement("div");
  row.className = "find-lines";
  row.append(link(a.getAttribute("href"), box.dataset.whole, "btn"),
    ...JSON.parse(box.dataset.lines).map((t, i) => link(`${a.getAttribute("href")}/line-${i + 1}`, t, "btn ghost")));
  const title = document.createElement("p");
  title.className = "find-title";
  title.textContent = a.dataset.title;
  box.replaceChildren(title, row);
  box.hidden = false;
}

function filter() {
  const q = norm(input.value);
  const hits = index.filter((x) => !q || (/^\d+$/.test(q) ? x.n === q : x.q.includes(q)));
  for (const x of index) x.a.parentElement.hidden = !hits.includes(x);
  if (q && hits.length === 1) return pick(hits[0].a);
  for (const c of cells) c.removeAttribute("aria-current");
  box.hidden = !q || hits.length > 0;
  if (!box.hidden) box.textContent = box.dataset.none;
}

if (box && input) {
  input.addEventListener("input", filter);
  document.querySelector(".find-grid").addEventListener("click", (ev) => {
    const a = ev.target.closest("a");
    if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    ev.preventDefault();
    pick(a);
    box.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    window.gtag?.("event", "hexagram_table_click", { hexagram_number: Number(a.dataset.n), lang: document.documentElement.lang, page: location.pathname });
  });
  filter(); // the browser may restore typed text on Back
}
