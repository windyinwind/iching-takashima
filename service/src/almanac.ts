// The yearly almanac: /{lang}/2027 (the year's hexagram and all twelve months) and
// /{lang}/2027/01 … 12. The hexagrams come from the engine's time cast at each solar term, so
// any reader can repeat them; the notes live in almanac_2027.ts. Which month is "current" is
// worked out per request, so the home page and the overview move on by themselves.
import { TAKASHIMA, T } from "./engine/data.ts";
import { getByLines, getByNumber, lineLabel, linesOf } from "./engine/core.ts";
import { END, type Entry, MONTHS, OUTLOOK, YEAR, YEAR_ENTRY } from "./almanac_2027.ts";
import { type Lang, W, figure, hLink, hexPath, hexShort, linePath, lineText } from "./pages.ts";

export { MONTHS, YEAR, YEAR_ENTRY };
export const almanacPath = (l: Lang, m?: number) => `/${l}/${YEAR}${m ? `/${String(m).padStart(2, "0")}` : ""}`;

const key = (l: Lang): "en" | "zh" | "ja" => (l === "hant" ? "zh" : l);
const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const MONTH_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthName = (l: Lang, m: number) => (l === "en" ? MONTH_EN[m - 1] : `${m}月`);
const untilOf = (m: number) => MONTHS[m]?.at ?? END;

/** 1-12 while a month's hexagram applies, 0 before the first solar term, null once the year is over. */
export function currentMonth(now = Date.now()): number | null {
  if (now >= Date.parse(END)) return null;
  return MONTHS.filter((e) => Date.parse(e.at) <= now).length;
}

// Chinese is converted to Traditional at the page boundary (shell), so hant uses the zh words.
const A = {
  zh: {
    nav: `${YEAR} 运势`, h1: `${YEAR} 丁未年运势：年卦与十二月卦`, year: "全年之卦", months: "十二个月", now: "本月", how: "这些卦是怎么来的",
    monthH1: (m: number) => `${YEAR}年${m}月运势`, moving: "动爻", to: "之卦", good: "宜", care: "慎", outlook: "事业 · 财运 · 感情", fields: ["事业", "财运", "感情"], tone: { go: "顺势可进", steady: "平稳", hold: "宜守不宜攻" }, tk: "高岛原书如何说这一爻", tkNote: "以下是《增补高岛易断》对此爻的分事占断，原文照录，是明治时代的说法，供对照。",
    more: "读这一爻的全文与占例", steps: "逐步查看这一卦的起法", own: "为自己起一卦", back: "全年总览", span: (a: string, b: string, t: string) => `${a}（${t}）至 ${b}，北京时间`,
    note: "传统文化内容，仅供参考，不保证应验。月运是同一卦对所有人的通用解读，个人情况各有不同；健康、法律和投资方面的决定，请依据事实和专业意见。",
    strip: (m: number) => `本月之卦（${m}月）`, stripYear: `${YEAR} 年卦`, all: `${YEAR} 全年与各月`,
    desc: `${YEAR}丁未年运势：按高岛冬至占来年的惯例起年卦，得明夷六五；再依节气逐月起卦，一月至十二月逐月解读事业、财运、感情，附宜与慎。`,
    intro: "高岛呑象在书中自述，每年到了冬至，都要占问翌年事物的吉凶，以为常例。本页沿用这个日子：2026 年冬至起一卦看全年，再在每个月交节的时刻各起一卦。每个月都有事业、财运、感情三方面的解读，附宜与慎。",
    method: [
      "年卦取冬至交节的时刻，月卦取每月“节”的时刻，如一月小寒、二月立春，一律用北京时间。以农历的年、月、日、时之数起卦，也就是梅花易数的时间起卦法，再由总数定出动爻。",
      "高岛本人冬至占来年，用的是亲手分筮竹的略筮法。网站若在后台分竹，读者没有办法查证，所以这里只沿用他的日子，改用人人都能重算一遍的时间起卦。交节时刻依日本国立天文台与台湾气象署公布的历书，点每一页的“逐步查看”，就能看到所有数字。",
      "两个节气之间算一个月，所以月卦从每月 4 日至 8 日前后开始，不是从 1 日开始。换一个时区或换一种方法，会得到不同的卦。",
    ],
  },
  en: {
    nav: `${YEAR} outlook`, h1: `The I Ching for ${YEAR}: a hexagram for the year and every month`, year: "The hexagram of the year", months: "The twelve months", now: "Now", how: "Where these hexagrams come from",
    monthH1: (m: number) => `I Ching for ${MONTH_EN[m - 1]} ${YEAR}`, moving: "Moving line", to: "Changes to", good: "Good for", care: "Careful with", outlook: "Work, money and love", fields: ["Work", "Money", "Love"], tone: { go: "Move forward", steady: "Steady", hold: "Hold back" }, tk: "", tkNote: "",
    more: "Read this line in full, with Takashima’s commentary", steps: "See how this hexagram was cast, step by step", own: "Cast one for yourself", back: "The whole year", span: (a: string, b: string, t: string) => `${a} (${t}) to ${b}, Beijing time`,
    note: "Traditional culture, for reference only, with no guarantee that it comes true. The outlook is one general reading for everybody, and your own situation will differ. Take decisions about health, law or investments on the facts and on professional advice.",
    strip: (m: number) => `This month’s hexagram (${MONTH_EN[m - 1]})`, stripYear: `The hexagram of ${YEAR}`, all: `All of ${YEAR}, month by month`,
    desc: `The I Ching for ${YEAR}: hexagram 36 for the year, cast at the winter solstice as Takashima did, and one hexagram for each month with an outlook for work, money and love.`,
    intro: "Takashima Donshō wrote that it was his custom to divine about the coming year on the day of the winter solstice. This page keeps his date: one hexagram cast at the solstice of 2026 for the whole year, then one at the solar term that opens each month. Each month has an outlook for work, money and love, with something to do and something to be careful about.",
    method: [
      "The year’s hexagram is taken from the moment of the winter solstice and each month’s from the solar term that opens it, such as Minor Cold for January, always in Beijing time. The numbers of the lunar year, month, day and double-hour are added up to give the two trigrams and the moving line. This is the time method of Plum Blossom numerology.",
      "Takashima himself divided yarrow stalks at the solstice. If a website did that behind the scenes you would have no means of checking it, so only his date is kept here and the casting uses a method anyone can recalculate. The solar terms follow the almanacs published by the National Astronomical Observatory of Japan and Taiwan’s Central Weather Administration. The step-by-step link on every page shows all the numbers.",
      "A month here runs from one solar term to the next, so it starts around the 4th to the 8th and not on the 1st. Another time zone or another method would give other hexagrams.",
    ],
  },
  ja: {
    nav: `${YEAR}年の運勢`, h1: `${YEAR}年（丁未）の運勢：年の卦と十二か月の卦`, year: "一年の卦", months: "十二か月", now: "今月", how: "卦の立て方",
    monthH1: (m: number) => `${YEAR}年${m}月の運勢`, moving: "動爻", to: "之卦", good: "よいこと", care: "気をつけること", outlook: "仕事・金運・恋愛", fields: ["仕事", "金運", "恋愛"], tone: { go: "追い風", steady: "平穏", hold: "守りの時" }, tk: "", tkNote: "",
    more: "この爻の全文と高島の解釈を読む", steps: "この卦の立て方を一歩ずつ見る", own: "自分の卦を立てる", back: "一年の一覧", span: (a: string, b: string, t: string) => `${a}（${t}）から ${b} まで・北京時間`,
    note: "伝統文化の読み物です。参考としてお楽しみください。的中を保証するものではありません。運勢は一つの卦から読んだ全体向けの解説で、事情は人それぞれです。健康・法律・投資の判断は、事実と専門家の意見に基づいて行ってください。",
    strip: (m: number) => `今月の卦（${m}月）`, stripYear: `${YEAR}年の卦`, all: `${YEAR}年の全体と各月`,
    desc: `${YEAR}年（丁未）の運勢を易経で読む。高島呑象の慣例にならい冬至に立てた年の卦は地火明夷の五爻。一月から十二月まで、月ごとの仕事・金運・恋愛を解説。`,
    intro: "高島呑象は、毎年冬至の日に翌年の吉凶を占うのを常としたと書き残しています。このページはその日取りにならい、2026年の冬至に一年の卦を立て、さらに毎月の節入りの時刻に一卦ずつ立てました。月ごとに仕事・金運・恋愛の傾きと、よいこと、気をつけることを添えています。",
    method: [
      "年の卦は冬至の時刻、月の卦はその月の「節」の時刻（一月は小寒、二月は立春）から立て、すべて北京時間によります。旧暦の年・月・日・時の数を足し合わせて上下の卦と動爻を決める、梅花易数の時間起卦という方法です。",
      "高島自身は冬至に筮竹を分けていました。しかしサイトの裏側で筮竹を分けても、読む人には確かめようがありません。そこで日取りだけを受け継ぎ、誰でも計算し直せる方法を用いました。節入りの時刻は国立天文台と台湾の中央気象署が公表した暦に従っています。各ページの「一歩ずつ見る」から、すべての数字を確認できます。",
      "節から次の節までを一か月とするので、月の卦は一日ではなく、四日から八日ごろに始まります。時間帯や方法が変われば、得られる卦も変わります。",
    ],
  },
};

const day = (l: Lang, iso: string) => {
  const m = /^(\d+)-(\d+)-(\d+)T(\d+:\d+)/.exec(iso)!;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  return l === "en" ? `${d} ${MONTH_EN[mo - 1]}${y === YEAR ? "" : ` ${y}`}, ${m[4]}` : `${y === YEAR ? "" : `${y}年`}${mo}月${d}日 ${m[4]}`;
};
const changed = (e: Entry) => getByLines(linesOf(getByNumber(e.n)).map((x, i) => (i === e.p ? 1 - x : x))).number;
const label = (e: Entry) => lineLabel(e.p, linesOf(getByNumber(e.n))[e.p] === 1);
const castHref = (l: Lang, e: Entry) => `/${l}/?at=${encodeURIComponent(e.at)}`;
const rich = (l: Lang, t: string) => esc(t).replace(/\[\[(\d+)\]\]/g, (_, n) => `<a href="${hexPath(l, Number(n))}">${esc(hexShort(l, Number(n)))}</a>`);

const outlookOf = (e: Entry) => OUTLOOK[MONTHS.indexOf(e) + 1]; // the year's entry is not in MONTHS: index 0
const toneTag = (l: Lang, e: Entry) => { const t = outlookOf(e).tone; return `<span class="tone ${t}">${esc(A[key(l)].tone[t])}</span>`; };

function outlook(l: Lang, e: Entry) {
  const w = A[key(l)];
  return `<h2>${esc(w.outlook)}</h2><div class="outlook">${outlookOf(e)[key(l)].map(([t, d], i) => `<section><h3>${esc(w.fields[i])}</h3><p><b>${esc(t)}</b></p><p>${esc(d)}</p></section>`).join("")}</div>`;
}

function reading(l: Lang, e: Entry) {
  const w = A[key(l)], c = e[key(l)];
  const figureRow = `<div class="hero">${hLink(l, e.n, [e.p])}<span class="muted">${esc(w.moving)}: ${esc(W[l].line(e.p))} · ${esc(label(e))}</span><span class="muted">${esc(w.to)}</span>${hLink(l, changed(e))}</div>`;
  return `<h2>${esc(c.title)} ${toneTag(l, e)}</h2>${figureRow}${lineText(l, e.n, e.p)}
${outlook(l, e)}
<section class="essay">${c.body.map((t) => `<p>${rich(l, t)}</p>`).join("")}</section>
<dl class="almanac-do"><div><dt>${esc(w.good)}</dt><dd>${esc(c.good)}</dd></div><div><dt>${esc(w.care)}</dt><dd>${esc(c.care)}</dd></div></dl>`;
}

// Fortune, trade, office and marriage only. Household readings for some of these lines speak of
// deaths and childbirth, which this section leaves to the book's own line pages.
const TOPICS = new Set(["时运", "营商", "商业", "功名", "婚姻", "婚嫁", "嫁娶"]);
function topics(l: Lang, e: Entry) {
  if (key(l) !== "zh") return "";
  const w = A.zh;
  const sensitive = new Set<string>(T.sensitive_topics);
  const rows = (TAKASHIMA[String(e.n)].lines[e.p].zhan ?? []).filter((z: any) => TOPICS.has(z.topic) && !sensitive.has(z.topic) && z.text?.trim());
  if (!rows.length) return "";
  return `<section class="tk"><h2>${w.tk}</h2><p class="muted small">${w.tkNote}</p><dl class="zhan">${rows.map((z: any) => `<div><dt>${esc(z.topic)}</dt><dd>${esc(z.text)}</dd></div>`).join("")}</dl></section>`;
}

const links = (l: Lang, e: Entry) => {
  const w = A[key(l)];
  return `<ul><li><a href="${linePath(l, e.n, e.p)}">${esc(w.more)}</a></li><li><a rel="nofollow" href="${castHref(l, e)}">${esc(w.steps)}</a></li></ul>
<p><a class="btn" href="/${l}/#cast">${esc(w.own)}</a></p><p class="muted small">${esc(w.note)}</p>`;
};

export function almanacPage(l: Lang, m: number | null, now = Date.now()): { title: string; description: string; body: string } | null {
  const w = A[key(l)], cur = currentMonth(now);
  if (m === null) {
    const cards = MONTHS.map((e, i) => `<li${cur === i + 1 ? ' class="now"' : ""}><a class="almanac-month" href="${almanacPath(l, i + 1)}">${figure(linesOf(getByNumber(e.n)), { small: true, hl: [e.p], label: hexShort(l, e.n) })}<span><b>${esc(monthName(l, i + 1))}${cur === i + 1 ? ` <em>${esc(w.now)}</em>` : ""}</b> <span class="muted small">${esc(hexShort(l, e.n))} · ${esc(label(e))}</span><br>${esc(e[key(l)].title)}</span></a><p class="small">${toneTag(l, e)} ${esc(e[key(l)].sum)}</p></li>`).join("");
    return {
      title: w.h1, description: w.desc,
      body: `<article class="almanac"><h1>${esc(w.h1)}</h1><p>${esc(w.intro)}</p>
<h2>${esc(w.months)}</h2><ol class="almanac-list">${cards}</ol>
<p class="kicker">${esc(w.year)}</p>${reading(l, YEAR_ENTRY)}${topics(l, YEAR_ENTRY)}
<h2>${esc(w.how)}</h2>${w.method.map((t) => `<p>${esc(t)}</p>`).join("")}${links(l, YEAR_ENTRY)}</article>`,
    };
  }
  const e = MONTHS[m - 1];
  if (!e) return null;
  const c = e[key(l)], h1 = w.monthH1(m);
  const nav = (k: number, rel: string) => MONTHS[k - 1] ? `<a rel="${rel}" href="${almanacPath(l, k)}">${rel === "prev" ? "← " : ""}${esc(monthName(l, k))}${rel === "next" ? " →" : ""}</a>` : "<span></span>";
  const sep = l === "en" ? ": " : "：";
  return {
    title: `${h1}${sep}${hexShort(l, e.n)} ${label(e)}`,
    description: `${h1}${sep}${hexShort(l, e.n)} ${label(e)}${l === "en" ? ". " : "。"}${outlookOf(e)[key(l)].map(([t], i) => `${w.fields[i]}${sep}${t}`).join(l === "en" ? "; " : "；")}${l === "en" ? ". " : "。"}${c.sum}`,
    body: `<article class="almanac"><p class="kicker"><a href="${almanacPath(l)}">${esc(w.back)}</a>${cur === m ? ` · ${esc(w.now)}` : ""}</p><h1>${esc(h1)}</h1>
<p class="muted small">${esc(w.span(day(l, e.at), day(l, untilOf(m)), e.term[key(l)]))}</p>
${reading(l, e)}${topics(l, e)}${links(l, e)}
<nav class="prevnext">${nav(m - 1, "prev")}<a href="${almanacPath(l)}">${esc(w.back)}</a>${nav(m + 1, "next")}</nav></article>`,
  };
}

export const almanacNav = (l: Lang) => A[key(l)].nav;

/** The home-page strip: this month's hexagram, or the year's before January's begins. Empty once the year is over. */
export function almanacStrip(l: Lang, now = Date.now()): string {
  const cur = currentMonth(now);
  if (cur === null) return "";
  const w = A[key(l)], e = cur ? MONTHS[cur - 1] : YEAR_ENTRY;
  return `<aside class="almanac-strip"><p class="kicker">${esc(cur ? w.strip(cur) : w.stripYear)}</p><a class="almanac-month" href="${almanacPath(l, cur || undefined)}">${figure(linesOf(getByNumber(e.n)), { small: true, hl: [e.p], label: hexShort(l, e.n) })}<span><b>${esc(hexShort(l, e.n))} · ${esc(label(e))}</b><br>${esc(e[key(l)].title)}</span></a><p class="small">${toneTag(l, e)} <a href="${almanacPath(l)}">${esc(w.all)}</a></p></aside>`;
}
