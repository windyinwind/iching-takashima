// Server-rendered pages for search engines and link previews: hexagrams, lines and trigrams in
// three languages. Every page draws its lines (yang ⚊ / yin ⚋) and links to the related pages.
import { HEXAGRAMS, LEGGE, LINE_MEANING, PLAIN, TAKASHIMA, T, TRAD } from "./engine/data.ts";
import { SYMBOLS, getByLines, getByNumber, lineLabel, linesOf } from "./engine/core.ts";
import { toHant, toHantHtml } from "./engine/hant.ts";
import essaysJson from "./essays.json" with { type: "json" };
import excerptsJson from "./generated/excerpts.json" with { type: "json" };
import { LEARN, type SideCtx, hexData, learnPage, learnPath, learnTitle, leftSidebar, relatedHexagrams, relations, rightSidebar } from "./learn.ts";
import { MONTHS, YEAR_ENTRY, almanacNav, almanacPage, almanacPath } from "./almanac.ts";
import { INFO, infoLinks, infoPage, infoPath } from "./info.ts";

export type Lang = "en" | "zh" | "hant" | "ja";
export const LANGS: Lang[] = ["en", "zh", "hant", "ja"];
export const htmlLang = (l: Lang) => (l === "zh" ? "zh-Hans" : l === "hant" ? "zh-Hant" : l);
const zhKey = (l: Lang): "en" | "zh" | "ja" => (l === "hant" ? "zh" : l);
const EXCERPTS: any = excerptsJson;
const ESSAYS: Record<string, Record<"en" | "zh" | "ja", { title: string; body: string[] }>> = essaysJson;
// Left out of public pages, as in the API, MCP server and CLI (see compliance.md).
const SENSITIVE_TOPICS = new Set<string>(T.sensitive_topics);
const SENSITIVE_TAGS = new Set<string>(T.sensitive_tags);
const ORDER = ["乾", "兑", "离", "震", "巽", "坎", "艮", "坤"];
const TRIGRAM_SLUG: Record<string, string> = { "乾": "qian", "兑": "dui", "离": "li", "震": "zhen", "巽": "xun", "坎": "kan", "艮": "gen", "坤": "kun" };
const SLUG_TRIGRAM = Object.fromEntries(Object.entries(TRIGRAM_SLUG).map(([k, v]) => [v, k]));

const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ascii = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");

export const hexSlug = (n: number) => `${n}-${ascii(T.hexagram_en[String(n)][0])}`;
export const hexPath = (lang: Lang, n: number) => `/${lang}/hexagram/${hexSlug(n)}`;
export const linePath = (lang: Lang, n: number, p: number) => `${hexPath(lang, n)}/line-${p + 1}`;
export const trigramPath = (lang: Lang, t: string) => `/${lang}/trigram/${TRIGRAM_SLUG[t]}`;

// --- words ------------------------------------------------------------------

export const W = {
  en: {
    site: "I Ching · Takashima Method", learn: "Learn", all: "All 64 hexagrams", trigrams: "The eight trigrams", cast: "Cast a hexagram",
    judgment: "The judgment", lines: "The six lines", line: (p: number) => `Line ${p + 1}`, original: "Original text",
    lower: "Lower (inner) trigram", upper: "Upper (outer) trigram", changesTo: "If this line moves, it changes to",
    takashima: "From Takashima's commentary",
    zhan: "By topic, from Takashima", cases: "Recorded cases",
    zhSummary: (z: number, c: number) => `Takashima’s readings by topic${c ? " and recorded cases" : ""}, in the original Chinese`,
    tkZhOnly: "Takashima’s commentary in the Chinese text.",
    legge: "English: James Legge, The Yî King (1882), public domain.", prev: "Previous", next: "Next",
    structure: "Structure", asLower: "As the lower trigram", asUpper: "As the upper trigram",
    plain: "In plain language", plainNote: "A modern, plain-language retelling of the classic commentary. It explains the text; it is not a prediction about your situation.",
    disclaimer: "Traditional I Ching readings, for reference only. Nothing here is guaranteed to come true; the decision is yours.",
    yongLabel: "All lines moving",
  },
  zh: {
    site: "周易 · 高岛略筮", learn: "入门", all: "六十四卦", trigrams: "八卦", cast: "起一卦",
    judgment: "卦辞", lines: "六爻", line: (p: number) => `第 ${p + 1} 爻`, original: "原文",
    lower: "下卦（内卦）", upper: "上卦（外卦）", changesTo: "此爻动则变为",
    takashima: "高岛原书", tkZhOnly: "",
    zhan: "分事占断", cases: "占例", zhSummary: (_z: number, _c: number) => "",
    legge: "", prev: "上一卦", next: "下一卦",
    structure: "象数结构", asLower: "为下卦", asUpper: "为上卦",
    plain: "白话", plainNote: "把经文与义理用现代白话讲一遍，帮你读懂原文，不是对你所占事项的判断。",
    disclaimer: "传统占筮解读，供参考，不保证应验，结论在你。",
    yongLabel: "六爻皆动",
  },
  hant: {
    site: "周易 · 高島略筮", learn: "入門", all: "六十四卦", trigrams: "八卦", cast: "起一卦",
    judgment: "卦辭", lines: "六爻", line: (p: number) => `第 ${p + 1} 爻`, original: "原文",
    lower: "下卦（內卦）", upper: "上卦（外卦）", changesTo: "此爻動則變為",
    takashima: "高島原書", tkZhOnly: "",
    zhan: "分事占斷", cases: "占例", zhSummary: (_z: number, _c: number) => "",
    legge: "", prev: "上一卦", next: "下一卦",
    structure: "象數結構", asLower: "為下卦", asUpper: "為上卦",
    plain: "白話", plainNote: "把經文與義理用現代白話講一遍，幫你讀懂原文，不是對你所占事項的判斷。",
    disclaimer: "傳統占筮解讀，供參考，不保證應驗，結論在你。",
    yongLabel: "六爻皆動",
  },
  ja: {
    site: "易経 · 高島流略筮", learn: "入門", all: "六十四卦一覧", trigrams: "八卦", cast: "卦を立てる",
    judgment: "卦辞", lines: "六爻", line: (p: number) => `${["初", "二", "三", "四", "五", "上"][p]}爻`, original: "原文",
    lower: "下卦（内卦）", upper: "上卦（外卦）", changesTo: "この爻が動けば之卦は",
    takashima: "高島の解釈",
    zhan: "事項別の占断", cases: "占例",
    zhSummary: (_z: number, c: number) => `高島の事項別占断${c ? "と占例" : ""}（漢文原文）`,
    tkZhOnly: "高島の解釈は漢文テキストのまま掲げます。",
    legge: "", prev: "前の卦", next: "次の卦",
    structure: "卦の構造", asLower: "下卦として", asUpper: "上卦として",
    plain: "平易な解説", plainNote: "経文と義理を現代のやさしい言葉で言い換えたものです。原文を読む手助けであり、あなたの事項に対する予言ではありません。",
    disclaimer: "易経による伝統的な占筮の解説です。参考としてお読みください。的中を保証するものではなく、結論はご自身で。",
    yongLabel: "六爻すべて動く",
  },
};

const FAMILY_EN: Record<string, string> = { "乾": "father", "坤": "mother", "震": "eldest son", "巽": "eldest daughter", "坎": "middle son", "离": "middle daughter", "艮": "youngest son", "兑": "youngest daughter" };
const FAMILY_JA: Record<string, string> = { "乾": "父", "坤": "母", "震": "長男", "巽": "長女", "坎": "中男", "离": "中女", "艮": "少男", "兑": "少女" };
const DIR_EN: Record<string, string> = { "乾": "north-west", "坤": "south-west", "震": "east", "巽": "south-east", "坎": "north", "离": "south", "艮": "north-east", "兑": "west" };

export function hexTitle(lang: Lang, n: number) {
  const h = getByNumber(n);
  if (lang === "en") return `Hexagram ${n} ${T.hexagram_en[String(n)][0]} ${h.name} (${T.hexagram_en[String(n)][1]})`;
  if (lang === "ja") return `第${n}卦 ${T.hexagram_ja[String(n)][0]}（${T.hexagram_ja[String(n)][1]}）`;
  const s = `第 ${n} 卦 ${h.name}`;
  return lang === "hant" ? toHant(s) : s;
}
/** Kanji name plus reading, e.g. 山雷頤（さんらいい）: the form Japanese searchers actually type. */
const jaName = (n: number) => `${T.hexagram_ja[String(n)][0]}（${T.hexagram_ja[String(n)][1]}）`;
export const hexShort = (lang: Lang, n: number) =>
  lang === "en" ? `${n} ${T.hexagram_en[String(n)][0]} ${getByNumber(n).name}` :
    lang === "ja" ? `${n} ${T.hexagram_ja[String(n)][0]}` :
    lang === "hant" ? toHant(`${n} ${getByNumber(n).name}`) : `${n} ${getByNumber(n).name}`;

export function trigramTitle(lang: Lang, t: string) {
  if (lang === "en") return `${T.trigram_en[t][0]} ${t} ${SYMBOLS[t]} (${T.trigram_en[t][1]})`;
  if (lang === "ja") return `${T.trigram_ja[t][0]}（${T.trigram_ja[t][1]}）${SYMBOLS[t]}・${T.trigram_ja[t][2]}`;
  const s = `${t} ${SYMBOLS[t]}（${T.nature[t]}）`;
  return lang === "hant" ? toHant(s) : s;
}

// --- drawing ----------------------------------------------------------------

/** The lines drawn bottom-up: yang a solid bar, yin a broken one; `hl` marks lines in red. */
export function figure(lines: number[], { hl = [] as number[], small = false, label = "" } = {}) {
  const w = small ? 44 : 96, bh = small ? 5 : 11, gap = small ? 4 : 8, n = lines.length;
  const h = n * bh + (n - 1) * gap;
  const bars = lines.map((l, i) => {
    const y = h - (i + 1) * bh - i * gap;
    const cls = hl.includes(i) ? ' class="hl"' : "";
    return l
      ? `<rect${cls} x="0" y="${y}" width="${w}" height="${bh}" rx="1.5"/>`
      : `<rect${cls} x="0" y="${y}" width="${w * 0.43}" height="${bh}" rx="1.5"/><rect${cls} x="${w * 0.57}" y="${y}" width="${w * 0.43}" height="${bh}" rx="1.5"/>`;
  }).join("");
  return `<svg class="fig${small ? " sm" : ""}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">${bars}</svg>`;
}

// --- structure facts --------------------------------------------------------

function facts(lang: Lang, n: number, p: number): string[] {
  const lines = linesOf(getByNumber(n));
  const yang = lines[p] === 1, posYang = p % 2 === 0, central = p === 1 || p === 4;
  const pair = (p + 3) % 6, answered = yang !== (lines[pair] === 1);
  const t = p <= 2 ? getByNumber(n).lower : getByNumber(n).upper;
  if (lang === "en") return [
    `${yang ? "Yang" : "Yin"} line in a ${posYang ? "yang" : "yin"} place: ${yang === posYang ? "in its proper place" : "out of its proper place"}.`,
    central ? `Central: the middle line of the ${p === 1 ? "lower" : "upper"} trigram.` : "Not central (only lines 2 and 5 are).",
    `Corresponds with line ${pair + 1}, which is ${lines[pair] ? "yang" : "yin"}: ${answered ? "they answer each other" : "no response"}.`,
    `Part of the ${p <= 2 ? "lower" : "upper"} trigram ${T.trigram_en[t][0]} ${SYMBOLS[t]} (${T.trigram_en[t][1]}).`,
  ];
  if (lang === "ja") return [
    `${yang ? "陽" : "陰"}爻が${posYang ? "陽" : "陰"}位にある：${yang === posYang ? "位を得る（当位）" : "位を得ない（不当位）"}。`,
    central ? `中を得る：${p === 1 ? "下" : "上"}卦の真ん中。` : "中ではない（中は二爻・五爻）。",
    `${["初", "二", "三", "四", "五", "上"][pair]}爻（${lines[pair] ? "陽" : "陰"}）と応：${answered ? "陰陽が応じる" : "同性で応じない"}。`,
    `${p <= 2 ? "下" : "上"}卦 ${T.trigram_ja[t][0]}${SYMBOLS[t]}（${T.trigram_ja[t][2]}）に属する。`,
  ];
  return [
    `${yang ? "阳" : "阴"}爻居${posYang ? "阳" : "阴"}位：${yang === posYang ? "当位" : "不当位"}。`,
    central ? `得中：居${p === 1 ? "下" : "上"}卦之中。` : "非中（二、五方为中）。",
    `与第 ${pair + 1} 爻（${lines[pair] ? "阳" : "阴"}）相应：${answered ? "阴阳相异，有应" : "同性，无应"}。`,
    `属${p <= 2 ? "下" : "上"}卦 ${t} ${SYMBOLS[t]}（${T.nature[t]}）。`,
  ];
}

const changedOf = (n: number, p: number) => {
  const l = linesOf(getByNumber(n));
  l[p] = 1 - l[p];
  return getByLines(l).number;
};

// --- analytics --------------------------------------------------------------
// Google Analytics 4 (gtag.js), injected into every HTML page. Landing pages
// are rewritten by worker.ts; all other pages are built by shell() below.
export const GA4_HEAD = `<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-J1JRVQT2LY"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-J1JRVQT2LY');</script>`;

export const ADSENSE_META = `<meta name="google-adsense-account" content="ca-pub-2386768377934520">`;
export const ADSENSE_HEAD = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2386768377934520" crossorigin="anonymous"></script>`;

// --- advertising ------------------------------------------------------------
// Manual AdSense units. Until the site is approved no ad fills, and each unit left an
// empty 90px gap on every page, which reads as unfinished to a reviewer. Keep this
// false until AdSense approves the site; the head script (ADSENSE_HEAD) stays on, as the
// review needs it.
export const ADS_LIVE = false;
export const AD_SLOT_INARTICLE = "4165708695";
export const AD_SLOT_DISPLAY = "1241383649";

export function adUnit(slot: string, format = "auto") {
  if (!ADS_LIVE || !slot) return "";
  return `<div class="adbox"><ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-2386768377934520" data-ad-slot="${esc(slot)}" data-ad-format="${esc(format)}" data-full-width-responsive="true"></ins><script>(adsbygoogle = window.adsbygoogle || []).push({});</script></div>`;
}

// --- shell ------------------------------------------------------------------

type Meta = { lang: Lang; title: string; description: string; path: (l: Lang) => string; og?: string; jsonld?: unknown; origin: string; side?: SideCtx; ads?: boolean; noindex?: boolean; altLangs?: readonly Lang[]; reader?: boolean };

export function sideScripts(lang: Lang) {
  return `<script type="application/json" id="hexdata">${JSON.stringify(hexData(lang)).replace(/</g, "\\u003c")}</script><script type="module" src="/explore.js"></script>`;
}

/** The site links under the header, on every page. */
export function crumbs(l: Lang) {
  const w = W[l];
  return `<nav class="crumbs"><a href="/${l}/hexagrams">${esc(w.all)}</a> · <a href="/${l}/trigrams">${esc(w.trigrams)}</a> · <a href="${learnPath(l, LEARN[0])}">${esc(w.learn)}</a> · <a href="${almanacPath(l)}">${esc(almanacNav(l))}</a> · <a class="cta" href="/${l}/#cast">${esc(w.cast)}</a></nav>`;
}

function shell(m: Meta, body: string) {
  const w = W[m.lang];
  const url = m.origin + m.path(m.lang);
  const altLangs = m.altLangs ?? LANGS;
  const alt = altLangs.map((l) => `<link rel="alternate" hreflang="${htmlLang(l)}" href="${m.origin}${m.path(l)}">`).join("") +
    (!altLangs.includes("en") ? "" : `<link rel="alternate" hreflang="x-default" href="${m.origin}${m.path("en")}">`);
  const og = m.origin + (m.og ?? "/og/default.png");
  const langs = LANGS.map((l) => `<a href="${m.path(l)}" hreflang="${htmlLang(l)}"${l === m.lang ? ' aria-current="true"' : ""}>${{ en: "EN", zh: "简体", hant: "繁體", ja: "日本語" }[l]}</a>`).join("");
  const out = `<!doctype html><html lang="${htmlLang(m.lang)}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(m.title)}</title><meta name="description" content="${esc(m.description)}">
${m.noindex ? `<meta name="robots" content="noindex, follow">\n` : ""}<link rel="canonical" href="${url}">${alt}
<meta property="og:type" content="article"><meta property="og:title" content="${esc(m.title)}"><meta property="og:description" content="${esc(m.description)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${og}">
<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/style.css">
${GA4_HEAD}
${ADSENSE_META}
${m.ads ? ADSENSE_HEAD : ""}
${m.jsonld ? `<script type="application/ld+json">${JSON.stringify(m.jsonld).replace(/</g, "\\u003c")}</script>` : ""}
</head><body${m.reader ? ' class="reader"' : ""}>
<header class="top"><a class="brand" href="/${m.lang}/">${esc(w.site)}</a><nav class="langs pages" aria-label="Language">${langs}</nav></header>
${crumbs(m.lang)}
${m.reader ? `<main>${body}</main>\n<script type="module" src="/explore.js"></script>`
    : `<div class="layout">${leftSidebar(m.lang, m.side ?? {})}<main class="doc">${body}</main>${rightSidebar(m.lang, m.side ?? {})}</div>\n${sideScripts(m.lang)}`}
<footer><p>${esc(w.disclaimer)}</p><p class="small">${infoLinks(m.lang)}</p></footer>
</body></html>`;
  return m.lang === "hant" ? toHantHtml(out) : out;
}

const tLink = (lang: Lang, t: string) =>
  `<a class="tri" href="${trigramPath(lang, t)}">${figure([...T.trigrams[t]], { small: true, label: trigramTitle(lang, t) })}<span>${esc(trigramTitle(lang, t))}</span></a>`;
export const hLink = (lang: Lang, n: number, hl: number[] = []) =>
  `<a class="hexlink" href="${hexPath(lang, n)}">${figure(linesOf(getByNumber(n)), { small: true, hl, label: hexTitle(lang, n) })}<span>${esc(hexShort(lang, n))}</span></a>`;

function judgmentText(lang: Lang, n: number) {
  const h = getByNumber(n);
  if (lang === "en") return `<blockquote class="text">${esc(LEGGE[String(n)].judgment)}<div class="muted small" lang="zh">${esc(h.judgment)}</div></blockquote>`;
  if (lang === "ja") return `<blockquote class="text" lang="ja">${esc(TRAD[String(n)].judgment)}</blockquote>`;
  if (lang === "hant") return `<blockquote class="text">${esc(TRAD[String(n)].judgment)}</blockquote>`;
  return `<blockquote class="text">${esc(h.judgment)}</blockquote>`;
}

export function lineText(lang: Lang, n: number, p: number) {
  const h = getByNumber(n);
  const label = lineLabel(p, linesOf(h)[p] === 1);
  if (lang === "en") return `<blockquote class="text">${esc(LEGGE[String(n)].lines[p])}<div class="muted small" lang="zh">${esc(label)}：${esc(h.lines[p])}</div></blockquote>`;
  if (lang === "ja") return `<blockquote class="text" lang="ja">${esc(label)}。${esc(TRAD[String(n)].lines[p])}</blockquote>`;
  if (lang === "hant") return `<blockquote class="text">${esc(label)}：${esc(TRAD[String(n)].lines[p])}</blockquote>`;
  return `<blockquote class="text">${esc(label)}：${esc(h.lines[p])}</blockquote>`;
}

/** The full Takashima entry for a judgment, a line or the yong, from the source data. */
function takashimaSource(n: number, key: string) {
  const v = TAKASHIMA[String(n)];
  if (!v) return null;
  if (key === "judgment") return v.judgment;
  if (key === "yong") return v.yong;
  return v.lines?.[Number(key)] ?? null;
}

function takashimaBlock(lang: Lang, n: number, key: string, heading = "h2") {
  const e = EXCERPTS[String(n)]?.[key];
  const src = takashimaSource(n, key);
  if (!e && !src) return "";
  const w = W[lang];
  const isZh = lang === "zh" || lang === "hant";
  const tr: string[] | undefined = isZh ? undefined : e?.[lang];
  // A checked translation shows its excerpt (the full translation is the edition in
  // preparation). Everything else shows the FULL Chinese commentary from the source:
  // the generated excerpt is capped (zh 420 chars) and its paragraph rule collapsed
  // 35 of 384 lines to a stub of under 30 chars, which left those pages nearly empty.
  const paras: string[] = tr ?? src?.commentary ?? e?.zh ?? [];
  const zhText = !isZh && !tr; // Chinese text shown to a non-Chinese reader
  const note = zhText ? `<p class="muted small">${esc(w.tkZhOnly)}</p>` : "";
  const lp = zhText ? ' lang="zh"' : "";
  // The per-topic readings (分事占断) and recorded cases (占例) exist in the source for
  // nearly every line (zhan: 384/384, cases: 381/384) but were never rendered; they are
  // the most page-specific text the book has, so they belong on the page.
  // Health, pregnancy and Meiji-era war content stays out, as in the API, the MCP server
  // and the CLI (compliance.md): a public page must not read like a medical or
  // childbirth forecast, which is also what ad-policy reviewers look for.
  const zhan = (src?.zhan ?? []).filter((z: any) => z?.text?.trim() && !SENSITIVE_TOPICS.has(z.topic));
  const cases = (src?.cases ?? []).filter((c: any) => c?.text?.length && !(c.tags ?? []).some((t: string) => SENSITIVE_TAGS.has(t)));
  // Topic readings and cases are only in Chinese. On an English or Japanese page they sit
  // in a labelled, collapsed block marked lang="zh", so the page reads in its own language.
  const zl = isZh ? "" : ' lang="zh"';
  const zhanHtml = zhan.length
    ? `<h3>${esc(w.zhan)}</h3><dl class="topics">${zhan.map((z: any) => `<div><dt>${esc(z.topic)}</dt><dd${zl}>${esc(z.text)}</dd></div>`).join("")}</dl>`
    : "";
  const casesHtml = cases.length
    ? `<details class="cases"><summary>${esc(w.cases)}</summary>${cases.map((c: any) => c.text.map((t: string) => `<p${zl}>${esc(t)}</p>`).join("")).join("")}</details>`
    : "";
  const zhHref = key === "judgment" || key === "yong" ? hexPath("zh", n) : linePath("zh", n, Number(key));
  const zhLink = !isZh && (zhanHtml || casesHtml)
    ? `<p class="muted small"><a href="${zhHref}" hreflang="zh-Hans">${esc(w.zhSummary(zhan.length, cases.length))}</a></p>` : "";
  const text = paras.map((p: string) => `<p${lp}>${esc(p)}</p>`).join("");
  // The short answers by topic come before the long commentary; the old cases are folded.
  return `<section class="tk"><${heading}>${esc(w.takashima)}</${heading}>${note}${isZh ? zhanHtml : ""}${isZh && zhanHtml && text ? `<h3>${esc(R[zhKey(lang)].commentary)}</h3>` : ""}${text}${isZh ? casesHtml : zhLink}</section>`;
}

// WorkBuddy 专家市场上的同名专家：只在中文页面出现（平台面向中文用户），
// 一行文字、无外链（市场页没有公开网址），不作任何「更准」「能预测」之类的说法。
function workbuddyNote(lang: Lang): string {
  if (lang !== "zh" && lang !== "hant") return "";
  const t = "想在 AI 助手里边起卦边读？在腾讯 WorkBuddy 专家市场搜索「周易卦源」：免费版可起卦并查经文与高岛原注；专业版另附高岛原注的逐条白话与逐卦导读。";
  return `<p class="muted small wb-note">${esc(lang === "hant" ? toHant(t) : t)}</p>`;
}

// 人话版：64 卦 + 384 爻的现代白话转写，三语各自成文，与取象/义理原文并列展示。
function plainBlock(lang: Lang, n: number, p: number): string {
  const text = PLAIN.lines[`${n}-${p}`]?.[zhKey(lang)];
  if (!text) return "";
  const w = W[lang];
  return `<section class="plain"><h2>${esc(w.plain)}</h2><p>${esc(text)}</p><p class="muted small">${esc(w.plainNote)}</p></section>`;
}

function changedPreview(lang: Lang, ch: number) {
  const head = lang === "en" ? "Changed hexagram preview" : lang === "ja" ? "之卦のプレビュー" : "之卦预览";
  const plain = PLAIN.hexagrams[String(ch)]?.[zhKey(lang)] ?? "";
  return `<aside class="changed-preview"><h3>${esc(head)}</h3>${plain ? `<p>${esc(plain)}</p>` : ""}${judgmentText(lang, ch)}</aside>`;
}

const PAGE_CTA: Record<Lang, { head: string; lead: string; cast: string; save: string; saved: string; journal: string }> = {
  en: {
    head: "Cast or save this reading",
    lead: "Cast your own hexagram by Takashima’s stalk method, or save this page to your on-device reading journal.",
    cast: "Cast a hexagram now",
    save: "Save to my journal",
    saved: "Saved to journal",
    journal: "Open journal",
  },
  zh: {
    head: "起卦或保存这一卦",
    lead: "按高岛略筮法亲手起一卦，或把这一页存进本地卦录（只留在你的设备上）。",
    cast: "现在起一卦",
    save: "存进我的卦录",
    saved: "已存进卦录",
    journal: "查看卦录",
  },
  hant: {
    head: "起卦或保存這一卦",
    lead: "按高島略筮法親手起一卦，或把這一頁存進本地卦錄（只留在你的設備上）。",
    cast: "現在起一卦",
    save: "存進我的卦錄",
    saved: "已存進卦錄",
    journal: "查看卦錄",
  },
  ja: {
    head: "起卦する・記録に残す",
    lead: "高島流略筮法で自分で卦を立てるか、このページを端末内の記録に残せます。",
    cast: "今すぐ卦を立てる",
    save: "記録に保存する",
    saved: "記録に保存しました",
    journal: "記録を開く",
  },
};

function pageCta(lang: Lang, n: number, p?: number) {
  const c = PAGE_CTA[lang];
  const title = hexTitle(lang, n);
  const line = p !== undefined ? `${W[lang].line(p)} · ${lineLabel(p, linesOf(getByNumber(n))[p] === 1)}` : "";
  const ch = p !== undefined ? changedOf(n, p) : 0;
  const chTitle = ch ? hexTitle(lang, ch) : "";
  return `<section class="page-cta"><h2>${esc(c.head)}</h2><p class="muted small">${esc(c.lead)}</p><div class="page-cta-actions"><a class="btn" href="/${lang}/#cast">${esc(c.cast)}</a><button type="button" class="btn ghost" data-save-journal data-n="${n}" data-title="${esc(title)}" data-line="${esc(line)}" data-changed="${ch}" data-changed-title="${esc(chTitle)}" data-saved-label="${esc(c.saved)}" data-journal-href="/${lang}/#journal" data-journal-label="${esc(c.journal)}">${esc(c.save)}</button></div></section>`;
}

// --- reading layout: hexagram and line pages ----------------------------------
// One column without sidebars: the figure and the plain-language answer first, then the six
// lines to pick from, then the sources. Traditional Chinese is converted in shell().
const R = {
  en: { pick: "Which line moved? Go straight to it", text: "The original text", structure: "Where the line stands", meaning: "What it means", after: "If this line moves", commentary: "Commentary", more: "Keep reading" },
  zh: { pick: "已经起好卦？直接看你的动爻", text: "爻辞原文", structure: "爻位", meaning: "取象与义理", after: "此爻动了之后", commentary: "原注", more: "继续读" },
  ja: { pick: "卦が出ている方は、動いた爻へ", text: "爻辞の原文", structure: "爻の位置", meaning: "象と義理", after: "この爻が動くと", commentary: "解説", more: "続けて読む" },
};

/** The hexagram's name without its number. */
const hexName = (lang: Lang, n: number) => hexShort(lang, n).replace(/^\d+ /, "");
const labelOf = (n: number, p: number) => lineLabel(p, linesOf(getByNumber(n))[p] === 1);

/** Six links, one per line; `cur` marks the page being read. */
function lineTabs(lang: Lang, n: number, cur?: number) {
  const tabs = [0, 1, 2, 3, 4, 5].map((p) =>
    `<li><a href="${linePath(lang, n, p)}"${p === cur ? ' aria-current="page"' : ""}><b>${esc(W[lang].line(p))}</b><span>${esc(labelOf(n, p))}</span></a></li>`).join("");
  return `<nav class="line-tabs" aria-label="${esc(W[lang].lines)}">${cur === undefined ? `<p>${esc(R[zhKey(lang)].pick)}</p>` : ""}<ol>${tabs}</ol></nav>`;
}

/** One line on the hexagram page: its plain meaning, the text, and what it changes to. */
function lineCard(lang: Lang, n: number, p: number) {
  const title = `${W[lang].line(p)} · ${labelOf(n, p)}`;
  return `<section class="line" id="line-${p + 1}">${figure(linesOf(getByNumber(n)), { small: true, hl: [p], label: `${hexTitle(lang, n)}, ${title}` })}<div>
<h3><a href="${linePath(lang, n, p)}">${esc(title)}</a></h3>
<p>${esc(PLAIN.lines[`${n}-${p}`]?.[zhKey(lang)])}</p>${lineText(lang, n, p)}
<p class="changes small">${esc(W[lang].changesTo)} ${hLink(lang, changedOf(n, p), [p])}</p></div></section>`;
}

/** Everything about one line: the body of a line page. */
function lineBody(lang: Lang, n: number, p: number) {
  const w = W[lang], r = R[zhKey(lang)], h = getByNumber(n), ch = changedOf(n, p);
  const meaning = lang === "zh" || lang === "hant" ? LINE_MEANING[String(n)]?.[p] : null;
  const title = `${w.line(p)} · ${labelOf(n, p)}`;
  const kicker = lang === "ja" ? `${jaName(n)} · 第${n}卦` : hexTitle(lang, n);
  return `<header class="read-hero"><div><p class="kicker"><a href="${hexPath(lang, n)}">${esc(kicker)}</a></p>
<h1>${esc(hexName(lang, n))} <span>${esc(title)}</span></h1>
${plainBlock(lang, n, p)}</div>${figure(linesOf(h), { hl: [p], label: `${hexTitle(lang, n)}, ${title}` })}</header>
${lineTabs(lang, n, p)}
<section class="block"><h2>${esc(r.text)}</h2>${lineText(lang, n, p)}
${meaning ? `<h3>${esc(r.meaning)}</h3><p>${esc(meaning.x)}</p><p>${esc(meaning.l)}</p>` : ""}
<h3>${esc(r.structure)}</h3><ul class="facts">${facts(lang, n, p).map((f) => `<li>${esc(f)}</li>`).join("")}</ul></section>
<section class="block"><h2>${esc(r.after)}</h2><p class="changes">${hLink(lang, n, [p])}<span class="arrow" aria-hidden="true">→</span>${hLink(lang, ch, [p])}</p>${changedPreview(lang, ch)}</section>
${block(takashimaBlock(lang, n, String(p)))}`;
}

const block = (html: string) => (html ? `<div class="block">${html}</div>` : "");

/** Two or three articles that help with the page just read. */
const readMore = (lang: Lang, slugs: string[]) =>
  `<nav class="read-more"><h3>${esc(R[zhKey(lang)].more)}</h3>${slugs.map((s) => `<a href="${learnPath(lang, s)}">${esc(learnTitle(lang, s))}</a>`).join("")}<a href="/${lang}/hexagrams">${esc(W[lang].all)}</a></nav>`;

// --- pages ------------------------------------------------------------------

const descFor = (lang: Lang, n: number) => essayDesc(lang, hexTitle(lang, n), n);

/** Search description from a page's essay: page title, essay title, then the opening. */
function essayDesc(lang: Lang, title: string, key: number | string) {
  const e = essayOf(lang, key);
  const en = lang === "en";
  const head = `${title}${en ? ": " : "："}${e.title}${en ? (/[.?!]$/.test(e.title) ? " " : ". ") : "。"}`;
  return head + clip(essayPlain(lang, e.body[0]), (en ? 158 : 110) - head.length);
}

export // legge.json stores 用九/用六 as one string, not a list, so joining it directly
// threw on the only two hexagrams that have it (1 and 2).
function leggeYong(n: number): string {
  const v = LEGGE[String(n)].yong;
  return Array.isArray(v) ? v.join(" ") : (v ?? "");
}

// --- hexagram essays -----------------------------------------------------------
// One original essay per hexagram and per trigram (content/essays/*.txt, built by scripts/gen_essays.py), each
// with its own subject. This is what makes the 64 pages differ in more than their data.
export const essayOf = (lang: Lang, n: number | string) => ESSAYS[String(n)][zhKey(lang)];
const essayPlain = (lang: Lang, t: string) => t.replace(/\[\[(\d+)\]\]/g, (_, m) => hexShort(lang, Number(m)));

function essaySection(lang: Lang, n: number | string) {
  const e = essayOf(lang, n);
  const para = (t: string) => esc(t).replace(/\[\[(\d+)\]\]/g, (_, m) => `<a href="${hexPath(lang, Number(m))}">${esc(hexShort(lang, Number(m)))}</a>`);
  return `<section class="essay"><h2>${esc(e.title)}</h2>${e.body.map((t) => `<p>${para(t)}</p>`).join("")}</section>`;
}

function articleJsonLd(lang: Lang, origin: string, headline: string, crumbs: [string, string][], type: "Article" | "CollectionPage" = "Article") {
  return {
    "@context": "https://schema.org",
    "@type": type,
    ...(type === "Article" ? { headline } : { name: headline }),
    inLanguage: htmlLang(lang),
    about: { "@type": "CreativeWork", name: "I Ching (Book of Changes)" },
    isPartOf: { "@type": "WebSite", name: W.en.site, url: origin },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, path], i) => ({
        "@type": "ListItem", position: i + 1, name, item: origin + path,
      })),
    },
  };
}

function hexagramPage(lang: Lang, n: number, origin: string) {
  const w = W[lang];
  const h = getByNumber(n);
  const lines = linesOf(h);
  const yong = h.yong
    ? `<section class="block" id="yong"><h2>${esc(h.yong.label)} · ${esc(w.yongLabel)}</h2><blockquote class="text">${esc(lang === "en" ? leggeYong(n) : lang === "hant" ? (TRAD[String(n)].yong ?? h.yong.text) : h.yong.text)}</blockquote>${takashimaBlock(lang, n, "yong", "h3")}</section>`
    : "";
  const body = `<article>
<header class="read-hero"><div><p class="kicker">${esc(lang === "en" ? `Hexagram ${n} of 64` : lang === "ja" ? `六十四卦の第${n}` : `六十四卦之第 ${n}`)}</p>
<h1>${esc(hexTitle(lang, n))}</h1>
<p class="lead">${esc(PLAIN.hexagrams[String(n)]?.[zhKey(lang)])}</p>
<div class="trigrams"><div><span class="muted small">${esc(w.upper)}</span>${tLink(lang, h.upper)}</div><div><span class="muted small">${esc(w.lower)}</span>${tLink(lang, h.lower)}</div></div></div>${figure(lines, { label: hexTitle(lang, n) })}</header>
${lineTabs(lang, n)}
<div class="block"><h2>${esc(w.judgment)}</h2>${judgmentText(lang, n)}
${essaySection(lang, n)}</div>
<div class="block"><h2>${esc(w.lines)}</h2>
${[5, 4, 3, 2, 1, 0].map((p) => lineCard(lang, n, p)).join("")}</div>
${yong}
${adUnit(AD_SLOT_INARTICLE)}
${block(takashimaBlock(lang, n, "judgment"))}
${pageCta(lang, n)}
<div class="block">${relatedHexagrams(lang, n)}${readMore(lang, ["reading-a-hexagram", "related-hexagrams"])}</div>
${workbuddyNote(lang)}
${adUnit(AD_SLOT_DISPLAY)}
<nav class="prevnext">${n > 1 ? `<a rel="prev" href="${hexPath(lang, n - 1)}">← ${esc(w.prev)}: ${esc(hexShort(lang, n - 1))}</a>` : "<span></span>"}${n < 64 ? `<a rel="next" href="${hexPath(lang, n + 1)}">${esc(w.next)}: ${esc(hexShort(lang, n + 1))} →</a>` : ""}</nav>
${lang === "en" ? `<p class="muted small">${esc(w.legge)}</p>` : ""}
</article>`;
  const title = hexTitle(lang, n);
  return shell({
    lang, origin, title: lang === "en" ? `${title} · I Ching` : lang === "ja" ? `${jaName(n)} 第${n}卦 · 易経 · 高島流略筮` : `${title} · ${w.site}`, description: descFor(lang, n), path: (l) => hexPath(l, n), og: `/og/${n}.png`, reader: true, ads: true,
    jsonld: articleJsonLd(lang, origin, title, [[w.all, `/${lang}/hexagrams`], [title, hexPath(lang, n)]]),
  }, body);
}

const REL_LINE: Record<Lang, { head: string; changed: string; inverse: string; opposite: string; nuclear: string }> = {
  en: { head: "This line in related hexagrams", changed: "If this line moves, in", inverse: "Inverse hexagram", opposite: "Opposite hexagram", nuclear: "Nuclear hexagram" },
  zh: { head: "亲缘卦中的同一爻", changed: "此爻动，之卦的同一爻", inverse: "综卦", opposite: "错卦", nuclear: "互卦" },
  hant: { head: "親緣卦中的同一爻", changed: "此爻動，之卦的同一爻", inverse: "綜卦", opposite: "錯卦", nuclear: "互卦" },
  ja: { head: "関連する卦の同じ爻", changed: "この爻が動いた之卦の同じ爻", inverse: "綜卦", opposite: "錯卦", nuclear: "互卦" },
};

/** The same line position in the hexagrams related to this one: internal links
 *  between line pages, which are the site's least-discovered page class. */
function relatedLines(lang: Lang, n: number, p: number) {
  const t = REL_LINE[lang];
  const r = relations(n);
  const items: [string, number][] = [[t.changed, changedOf(n, p)], [t.inverse, r.inverse], [t.opposite, r.opposite], [t.nuclear, r.nuclear]];
  const seen = new Set([n]);
  const lis = items.filter(([, m]) => !seen.has(m) && seen.add(m)).map(([label, m]) =>
    `<li><span class="muted small">${esc(label)}</span><a class="hexlink" href="${linePath(lang, m, p)}">${figure(linesOf(getByNumber(m)), { small: true, hl: [p], label: `${hexTitle(lang, m)}, ${W[lang].line(p)}` })}<span>${esc(hexShort(lang, m))} · ${esc(W[lang].line(p))}</span></a></li>`).join("");
  return lis ? `<nav class="rel-lines"><h2>${esc(t.head)}</h2><ul class="rel">${lis}</ul></nav>` : "";
}

/** Languages whose 384 line pages are indexed. All of them were taken out on 2026-12-24 for being
 *  short; the Japanese ones went back in on 2026-12-28, since they had drawn 13 of the site's 25
 *  search clicks in 90 days (people search 「地山謙 二爻」). The others stay online for readers and
 *  cast links, but out of the index and the sitemap. */
export const INDEXED_LINE_LANGS: ReadonlySet<Lang> = new Set<Lang>(["ja"]);

/** Trim to a word boundary under `max` characters so a search snippet ends cleanly. */
const clip = (t: string, max: number) => {
  const s = t.replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  return s.slice(0, Math.max(20, max)).replace(/\s+\S*$/, "").replace(/[,;:(]$/, "") + "…";
};

export function linePage(lang: Lang, n: number, p: number, origin: string) {
  const w = W[lang];
  const label = lineLabel(p, linesOf(getByNumber(n))[p] === 1);
  const title = `${hexTitle(lang, n)} · ${w.line(p)} ${label}`;
  // The <title> drops the parenthetical gloss and the long site name: the full form
  // ran past 60 characters on every English line page and got cut in results.
  // Search data (GSC, Nov 2026): people type "hexagram 46.6" (hexagram.line) in English and
  // the kanji name ("山雷頤", "山天大畜 上") in Japanese, so each title leads with that form.
  const headTitle = lang === "en"
    ? `Hexagram ${n}.${p + 1} ${T.hexagram_en[String(n)][0]} ${getByNumber(n).name} · ${w.line(p)} ${label} · I Ching`
    : lang === "ja" ? `${jaName(n)} ${w.line(p)} ${label} · 第${n}卦 · 易経`
    : `${title} · ${w.site}`;
  const body = `<article>${lineBody(lang, n, p)}
${pageCta(lang, n, p)}
<div class="block">${relatedLines(lang, n, p)}${readMore(lang, ["moving-lines", "how-to-read-the-text"])}</div>
${workbuddyNote(lang)}
${adUnit(AD_SLOT_INARTICLE)}
<nav class="prevnext">${p > 0 ? `<a rel="prev" href="${linePath(lang, n, p - 1)}">← ${esc(w.line(p - 1))}</a>` : `<a href="${hexPath(lang, n)}">← ${esc(hexShort(lang, n))}</a>`}${p < 5 ? `<a rel="next" href="${linePath(lang, n, p + 1)}">${esc(w.line(p + 1))} →</a>` : `<a href="${hexPath(lang, n)}">${esc(hexShort(lang, n))} →</a>`}</nav></article>`;
  const tail = " Drawn and explained, with Takashima's commentary.";
  const plainLine = PLAIN.lines[`${n}-${p}`]?.[zhKey(lang)] ?? "";
  const desc = lang === "en"
    ? `${headTitle.replace(/ · I Ching$/, "")}: “${clip(LEGGE[String(n)].lines[p], 155 - tail.length - headTitle.length)}”${tail}`
    : lang === "ja"
      ? `${jaName(n)} ${w.line(p)} ${label}（第${p + 1}爻）：${plainLine ? clip(plainLine, 95) : `${TRAD[String(n)].lines[p]} 爻の図・構造・之卦と高島の解釈。`}`
      : `${title}：${plainLine ? clip(plainLine, 100) : `${(lang === "hant" ? TRAD[String(n)].lines[p] : getByNumber(n).lines[p])} 爻位图解、义理、之卦与高岛原注。`}`;
  const jsonld = articleJsonLd(lang, origin, headTitle, [
    [w.all, `/${lang}/hexagrams`],
    [hexTitle(lang, n), hexPath(lang, n)],
    [`${w.line(p)} ${label}`, linePath(lang, n, p)],
  ]);
  return shell({ lang, origin, title: headTitle, description: desc, path: (l) => linePath(l, n, p), og: `/og/${n}.png`, reader: true, noindex: !INDEXED_LINE_LANGS.has(lang), altLangs: INDEXED_LINE_LANGS.has(lang) ? [...INDEXED_LINE_LANGS] : LANGS, jsonld }, body);
}

export function hexagramsIndex(lang: Lang, origin: string) {
  const w = W[lang];
  const grid = HEXAGRAMS.map((h) => `<li>${hLink(lang, h.number)}<p class="small">${esc(essayOf(lang, h.number).title)}</p></li>`).join("");
  const title = lang === "en" ? "The 64 hexagrams of the I Ching" : lang === "ja" ? "易経 六十四卦一覧" : "周易六十四卦";
  return shell({ lang, origin, title: `${title} · ${w.site}`, path: (l) => `/${l}/hexagrams`,
    description: lang === "en" ? "All 64 I Ching hexagrams, each drawn line by line, with the judgment, the six lines and Takashima's commentary." :
      lang === "ja" ? "易経の六十四卦すべてを図で一覧。卦辞・爻辞・高島呑象の解釈へ。" : "周易六十四卦全览，逐卦图示，附卦辞爻辞与高岛原注。",
    jsonld: articleJsonLd(lang, origin, title, [[w.all, `/${lang}/hexagrams`]], "CollectionPage") },
    `<h1>${esc(title)}</h1><ol class="grid">${grid}</ol>`);
}

// The Discussion of the Trigrams (說卦傳, one of the Ten Wings) gives each trigram a
// quality, an animal, a part of the body and a long list of images. Quoted from the
// classic text (public domain); the English and Japanese glosses are the site's own.
const SHUOGUA: Record<string, { de: string; animal: string; body: string; images: string; en: [string, string, string, string]; ja: [string, string, string] }> = {
  "乾": { de: "健", animal: "马", body: "首", images: "乾为天，为圜，为君，为父，为玉，为金，为寒，为冰，为大赤，为良马，为老马，为瘠马，为驳马，为木果。",
    en: ["strength, firmness", "horse", "head", "heaven, the circle, the ruler, the father, jade, metal, cold, ice, deep red, a good horse, an old horse, a lean horse, a piebald horse, the fruit of trees"],
    ja: ["健（すこやか・つよい）", "馬", "首"] },
  "坤": { de: "顺", animal: "牛", body: "腹", images: "坤为地，为母，为布，为釜，为吝啬，为均，为子母牛，为大舆，为文，为众，为柄，其于地也为黑。",
    en: ["yielding, devotion", "ox (cow)", "belly", "earth, the mother, cloth, the cauldron, thrift, the level, a cow with her calf, a great cart, pattern, the multitude, a handle; among soils, black soil"],
    ja: ["順（したがう）", "牛", "腹"] },
  "震": { de: "动", animal: "龙", body: "足", images: "震为雷，为龙，为玄黄，为旉，为大涂，为长子，为决躁，为苍筤竹，为萑苇。其于马也，为善鸣，为馵足，为作足，为的颡。其于稼也，为反生。其究为健，为蕃鲜。",
    en: ["movement, arousal", "dragon", "foot", "thunder, the dragon, dark yellow, spreading out, a great road, the eldest son, decisive vehemence, young green bamboo, reeds; among horses, one that neighs well; among crops, those that sprout back"],
    ja: ["動（うごく）", "龍", "足"] },
  "巽": { de: "入", animal: "鸡", body: "股", images: "巽为木，为风，为长女，为绳直，为工，为白，为长，为高，为进退，为不果，为臭。其于人也，为寡发，为广颡，为多白眼，为近利市三倍。其究为躁卦。",
    en: ["penetration, gentleness", "rooster", "thigh", "wood, wind, the eldest daughter, the plumb line, work, white, length, height, advancing and retreating, indecision, scent; among people, thin hair, a broad forehead, a sharp eye for gain"],
    ja: ["入（いる）", "鶏", "股"] },
  "坎": { de: "陷", animal: "豕", body: "耳", images: "坎为水，为沟渎，为隐伏，为矫輮，为弓轮。其于人也，为加忧，为心病，为耳痛，为血卦，为赤。其于马也，为美脊，为亟心，为下首，为薄蹄，为曳。其于舆也，为多眚，为通，为月，为盗。其于木也，为坚多心。",
    en: ["the pit, danger", "pig", "ear", "water, ditches and channels, hiding, bending and straightening, the bow and the wheel; among people, added anxiety; the moon, thieves; among trees, those firm with much heartwood"],
    ja: ["陥（おちいる）", "豕（いのこ）", "耳"] },
  "离": { de: "丽", animal: "雉", body: "目", images: "离为火，为日，为电，为中女，为甲胄，为戈兵。其于人也，为大腹，为乾卦，为鳖，为蟹，为蠃，为蚌，为龟。其于木也，为科上槁。",
    en: ["clinging, brightness", "pheasant", "eye", "fire, the sun, lightning, the middle daughter, armour and helmets, spears and weapons; dryness; the turtle, the crab, the snail, the mussel, the tortoise; among trees, those hollow and dry at the top"],
    ja: ["麗（つく・あきらか）", "雉", "目"] },
  "艮": { de: "止", animal: "狗", body: "手", images: "艮为山，为径路，为小石，为门阙，为果蓏，为阍寺，为指，为狗，为鼠，为黔喙之属。其于木也，为坚多节。",
    en: ["stopping, stillness", "dog", "hand", "the mountain, a bypath, small stones, a gate, fruits and seeds, the gatekeeper, the fingers, the dog, the rat, black-billed birds; among trees, those firm and full of knots"],
    ja: ["止（とまる）", "狗（いぬ）", "手"] },
  "兑": { de: "说", animal: "羊", body: "口", images: "兑为泽，为少女，为巫，为口舌，为毁折，为附决。其于地也，为刚卤。为妾，为羊。",
    en: ["joy, openness", "sheep", "mouth", "the lake, the youngest daughter, the sorceress, mouth and tongue, breaking off, falling and bursting open; among soils, hard salty ground; the concubine, the sheep"],
    ja: ["説（よろこぶ）", "羊", "口"] },
};
const SG_W: Record<Lang, { head: string; de: string; animal: string; body: string; images: string; src: string}> = {
  en: { head: "In the Discussion of the Trigrams", de: "Quality", animal: "Animal", body: "Part of the body", images: "Images", src: "From the Discussion of the Trigrams (Shuo Gua 說卦), one of the Ten Wings; the English is a gloss." },
  zh: { head: "《说卦传》所言", de: "卦德", animal: "动物", body: "身体", images: "取象", src: "据《说卦传》（十翼之一）。" },
  hant: { head: "《說卦傳》所言", de: "卦德", animal: "動物", body: "身體", images: "取象", src: "據《說卦傳》（十翼之一）。" },
  ja: { head: "『説卦伝』による", de: "卦徳", animal: "動物", body: "身体", images: "象（原文）", src: "『説卦伝』（十翼の一つ）より。日本語は要旨です。" },
};

function shuoguaSection(lang: Lang, t: string) {
  const s = SHUOGUA[t], w = SG_W[lang];
  const vals = lang === "en" ? [s.en[0], s.en[1], s.en[2]] : lang === "ja" ? s.ja : [s.de, s.animal, s.body];
  const rows = [[w.de, vals[0]], [w.animal, vals[1]], [w.body, vals[2]]]
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  const quote = `${t}，${s.de}也。${t}为${s.animal}，${t}为${s.body}。`;
  const images = lang === "en"
    ? `<p><b>${esc(w.images)}:</b> ${esc(s.en[3])}.</p><blockquote class="text" lang="zh">${esc(quote)}${esc(s.images)}</blockquote>`
    : `<blockquote class="text"${lang === "ja" ? ' lang="zh"' : ""}>${esc(quote)}${esc(s.images)}</blockquote>`;
  return `<section class="shuogua"><h2>${esc(w.head)}</h2><dl class="zhan">${rows}</dl>${images}<p class="muted small">${esc(w.src)}</p></section>`;
}

export function trigramPage(lang: Lang, slug: string, origin: string) {
  const t = SLUG_TRIGRAM[slug];
  if (!t) return null;
  const w = W[lang];
  const asLower = HEXAGRAMS.filter((h) => h.lower === t), asUpper = HEXAGRAMS.filter((h) => h.upper === t);
  const n = ORDER.indexOf(t) + 1;
  const info = lang === "en"
    ? `${T.trigram_en[t][1]}; in the family, the ${FAMILY_EN[t]}; direction ${DIR_EN[t]} (Later Heaven); Earlier Heaven number ${n}.`
    : lang === "ja" ? `象は${T.trigram_ja[t][2]}、家族では${FAMILY_JA[t]}、先天数 ${n}。`
      : `象${T.nature[t]}，家人为${T.family[t]}，五行${T.elements[t]}，方位${T.directions[t]}，先天数 ${n}，动物象${T.creatures[t]}。`;
  const title = trigramTitle(lang, t);
  const body = `<h1>${esc(title)}</h1><div class="hero">${figure([...T.trigrams[t]], { label: title })}<p>${esc(info)}</p></div>
${essaySection(lang, slug)}
${shuoguaSection(lang, t)}
<h2>${esc(w.asLower)}</h2><ol class="grid">${asLower.map((h) => `<li>${hLink(lang, h.number)}</li>`).join("")}</ol>
<h2>${esc(w.asUpper)}</h2><ol class="grid">${asUpper.map((h) => `<li>${hLink(lang, h.number)}</li>`).join("")}</ol>`;
  return shell({
    lang, origin, title: `${title} · ${w.site}`, path: (l) => `/${l}/trigram/${slug}`, description: essayDesc(lang, title, slug), side: { trigram: t }, ads: true,
    jsonld: articleJsonLd(lang, origin, title, [[w.trigrams, `/${lang}/trigrams`], [title, `/${lang}/trigram/${slug}`]]),
  }, body);
}

export function trigramsIndex(lang: Lang, origin: string) {
  const w = W[lang];
  const title = lang === "en" ? "The eight trigrams" : lang === "ja" ? "八卦" : "八卦";
  return shell({ lang, origin, title: `${title} · ${w.site}`, path: (l) => `/${l}/trigrams`,
    description: lang === "en" ? "The eight trigrams of the I Ching in the Earlier Heaven order, each with its image and the hexagrams it forms." : `${title}：先天八卦之序，各附所成之卦。`,
    jsonld: articleJsonLd(lang, origin, title, [[w.trigrams, `/${lang}/trigrams`]], "CollectionPage") },
    `<h1>${esc(title)}</h1><ol class="grid tri-grid">${ORDER.map((t) => `<li>${tLink(lang, t)}</li>`).join("")}</ol>`);
}

/** Bump when page content or titles change, so Google knows to recrawl. */
const SITEMAP_LASTMOD = "2026-12-29";

export function sitemap(origin: string) {
  const urls: string[] = [];
  for (const l of LANGS) {
    urls.push(`/${l}/`, `/${l}/hexagrams`, `/${l}/trigrams`, almanacPath(l), ...MONTHS.map((_, i) => almanacPath(l, i + 1)), ...LEARN.map((s) => learnPath(l, s)), ...INFO.map((s) => infoPath(l, s)));
    for (const t of ORDER) urls.push(trigramPath(l, t));
    for (let n = 1; n <= 64; n++) {
      urls.push(hexPath(l, n));
      if (INDEXED_LINE_LANGS.has(l)) for (let p = 0; p < 6; p++) urls.push(linePath(l, n, p));
    }
  }
  const altFor = (u: string) => {
    const rest = u.replace(/^\/(en|zh|hant|ja)\//, "");
    const href = (l: Lang) => `${origin}/${l}/${rest}`;
    if (u.includes("/line-")) return ""; // not every language's line pages are indexed
    return LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${htmlLang(l)}" href="${href(l)}"/>`).join("") +
      `<xhtml:link rel="alternate" hreflang="x-default" href="${href("en")}"/>`;
  };
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map((u) => `<url><loc>${origin}${u}</loc>${altFor(u)}<lastmod>${SITEMAP_LASTMOD}</lastmod></url>`).join("\n")}\n</urlset>\n`;
}

/** Page URLs for a cast, so the website, the API and the MCP server can link every part of a reading. */
export function castLinks(lang: Lang, origin: string, chain: any) {
  const n = chain.hexagram.number;
  const h = getByNumber(n);
  const p = chain.moving_position;
  return {
    hexagram: origin + hexPath(lang, n),
    moving_line: p === null ? null : origin + linePath(lang, n, p),
    changed: chain.changed ? origin + hexPath(lang, chain.changed.number) : null,
    lower_trigram: origin + trigramPath(lang, h.lower),
    upper_trigram: origin + trigramPath(lang, h.upper),
  };
}

export function route(path: string, origin: string, now = Date.now()): string | null {
  const am = /^\/(en|zh|hant|ja)\/2027(?:\/(0[1-9]|1[0-2]))?$/.exec(path);
  if (am) {
    const lang = am[1] as Lang, month = am[2] ? Number(am[2]) : null;
    const pg = almanacPage(lang, month, now)!;
    const crumbs: [string, string][] = [[almanacNav(lang), almanacPath(lang)]];
    if (month) crumbs.push([pg.title, almanacPath(lang, month)]);
    return shell({
      lang, origin, title: `${pg.title} · ${W[lang].site}`, description: pg.description, path: (l) => almanacPath(l, month ?? undefined), og: `/og/${(month ? MONTHS[month - 1] : YEAR_ENTRY).n}.png`, ads: true,
      jsonld: articleJsonLd(lang, origin, pg.title, crumbs),
    }, pg.body);
  }
  const lm = /^\/(en|zh|hant|ja)\/learn\/([a-z-]+)$/.exec(path);
  if (lm) {
    const lang = lm[1] as Lang, pg = learnPage(lang, lm[2]);
    return pg && shell({
      lang, origin, title: `${pg.title} · ${W[lang].site}`, description: pg.description, path: (l) => learnPath(l, lm[2]), side: { learn: lm[2] }, ads: true,
      jsonld: articleJsonLd(lang, origin, pg.title, [[W[lang].learn, learnPath(lang, LEARN[0])], [pg.title, learnPath(lang, lm[2])]]),
    }, pg.body.replace('<nav class="prevnext">', `${adUnit(AD_SLOT_INARTICLE)}<nav class="prevnext">`));
  }
  const im = /^\/(en|zh|hant|ja)\/([a-z]+)$/.exec(path);
  const ip = im && infoPage(im[1] as Lang, im[2], origin);
  if (ip) return shell({ lang: im![1] as Lang, origin, title: `${ip.title} · ${W[im![1] as Lang].site}`, description: ip.description, path: (l) => `/${l}/${im![2]}` }, ip.body);
  const m = /^\/(en|zh|hant|ja)\/(hexagrams|trigrams|hexagram\/(\d+)(?:-[a-z-]*)?(?:\/line-([1-6]))?|trigram\/([a-z]+))$/.exec(path);
  if (!m) return null;
  const lang = m[1] as Lang;
  if (m[2] === "hexagrams") return hexagramsIndex(lang, origin);
  if (m[2] === "trigrams") return trigramsIndex(lang, origin);
  if (m[5]) return trigramPage(lang, m[5], origin);
  const n = Number(m[3]);
  if (!(n >= 1 && n <= 64)) return null;
  return m[4] ? linePage(lang, n, Number(m[4]) - 1, origin) : hexagramPage(lang, n, origin);
}
