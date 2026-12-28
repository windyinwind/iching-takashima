// The home page: the year's hexagram, this month's outlook, the hexagram of the day, a hexagram
// and line finder, and a few articles. The casting app sits behind #cast on the same URL, so
// the many /#cast links on other pages keep working.
import { HEXAGRAMS, PLAIN } from "./engine/data.ts";
import { getByNumber, linesOf } from "./engine/core.ts";
import { toHantHtml } from "./engine/hant.ts";
import * as engine from "./engine/index.ts";
import { MONTHS, YEAR, YEAR_ENTRY, almanacPath, currentMonth, label, monthName, monthSpan, outlookCards, toneTag } from "./almanac.ts";
import { learnPath, learnTitle } from "./learn.ts";
import { type Lang, W, figure, hexPath, hexShort, hexTitle, linePath } from "./pages.ts";

const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const key = (l: Lang): "en" | "zh" | "ja" => (l === "hant" ? "zh" : l);
const FEATURED = ["reading-a-hexagram", "takashima-donsho", "takashima-method", "moving-lines", "the-eight-trigrams", "common-mistakes"];

// Traditional Chinese is converted from the Chinese in homePage().
const H = {
  zh: {
    year: `${YEAR} 丁未年运势`, plainHero: "易经 · 高岛略筮", plainTitle: "心里有事，起一卦看看", seeYear: "看全年运势", cast: "现在起一卦",
    now: "本月运势", next: "即将开始", detail: "读本月全文", strip: "十二个月", all: "全年总览",
    day: "今日一卦", dayNote: "每天一卦，所有人相同，北京时间零点更换。以当天日期起卦，谁都可以重算。", dayRead: "读这一爻", dayHow: "看这一卦怎么来的",
    find: "查一卦、查一爻", findNote: "已经起好了卦？输入卦名或卦序，或直接在下面点选。", findLabel: "卦名或卦序", findEx: "例如：谦、15", whole: "看全卦", none: "没有找到这个卦。",
    learn: "从这里入门", learnAll: "六十四卦全览",
    note: "传统文化内容，仅供参考，不保证应验。健康、法律和投资方面的决定，请依据事实和专业意见。",
    date: (y: number, m: number, d: number) => `${y}年${m}月${d}日`,
  },
  en: {
    year: `The I Ching for ${YEAR}`, plainHero: "I Ching · Takashima Method", plainTitle: "Something on your mind? Cast a hexagram", seeYear: "See the whole year", cast: "Cast a hexagram now",
    now: "This month", next: "Coming up", detail: "Read the full month", strip: "The twelve months", all: "The whole year",
    day: "Hexagram of the day", dayNote: "One hexagram a day, the same for everyone, changing at midnight Beijing time. It is cast from the date, so anyone can work it out again.", dayRead: "Read this line", dayHow: "See how it was cast",
    find: "Look up a hexagram or a line", findNote: "Already have a hexagram? Type its name or number, or pick it below.", findLabel: "Name or number", findEx: "e.g. Qian, 15", whole: "Whole hexagram", none: "No hexagram matches.",
    learn: "Start here", learnAll: "All 64 hexagrams",
    note: "Traditional culture, for reference only, with no guarantee that it comes true. Take decisions about health, law or investments on the facts and on professional advice.",
    date: (y: number, m: number, d: number) => `${d} ${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][m - 1]} ${y}`,
  },
  ja: {
    year: `${YEAR}年（丁未）の運勢`, plainHero: "易経 · 高島流略筮", plainTitle: "気になることを、一卦に問う", seeYear: "一年の運勢を見る", cast: "今すぐ卦を立てる",
    now: "今月の運勢", next: "まもなく", detail: "今月の全文を読む", strip: "十二か月", all: "一年の一覧",
    day: "今日の一卦", dayNote: "一日一卦、誰にも同じ卦です。北京時間の零時に替わります。日付から立てるので、誰でも計算し直せます。", dayRead: "この爻を読む", dayHow: "立て方を見る",
    find: "卦と爻を調べる", findNote: "もう卦が出ている方へ。卦名・読み・番号を入れるか、下から選んでください。", findLabel: "卦名・読み・番号", findEx: "例：地山謙、ちざんけん、15", whole: "卦の全体", none: "該当する卦がありません。",
    learn: "はじめての方へ", learnAll: "六十四卦一覧",
    note: "伝統文化の読み物です。参考としてお楽しみください。的中を保証するものではありません。健康・法律・投資の判断は、事実と専門家の意見に基づいて行ってください。",
    date: (y: number, m: number, d: number) => `${y}年${m}月${d}日`,
  },
};

const BEIJING = 8 * 3600e3, DAY = 864e5;
export const beijingDate = (now: number) => new Date(now + BEIJING).toISOString().slice(0, 10);

/** The day's hexagram: the site's own phrase cast with the date as the phrase, so /?seed=<date> shows every step. */
export function dailyHexagram(now = Date.now()) {
  const date = beijingDate(now);
  const c = engine.chain({ seed: date });
  return { date, n: c.hexagram.number as number, p: c.moving_position as number };
}

/** How long the page may be cached: an hour, but never past the next day or the next month's hexagram. */
export function homeMaxAge(now = Date.now()) {
  const midnight = (Math.floor((now + BEIJING) / DAY) + 1) * DAY - BEIJING;
  const terms = MONTHS.map((e) => Date.parse(e.at)).filter((t) => t > now);
  return Math.max(1, Math.min(3600, Math.ceil((Math.min(midnight, ...terms) - now) / 1000)));
}

const fig = (l: Lang, n: number, hl: number[], small = false) => figure(linesOf(getByNumber(n)), { small, hl, label: hexTitle(l, n) });

export function homePage(l: Lang, exampleLabel: string, now = Date.now()): string {
  const w = H[key(l)], cur = currentMonth(now), today = dailyHexagram(now);
  const live = cur !== null;
  const hero = live ? { n: YEAR_ENTRY.n, p: YEAR_ENTRY.p } : today;
  const [y, mo, d] = today.date.split("-").map(Number);

  const heroHtml = `<section class="home-hero"><div class="home-hero-text">
<h1><span class="kicker">${esc(live ? w.year : w.plainHero)}</span> ${esc(live ? YEAR_ENTRY[key(l)].title : w.plainTitle)}</h1>
${live ? `<p class="home-hex">${esc(hexShort(l, hero.n))} · ${esc(label(YEAR_ENTRY))} ${toneTag(l, YEAR_ENTRY)}</p><p class="lead">${esc(YEAR_ENTRY[key(l)].sum)}</p>` : ""}
<p class="startrow"><a class="btn" href="#cast">${esc(w.cast)}</a> <a class="btn ghost" href="${live ? almanacPath(l) : learnPath(l, "worked-example")}">${esc(live ? w.seeYear : exampleLabel)}</a></p></div>
<a class="home-figure" href="${live ? almanacPath(l) : hexPath(l, hero.n)}">${fig(l, hero.n, [hero.p])}</a></section>`;

  let monthHtml = "";
  if (live) {
    const m = cur || 1, e = MONTHS[m - 1];
    const strip = MONTHS.map((x, i) => `<li${cur === i + 1 ? ' class="now"' : ""}><a href="${almanacPath(l, i + 1)}"><b>${esc(monthName(l, i + 1))}</b>${fig(l, x.n, [x.p], true)}<span class="small">${esc(hexShort(l, x.n))}</span>${toneTag(l, x)}</a></li>`).join("");
    monthHtml = `<section class="home-block"><p class="kicker">${esc(cur ? w.now : w.next)}</p>
<h2>${esc(monthName(l, m))} · ${esc(e[key(l)].title)} ${toneTag(l, e)}</h2><p class="muted small">${esc(hexShort(l, e.n))} · ${esc(label(e))} · ${esc(monthSpan(l, m))}</p>
${outlookCards(l, e)}<p class="home-more"><a href="${almanacPath(l, m)}">${esc(w.detail)} →</a></p>
<h3>${esc(w.strip)}</h3><ol class="home-months" tabindex="0" aria-label="${esc(w.strip)}">${strip}</ol><p class="home-more"><a href="${almanacPath(l)}">${esc(w.all)} →</a></p></section>`;
  }

  const plain = PLAIN.lines[`${today.n}-${today.p}`]?.[key(l)] ?? "";
  const dayHtml = `<section class="home-block home-day"><a class="home-day-fig" href="${linePath(l, today.n, today.p)}">${fig(l, today.n, [today.p])}</a><div>
<p class="kicker">${esc(w.day)} · <time datetime="${today.date}">${esc(w.date(y, mo, d))}</time></p>
<h2>${esc(hexShort(l, today.n))} · ${esc(W[l].line(today.p))}</h2><p>${esc(plain)}</p>
<p class="home-more"><a href="${linePath(l, today.n, today.p)}">${esc(w.dayRead)} →</a> <a rel="nofollow" href="/${l}/?seed=${today.date}">${esc(w.dayHow)}</a></p><p class="muted small">${esc(w.dayNote)}</p></div></section>`;

  const names = (n: number) => [n, hexTitle("en", n), hexTitle("zh", n), hexTitle("hant", n), hexTitle("ja", n)].join(" ").toLowerCase();
  const cells = HEXAGRAMS.map((h) => `<li><a href="${hexPath(l, h.number)}" data-n="${h.number}" data-q="${esc(names(h.number))}" data-title="${esc(hexTitle(l, h.number))}" aria-label="${esc(hexTitle(l, h.number))}">${fig(l, h.number, [], true)}<b>${h.number}</b><span>${esc(hexShort(l, h.number).replace(/^\d+ /, ""))}</span></a></li>`).join("");
  const findHtml = `<section class="home-block" id="find"><h2>${esc(w.find)}</h2><p class="muted">${esc(w.findNote)}</p>
<label for="find-q">${esc(w.findLabel)}</label><input id="find-q" type="search" autocomplete="off" placeholder="${esc(w.findEx)}">
<div id="find-out" class="find-out" aria-live="polite" data-whole="${esc(w.whole)}" data-none="${esc(w.none)}" data-lines="${esc(JSON.stringify([0, 1, 2, 3, 4, 5].map((p) => W[l].line(p))))}" hidden></div>
<ol class="find-grid">${cells}</ol></section>`;

  const learnHtml = `<section class="home-block"><h2>${esc(w.learn)}</h2><ul class="home-learn">${FEATURED.map((s) => `<li><a href="${learnPath(l, s)}">${esc(learnTitle(l, s))}</a></li>`).join("")}</ul>
<p class="home-more"><a href="/${l}/hexagrams">${esc(w.learnAll)} →</a></p></section>`;

  const out = `<main id="home" class="home">${heroHtml}${monthHtml}${dayHtml}${findHtml}${learnHtml}<p class="muted small">${esc(w.note)}</p></main>`;
  return l === "hant" ? toHantHtml(out) : out;
}
