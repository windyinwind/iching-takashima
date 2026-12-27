// Guide pages ("Learn") and the two sidebars shared by every page: learning links, related
// hexagrams, an interactive hexagram builder, and the 8×8 table of all 64 hexagrams.
import { HEXAGRAMS, LEGGE, T, TRAD } from "./engine/data.ts";
import { SYMBOLS, getByLines, getByNumber, linesOf } from "./engine/core.ts";
import { toHant } from "./engine/hant.ts";
import { ARTICLES, TABLES, zhuxiTable } from "./learn_articles.ts";
import excerptsJson from "./generated/excerpts.json" with { type: "json" };

const EXCERPTS: any = excerptsJson;
import { type Lang, essayOf, figure, hexPath, hexTitle, linePath, trigramPath, trigramTitle } from "./pages.ts";

const zhKey = (l: Lang): "en" | "zh" | "ja" => (l === "hant" ? "zh" : l);

const ORDER = ["乾", "兑", "离", "震", "巽", "坎", "艮", "坤"];
const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// --- relations ---------------------------------------------------------------

export function relations(n: number) {
  const l = linesOf(getByNumber(n));
  return {
    inverse: getByLines([...l].reverse()).number,                      // 综卦: turned upside down
    opposite: getByLines(l.map((x) => 1 - x)).number,                  // 错卦: every line changed
    nuclear: getByLines([l[1], l[2], l[3], l[2], l[3], l[4]]).number,   // 互卦: lines 2-4 and 3-5
    pair: n % 2 ? n + 1 : n - 1,                                        // its partner in the sequence
  };
}

const short = (lang: Lang, n: number) =>
  lang === "en" ? `${n} ${T.hexagram_en[String(n)][0]} ${getByNumber(n).name}` :
    lang === "ja" ? `${n} ${T.hexagram_ja[String(n)][0]}` :
    lang === "hant" ? toHant(`${n} ${getByNumber(n).name}`) : `${n} ${getByNumber(n).name}`;

const mini = (lang: Lang, n: number, hl: number[] = []) =>
  `<a class="hexlink" href="${hexPath(lang, n)}">${figure(linesOf(getByNumber(n)), { small: true, hl, label: hexTitle(lang, n) })}<span>${esc(short(lang, n))}</span></a>`;

// --- learn pages -------------------------------------------------------------

export const LEARN = ["reading-a-hexagram", "lines-and-positions", "the-eight-trigrams", "moving-lines", "takashima-method", "worked-example", "how-to-read-the-text", "related-hexagrams", "takashima-donsho", "yarrow-vs-coins", "ten-wings", "common-mistakes"];
export const learnPath = (lang: Lang, slug: string) => `/${lang}/learn/${slug}`;

const TITLES: Record<string, Record<Lang, string>> = {
  "reading-a-hexagram": { en: "How to read a hexagram", zh: "怎样读一卦", hant: "怎樣讀一卦", ja: "卦の読み方" },
  "lines-and-positions": { en: "Yin, yang and the six positions", zh: "阴阳与六爻之位", hant: "陰陽與六爻之位", ja: "陰陽と六爻の位" },
  "the-eight-trigrams": { en: "The eight trigrams", zh: "八卦", hant: "八卦", ja: "八卦" },
  "moving-lines": { en: "Moving lines and the changed hexagram", zh: "动爻与之卦", hant: "動爻與之卦", ja: "動爻と之卦" },
  "takashima-method": { en: "Takashima’s three-change method", zh: "高岛的略筮法", hant: "高島的略筮法", ja: "高島の略筮法" },
  "worked-example": { en: "A complete cast, stalk by stalk", zh: "一次完整的起卦：逐步拆解", hant: "一次完整的起卦：逐步拆解", ja: "起卦の完全な実例：一歩ずつ" },
  "how-to-read-the-text": { en: "How to read the text", zh: "经文怎么读", hant: "經文怎麼讀", ja: "経文の読み方" },
  "related-hexagrams": { en: "Related hexagrams: inverse, opposite, nuclear", zh: "综卦、错卦、互卦", hant: "綜卦、錯卦、互卦", ja: "綜卦・錯卦・互卦" },
  "takashima-donsho": { en: "Takashima Donshō and his Ekidan", zh: "高岛呑象与《高岛易断》", hant: "高島呑象與《高島易斷》", ja: "高島呑象と『増補高島易断』" },
  "yarrow-vs-coins": { en: "Yarrow stalks, three-change, and three coins", zh: "大衍筮法、高岛略筮与金钱卦的比较", hant: "大衍筮法、高島略筮與金錢卦的比較", ja: "本筮法・略筮法・銭筮（コイン）の違い" },
  "ten-wings": { en: "The Ten Wings: the oldest commentaries", zh: "《十翼》导读：读懂高岛引用的传文", hant: "《十翼》導讀：讀懂高島引用的傳文", ja: "『十翼』入門：高島が引く古典注釈を読む" },
  "common-mistakes": { en: "Five common mistakes when casting", zh: "初学起卦常犯的五个错误", hant: "初學起卦常犯的五個錯誤", ja: "易経の起卦で初心者が陥りやすい五つの誤り" },
};
export const learnTitle = (lang: Lang, slug: string) => TITLES[slug][lang];

const MENG = 4;
const p = (s: string) => `<p>${s}</p>`;
const L = (lang: Lang, slug: string) => `<a href="${learnPath(lang, slug)}">${esc(learnTitle(lang, slug))}</a>`;
const H = (lang: Lang, n: number) => `<a href="${hexPath(lang, n)}">${esc(hexTitle(lang, n))}</a>`;
const fig = (n: number, hl: number[] = []) => figure(linesOf(getByNumber(n)), { hl, label: "" });
const row = (...items: string[]) => `<div class="demo">${items.join("")}</div>`;
const cap = (figHtml: string, text: string) => `<figure>${figHtml}<figcaption>${text}</figcaption></figure>`;
// Deep link into the casting flow: /#cast opens the method step, /#cast=stalks preselects a method.
const castLink = (lang: Lang, text: string, hash = "#cast") => `<p><a class="btn" href="/${lang}/${hash}">${esc(text)}</a></p>`;

function labelledFigure(lang: Lang) {
  const k = zhKey(lang);
  const l = linesOf(getByNumber(MENG));
  const names = { en: ["1 (bottom)", "2", "3", "4", "5", "6 (top)"], zh: ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"], ja: ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"] }[k];
  const yy = { en: ["yin", "yang"], zh: ["阴", "阳"], ja: ["陰", "陽"] }[k];
  const rows = [5, 4, 3, 2, 1, 0].map((i) => `<tr><td>${figure([l[i]], { small: true })}</td><td>${esc(names[i])}</td><td>${esc(yy[l[i]])}</td></tr>`).join("");
  return `<table class="labelled">${rows}</table>`;
}

function trigramTable(lang: Lang) {
  const k = zhKey(lang);
  const head = { en: ["", "Trigram", "Image", "Family", "No."], zh: ["", "卦", "象", "家人", "先天数"], ja: ["", "卦", "象", "家族", "先天数"] }[k];
  const fam: Record<"en" | "zh" | "ja", Record<string, string>> = {
    en: { "乾": "father", "坤": "mother", "震": "eldest son", "巽": "eldest daughter", "坎": "middle son", "离": "middle daughter", "艮": "youngest son", "兑": "youngest daughter" },
    zh: T.family, ja: { "乾": "父", "坤": "母", "震": "長男", "巽": "長女", "坎": "中男", "离": "中女", "艮": "少男", "兑": "少女" },
  };
  const img = (t: string) => (lang === "en" ? T.trigram_en[t][1] : lang === "ja" ? T.trigram_ja[t][2] : T.nature[t]);
  const rows = ORDER.map((t, i) => `<tr><td>${figure([...T.trigrams[t]], { small: true })}</td><td><a href="${trigramPath(lang, t)}">${esc(trigramTitle(lang, t))}</a></td><td>${esc(img(t))}</td><td>${esc(fam[k][t])}</td><td>${i + 1}</td></tr>`).join("");
  return `<table class="tbl"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>`;
}

function body(lang: Lang, slug: string): string {
  const en = lang === "en", ja = lang === "ja", rem = lang === "hant" ? "餘" : "余";
  const t = (e: string, z: string, j: string) => (en ? e : ja ? j : z);
  const qa = (q: string, a: string) => `<h3>${q}</h3>${p(a)}`;
  const faq = (items: string[]) => [`<h2>${t("Frequently asked questions", "常见问题", "よくある質問")}</h2>`, ...items].join("");
  switch (slug) {
    case "takashima-method":
      return [
        p(t("Takashima Kaemon (pen name Donshō, 1832–1914) was a Meiji-era businessman and the best-known I Ching scholar of modern Japan. In <i>Zōho Takashima Ekidan</i> he recommends the abbreviated three-change method for everyday use.",
          "高岛嘉右卫门（号呑象，1832–1914），明治时期实业家，近代日本最著名的易学家。其《増補高島易断》以三变略筮法为日常最宜。",
          "高島嘉右衛門（号は呑象、1832–1914）は明治の実業家で、近代日本で最も知られた易学者。『増補高島易断』で、日常には三変の略筮法が最も適すると説きます。")),
        `<ol class="points">`,
        `<li>${t("Take 50 stalks and set one aside; it stands for the Great Ultimate. 49 remain.", "取五十策，去一不用，象太极；余四十九。", "五十本から一本を除き太極とする。残り四十九本。")}</li>`,
        `<li>${t("Hold your matter in mind. At the moment of greatest focus, split the 49 into two bundles without aiming.", "默念所占之事，至诚之际随手分为二。", "占う事を念じ、至誠の極みで無心に二つに分ける。")}</li>`,
        `<li>${t("Take one stalk from the right bundle and hold it between the fingers of the left hand.", "自右手取一策挂于左手小指。", "右手の束から一本取り、左手の小指に挟む。")}</li>`,
        `<li>${t("Count the left bundle off in eights. The remainder (0–7) plus the held stalk gives 1–8: the Earlier Heaven number of the <b>lower</b> trigram.", "左手之策八八数之，余数加挂一之一策，得一至八，按先天数定<b>下卦</b>。", "左手の束を八本ずつ払い、余り（〇〜七）に小指の一本を加えて一〜八。先天数で<b>下卦</b>を定める。")}</li>`,
        `<li>${t("Do it again for the <b>upper</b> trigram.", "再分一次，定<b>上卦</b>。", "もう一度行い<b>上卦</b>を定める。")}</li>`,
        `<li>${t("A third time, count off in sixes: 1–6 gives the <b>moving line</b>.", "第三次六六数之，得一至六，定<b>动爻</b>。", "三回目は六本ずつ払い、一〜六で<b>動爻</b>を定める。")}</li></ol>`,
        `<h2>${t("One change in slow motion", "一变，慢动作", "一変をスローモーションで")}</h2>`,
        p(t("Every change uses the same hand movements. Here is one change slowed right down — the first two changes count in eights, the third in sixes; everything else is identical.",
          "每一变的手法都相同。把一变放慢来看——前两变八八数，第三变六六数，其余全同。",
          "どの変も手の動きは同じです。一変をゆっくり分解します――最初の二変は八本ずつ、三変目は六本ずつ数え、それ以外はまったく同じです。")),
        `<ol class="points">`,
        `<li>${t("<b>Gather all 49 stalks.</b> Each change starts again from the full 49 — the set-aside stalk stays aside for the whole cast.", "<b>集齐四十九策。</b>每一变都重新从完整的四十九策开始；去掉的那一策在整个起卦过程中始终不用。", "<b>四十九本を集める。</b>どの変も完全な四十九本から改めて始めます。除いた一本は起卦の間ずっと使いません。")}</li>`,
        `<li>${t("<b>Hold your matter in mind, then split.</b> At the moment of greatest focus, divide the 49 into two bundles with the right thumb, without aiming at any number.", "<b>默念所问，随手分二。</b>至诚专注之际，用右手拇指把四十九策分为两堆，不瞄着任何数字。", "<b>占う事を念じ、無心に分ける。</b>最も集中した瞬間に、右手の親指で四十九本を二つに分けます。数を狙ってはいけません。")}</li>`,
        `<li>${t("<b>Take one from the right bundle.</b> Hold it in the left hand — this is the “hung” stalk. It is the only part the right bundle plays in this method: its other stalks are not counted.", "<b>自右堆取一策。</b>挂于左手——这就是「挂一」。右堆在本法中只起这一个作用：其余的策并不数。", "<b>右の束から一本取る。</b>左手に挟みます。これが「掛一」です。右の束がこの方法で果たす役割はこれだけで、残りは数えません。")}</li>`,
        `<li>${t("<b>Count the left bundle off in eights.</b> Lay the groups of eight aside one by one until fewer than eight remain. (In the third change, count in sixes instead.)", "<b>左堆八八数之。</b>一组组八策放下，直到余下不足八策。（第三变改作六六数。）", "<b>左の束を八本ずつ数える。</b>八本の組を一つずつ脇に置き、八本未満が残るまで続けます。（三変目では六本ずつ。）")}</li>`,
        `<li>${t("<b>Note the remainder: 0 to 7.</b> If the bundle divides exactly, the remainder is 0 — that is a valid result, not a mistake.", "<b>记下余数：0 至 7。</b>若恰好数尽，余数为 0——这是有效结果，不是出错。", "<b>余りを記録する：〇〜七。</b>ちょうど割り切れたら余りは〇。それは誤りではなく、有効な結果です。")}</li>`,
        `<li>${t("<b>Add the hung stalk: remainder + 1.</b> The answer of this change is a number from 1 to 8 (in the third change, 1 to 6). Never use the remainder on its own.", "<b>加挂一：余数 + 1。</b>这一变的得数是 1 至 8（第三变为 1 至 6）。绝不能只用余数。", "<b>掛一を加える：余り＋1。</b>この変の答えは一〜八（三変目では一〜六）です。余りだけを使ってはいけません。")}</li>`,
        `<li>${t("<b>Look the number up.</b> In the first two changes it is an Earlier Heaven number and names a trigram — see " + L(lang, "the-eight-trigrams") + ". In the third change it names the moving line, counted from the bottom.", "<b>查这个数。</b>前两变中，它是先天数，对应一个三画卦——见" + L(lang, "the-eight-trigrams") + "。第三变中，它定动爻，自下而上数。", "<b>その数を引く。</b>最初の二変では先天数として一つの小成卦を定めます――" + L(lang, "the-eight-trigrams") + "参照。三変目では、下から数えた動爻を定めます。")}</li></ol>`,
        p(t("<b>Takashima’s own example.</b> Left-hand counts 21, 22, 16: 21 → remainder 5, +1 = 6 = Kan; 22 → remainder 6, +1 = 7 = Gen; 16 counted by sixes → remainder 4, +1 = 5. Kan below Gen is Meng, moving line 5, changing to Huan. It is the reading he made for his friend Fukuhara Minoru on his appointment as Governor of Okinawa.",
          `<b>高岛自己的占例。</b>左手 21、22、16 策：21 ${rem} 5 加 1 得 6 为坎；22 ${rem} 6 加 1 得 7 为艮；16 六六数之${rem} 4 加 1 得 5。下坎上艮为蒙，动五爻，之涣。即高岛为友人福原实赴任冲绳县知事所占。`,
          "<b>高島自身の占例。</b>左手 21・22・16 本：21 は余り 5 で＋1＝6、坎。22 は余り 6 で＋1＝7、艮。16 は六本ずつで余り 4、＋1＝5。下坎上艮で蒙、五爻動いて渙に之く。友人福原実の沖縄県知事赴任に際しての占いです。")),
        row(cap(fig(MENG, [4]), H(lang, MENG)), `<span class="arrow">→</span>`, cap(fig(59, [4]), H(lang, 59))),
        `<h2>${t("What the shortcut costs", "简化的代价", "簡略化の代償")}</h2>`,
        p(t("Takashima keeps the yarrow stalks and the Earlier Heaven numbers of the classical rite, but compresses its 18 changes into 3. The shortcut has a fixed price: where the classical method lets the number of moving lines fall where it may — none to six — his method always gives exactly one, and the reading turns on that single line.",
          "高岛保留了古法的蓍草与先天数，只把十八变压缩为三变。简化的代价是固定的：古法动爻之数听其自然，零至六个不定；略筮则恒得一动爻，全卦的读法系于这一爻。",
          "高島は古法の筮竹と先天数を保ちながら、十八変を三変に圧縮しました。その代償は固定です。古法では動爻の数は〇〜六と自然に委ねられますが、略筮では必ず一つとなり、読みはその一爻に懸かります。")),
        p(t("For the odds of each method, and how evenly a real hand splits the stalks, see " + L(lang, "yarrow-vs-coins") + ".", "各种方法的概率，以及人手分策究竟有多均匀，见" + L(lang, "yarrow-vs-coins") + "。", "それぞれの方法の確率や、人の手がどれほど均等に分けられるかは、" + L(lang, "yarrow-vs-coins") + "をご覧ください。")),
        faq([
          qa(t("Why are 49 stalks used, out of 50?", "五十策为何只用四十九？", "五十本のうち四十九本を使うのはなぜですか？"),
            t("One stalk is set aside and not used; it stands for the Great Ultimate. The remaining 49 are the ones divided and counted.", "去一策不用，象太极；所分所数的，是余下的四十九策。", "一本を除いて使わず、太極を象ります。分けて数えるのは残りの四十九本です。")),
          qa(t("Why count off in eights, and then in sixes?", "为何先八八数、后六六数？", "なぜ八本ずつ、次に六本ずつ数えるのですか？"),
            t("Eights because there are eight trigrams: the count gives an Earlier Heaven number from 1 to 8, which names a trigram. Sixes because a hexagram has six lines: the count gives 1 to 6, which names the moving line.", "八八数，因卦有八：得数一至八，按先天数定一卦。六六数，因一卦六爻：得数一至六，定动爻。", "八本ずつは、卦が八つあるからです。得られた一〜八の数が先天数として一卦を定めます。六本ずつは、一卦が六爻だからで、一〜六が動爻を定めます。")),
        ]),
        p(`<a class="btn" href="/${lang}/#cast=stalks">${esc(t("Split the stalks yourself", "亲手分筮竹起一卦", "自分で筮竹を分ける"))}</a>`),
      ].join("");
    case "worked-example":
      return workedExample(lang);
    case "how-to-read-the-text":
      return howToReadTheText(lang);
    default:
      return article(lang, slug);
  }
  return "";
}

function workedExample(lang: Lang): string {
  const en = lang === "en", ja = lang === "ja", remChar = lang === "hant" ? "餘" : "余";
  const t = (e: string, z: string, j: string) => (en ? e : ja ? j : z);
  const meng = getByNumber(MENG), huan = getByNumber(59);
  const jq = (n: number) => esc(lang === "en" ? LEGGE[String(n)].judgment : lang === "ja" || lang === "hant" ? TRAD[String(n)].judgment : getByNumber(n).judgment);
  const line5 = lang === "en" ? esc(LEGGE["4"].lines[4]) : lang === "ja" ? `六五。${esc(TRAD["4"].lines[4])}` : `六五：${esc(lang === "hant" ? TRAD["4"].lines[4] : meng.lines[4])}`;
  const tkParas: string[] = EXCERPTS["4"]?.["4"]?.zh ?? [];
  const changeTable = (left: number, mod: number, result: string) => {
    const right = 49 - left, rem = left % mod, groups = Math.floor(left / mod);
    const head = [t("Item", "项目", "項目"), t("Count", "数目", "数")];
    const rows: [string, string][] = [
      [t("Stalks in play", "所用之策", "使う筮竹"), "49"],
      [t("Left bundle (the one counted)", "左手（天策，所数）", "左手の束（数える方）"), String(left)],
      [t("Right bundle (not counted)", "右手（地策，不数）", "右手の束（数えない）"), String(right)],
      [t("Taken from the right and hung", "自右取一挂一", "右から取り掛ける"), "1"],
      [t(`Counted off in ${mod === 8 ? "eights" : "sixes"}`, mod === 8 ? "八八数之" : "六六数之", mod === 8 ? "八本ずつ払う" : "六本ずつ払う"), `${left} = ${mod} × ${groups} + ${rem}`],
      [t("Remainder", "余数", "余り"), String(rem)],
      [t("Remainder + the hung stalk", "余数 + 挂一", "余り＋掛一"), `${rem} + 1 = ${rem + 1}`],
      [t("Result of this change", "本变得数", "この変の結果"), result],
    ];
    return `<table class="tbl"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</tbody></table>`;
  };
  const ex = (counts: string, steps: string[], result: string) =>
    `<p>${counts}</p><details><summary>${t("Show the answer", "看答案", "答えを見る")}</summary>${steps.map((s) => p(s)).join("")}${p(result)}</details>`;
  return [
    p(t("This page takes one real cast apart from the first stalk to the finished reading, slowly enough to follow with your own hands. The cast is Takashima’s own recorded example — the reading he made for his friend Fukuhara Minoru on his appointment as Governor of Okinawa. His three left-hand counts were <b>21, 22, 16</b>. If any step is unclear, the method itself is summarised in " + L(lang, "takashima-method") + ".",
      "这一页把一次真实的起卦从第一策拆到读完，慢到可以跟着亲手做。所用占例是高岛本人记录下来的那一次——他为友人福原实赴任冲绳县知事所占。三变的左手根数是 <b>21、22、16</b>。哪一步不清楚，方法本身见" + L(lang, "takashima-method") + "。",
      "このページでは、実際の起卦を最初の筮竹から読み終えるまで、手を動かしながら追える速さで分解します。題材は高島自身が記録した占例――友人・福原実の沖縄県知事赴任に際しての占いです。三変の左手の数は <b>21・22・16</b> でした。分からない手順があれば、方法そのものは" + L(lang, "takashima-method") + "にまとめてあります。")),
    `<h2>${t("Before the first split", "第一次分筮之前", "最初に分ける前に")}</h2>`,
    p(t("Lay out <b>50 stalks</b>. Set <b>one aside and do not use it</b>: it stands for the Great Ultimate. <b>49 stalks</b> are in play for every change. Settle on one matter, hold it silently in mind, and let go of wanting a particular answer — the preparation is part of the method, and this site’s home page walks through it before every cast.",
      "备好<b>五十策</b>。<b>取出一策不用</b>，象太极。每一变所用的都是<b>四十九策</b>。先定下一件事，默念于心，放下对某种结果的期待——准备功夫本身就是方法的一部分，本站首页在每次起卦前都会带你走一遍。",
      "<b>五十本</b>を用意します。<b>一本を取り分けて使わない</b>：太極を象ります。どの変でも使うのは<b>四十九本</b>です。一つの事を定め、心の中で静かに念じ、望む答えへの執着を手放してください――心の準備も方法の一部で、このサイトのホームでは起卦のたびにその手順を案内します。")),
    `<h2>${t("Change 1: the lower trigram", "第一变：下卦", "一変目：下卦")}</h2>`,
    p(t("Split the 49 without aiming. Suppose — as in Takashima’s cast — the left bundle comes to <b>21</b> and the right bundle to <b>28</b>. Take <b>one stalk from the right bundle</b> and hold it in your left hand. Then count the <b>left bundle only</b>, off in eights: 21 = 8 × 2 + 5, so the remainder is 5. In this abbreviated method the right bundle is never counted — beyond the one stalk taken from it, it plays no part. Add the hung stalk: 5 + 1 = <b>6</b>. Earlier Heaven number 6 is <b>Kan 坎</b>, water. That is the lower trigram.",
      `把四十九策随手分二。设如高岛此占，左手得 <b>21</b>，右手得 <b>28</b>。<b>自右手取一策</b>挂于左手。然后只数<b>左手</b>，八八数之：21 = 8 × 2 + 5，${remChar} 5。略筮法中右手之策从不计数——除取出的那一策外，它不起任何作用。加挂一：5 + 1 = <b>6</b>。先天数 6 为<b>坎</b>，象水。此为下卦。`,
      "四十九本を無心に分けます。高島の占いのように、左の束が <b>21</b> 本、右の束が <b>28</b> 本だったとします。<b>右の束から一本</b>を取り、左手に挟みます。次に<b>左の束だけ</b>を八本ずつ数えます：21 ＝ 8 × 2 ＋ 5 で、余りは 5。この略筮法では右の束は決して数えません――取り出した一本を除けば、役割はありません。掛一を加えます：5 ＋ 1 ＝ <b>6</b>。先天数 6 は<b>坎</b>、水の象。これが下卦です。")),
    changeTable(21, 8, t("Earlier Heaven 6 → Kan 坎, the lower trigram", "先天数 6 → 坎，为下卦", "先天数 6 → 坎、下卦")),
    row(cap(figure([...T.trigrams["坎"]]), t("Lower trigram: Kan 坎 — water", "下卦：坎——水", "下卦：坎――水"))),
    `<table class="tbl"><thead><tr><th>${t("Earlier Heaven number", "先天数", "先天数")}</th><th>${t("Trigram", "卦", "卦")}</th><th>${t("Image", "象", "象")}</th></tr></thead><tbody>` +
      [6, 7].map((n) => { const tr = ORDER[n - 1]; return `<tr><td>${n}</td><td><a href="${trigramPath(lang, tr)}">${esc(trigramTitle(lang, tr))}</a></td><td>${esc(lang === "en" ? T.trigram_en[tr][1] : lang === "ja" ? T.trigram_ja[tr][2] : T.nature[tr])}</td></tr>`; }).join("") +
      `</tbody></table>`,
    p(t("Only the two numbers that occur in this cast are listed here; the full table of eight is in " + L(lang, "the-eight-trigrams") + ".",
      "这里只列本占出现的两个数；八卦全表见" + L(lang, "the-eight-trigrams") + "。",
      "ここにはこの占いで出た二つの数だけを挙げます。八つの全体表は" + L(lang, "the-eight-trigrams") + "にあります。")),
    `<h2>${t("Change 2: the upper trigram", "第二变：上卦", "二変目：上卦")}</h2>`,
    p(t("Gather the 49 again — every change starts from the full set. Split without aiming; this time the left bundle is <b>22</b> (right bundle 27). Take one from the right, count the left in eights: 22 = 8 × 2 + 6, remainder 6, plus the hung stalk = <b>7</b>. Earlier Heaven 7 is <b>Gen 艮</b>, mountain — the upper trigram. Kan below and Gen above: the hexagram is complete, and it is " + H(lang, MENG) + ".",
      `重新集齐四十九策——每一变都从全数开始。随手分二，这次左手得 <b>22</b>（右手 27）。自右取一，左手八八数之：22 = 8 × 2 + 6，${remChar} 6，加挂一 = <b>7</b>。先天数 7 为<b>艮</b>，象山——上卦。下坎上艮，卦已成形，即` + H(lang, MENG) + "。",
      "四十九本を再び集めます――どの変も全数から始めます。無心に分けると、今度は左の束が <b>22</b> 本（右は 27 本）。右から一本取り、左を八本ずつ数えます：22 ＝ 8 × 2 ＋ 6、余り 6、掛一を加えて <b>7</b>。先天数 7 は<b>艮</b>、山の象――上卦です。下に坎、上に艮で卦が完成しました。" + H(lang, MENG) + "です。")),
    changeTable(22, 8, t("Earlier Heaven 7 → Gen 艮, the upper trigram", "先天数 7 → 艮，为上卦", "先天数 7 → 艮、上卦")),
    row(cap(fig(MENG), H(lang, MENG))),
    `<h2>${t("Change 3: the moving line", "第三变：动爻", "三変目：動爻")}</h2>`,
    p(t("Gather the 49 a third time and split; the left bundle is <b>16</b> (right bundle 33). Take one from the right as before, but now count the left bundle <b>in sixes</b>, because a hexagram has six lines: 16 = 6 × 2 + 4, remainder 4, plus the hung stalk = <b>5</b>. The moving line is <b>line 5</b>, counted from the bottom. Flip that one line — in Meng it is yin, so it becomes yang — and the hexagram changes into " + H(lang, 59) + ".",
      `第三次集齐四十九策分二，左手得 <b>16</b>（右手 33）。照例自右取一，但这次左手<b>六六数之</b>，因一卦有六爻：16 = 6 × 2 + 4，${remChar} 4，加挂一 = <b>5</b>。动爻为<b>第五爻</b>，自下而上数。把这一爻翻转——蒙卦五爻为阴，变为阳——卦即变为` + H(lang, 59) + "。",
      "三度目に四十九本を集めて分けると、左の束は <b>16</b> 本（右は 33 本）。同じく右から一本取りますが、今度は左の束を<b>六本ずつ</b>数えます。一卦は六爻だからです：16 ＝ 6 × 2 ＋ 4、余り 4、掛一を加えて <b>5</b>。動爻は下から数えて<b>五爻</b>です。その一爻を反転させます――蒙の五爻は陰なので陽になります――すると卦は" + H(lang, 59) + "に変わります。")),
    changeTable(16, 6, t("Line 5 moves", "第五爻动", "五爻が動く")),
    row(cap(fig(MENG, [4]), H(lang, MENG)), `<span class="arrow">→</span>`, cap(fig(59, [4]), H(lang, 59))),
    `<h2>${t("Reading this cast, in order", "按顺序读这一卦", "この卦を順序どおりに読む")}</h2>`,
    p(t("Takashima’s method gives exactly one moving line, and the reading has a fixed order: <b>the judgment, then the moving line, then the changed hexagram</b> as background. Here is that order applied to the cast you have just built. How to read each piece of text — its picture, its verdict words, how they connect — is its own lesson: " + L(lang, "how-to-read-the-text") + ".",
      "高岛略筮恒得一动爻，读法次序固定：<b>先卦辞，次动爻，再以之卦为参照</b>。下面就把这个次序用到刚刚起成的这一卦上。经文本身怎么读——象、断语、二者的连接——另有一课：" + L(lang, "how-to-read-the-text") + "。",
      "高島の略筮では動爻は必ず一つで、読む順序は決まっています：<b>まず卦辞、次に動爻、最後に之卦を参考として</b>。その順序を、今立てたばかりのこの卦に当てはめます。経文そのものの読み方――絵・断語・そのつながり――は別の課です：" + L(lang, "how-to-read-the-text") + "。")),
    `<h3>${t("Step 1 — the judgment of Meng", "第一步——蒙卦卦辞", "第一歩――蒙の卦辞")}</h3>`,
    `<blockquote class="text">${jq(4)}</blockquote>`,
    p(t("The judgment speaks for the whole situation: a beginner who comes sincerely to be taught will be taught; one who keeps asking again and again will not. Keep that sentence in mind — it comes back in " + L(lang, "common-mistakes") + ".",
      "卦辞总说全卦之势：诚心来求教的初学者，会得到教导；一再追问的，则不会。记住这句话——它在" + L(lang, "common-mistakes") + "里还会出现。",
      "卦辞は状況全体を述べます。誠実に教えを請う初心者は教えられますが、何度も問い直す者は教えられません。この一文を覚えておいてください――" + L(lang, "common-mistakes") + "にも再び登場します。")),
    `<h3>${t("Step 2 — the moving line: Meng, line 5", "第二步——动爻：蒙卦六五", "第二歩――動爻：蒙の六五")}</h3>`,
    `<blockquote class="text">${line5}</blockquote>`,
    p(t(`This is the line the whole reading turns on, and it has a page of its own: <a href="${linePath(lang, MENG, 4)}">Meng, line 5</a>. Structurally it is a yin line in a yang place (out of place), but it is central — the middle of the upper trigram, the ruler’s place — and it answers the strong yang line 2 below it. Takashima reads it as a young ruler who knows his own inexperience and trusts a worthy minister.`,
      `全卦的读法系于这一爻，它有自己的页面：<a href="${linePath(lang, MENG, 4)}">蒙卦六五</a>。从结构看，它是阴爻居阳位（不当位），但得中——居上卦之中、君位——且下应刚健的九二。高岛释之为：幼主自知年少，信任贤臣。`,
      `読み全体が懸かるのはこの爻で、専用のページがあります：<a href="${linePath(lang, MENG, 4)}">蒙・六五</a>。構造上は陰爻が陽位にあって位を得ませんが、中を得ており――上卦の真ん中、君の位です――下の剛健な九二と応じます。高島はこれを、若い君主が自らの未熟さを知り、賢臣を信任する象と読みます。`)),
    ...(tkParas.length ? [
      `<h3>${t("What Takashima himself wrote on this line", "高岛本人对此爻的原注", "高島自身によるこの爻への注")}</h3>`,
      ...(lang === "zh" || lang === "hant" ? [] : [p(t("The commentary is shown in its original Chinese text, as elsewhere on this site.", "原注以汉文原文呈现，与本站其他页面同例。", "解釈は他のページと同様、漢文の原文で示します。"))]),
      ...tkParas.slice(0, 2).map((para) => `<p${lang === "hant" ? "" : ' lang="zh"'}>${esc(para)}</p>`),
    ] : []),
    `<h3>${t("Step 3 — the changed hexagram: Huan", "第三步——之卦：涣", "第三歩――之卦：渙")}</h3>`,
    `<blockquote class="text">${jq(59)}</blockquote>`,
    p(t("Read the changed hexagram last and lightly: it is the background the situation moves toward — here, dispersion giving way to a gathering around a centre — not a second answer competing with the first. The full page is " + H(lang, 59) + ".",
      "之卦最后读、轻轻读：它是事情趋向的背景——此处是涣散之后向中心凝聚——而不是与本卦竞争的第二个答案。全文见" + H(lang, 59) + "。",
      "之卦は最後に、軽く読みます。事が向かう先の背景――ここでは散らかったものが中心へ集まっていく流れ――であり、本卦と競う第二の答えではありません。全文は" + H(lang, 59) + "にあります。")),
    p(t("<b>The case.</b> Fukuhara Minoru was about to take up his post as Governor of Okinawa — a man in his forties and a former army officer, going to govern a place whose people and customs he did not know. Takashima’s reading turned on line 5: govern as the “simple lad” of the line, by trusting and listening to the experienced people under him, and it will go well. Whether you believe the reading or not, notice its shape: one hexagram, one line, one plain piece of counsel drawn from the text.",
      "<b>占例本身。</b>福原实当时正要赴任冲绳县知事——他已四十出头，军人出身，要去治理一个风俗人情全然陌生的地方。高岛的断语系于五爻：以爻辞中「童蒙」的姿态施政，信任并倾听手下有经验的人，便会顺利。信与不信在你，但请留意它的形态：一卦、一爻、一句从经文里得出的朴素劝告。",
      "<b>占例そのもの。</b>福原実は四十代の軍人出身で、風俗も人情も知らない沖縄へ、県知事として赴任するところでした。高島の読みは五爻に懸かりました。爻辞の「童蒙」の姿勢で政を行い、経験ある部下を信任して耳を傾ければ、うまくいく。信じるかどうかは別として、その形に注目してください。一卦、一爻、経文から得た一つの素直な助言です。")),
    `<h2>${t("Practice: three casts to work out yourself", "练习：自己算三卦", "練習：自分で三つの卦を立ててみる")}</h2>`,
    p(t("For each cast you are given the three left-hand counts, exactly as a caster would record them. Work out the hexagram, the moving line and the changed hexagram before opening the answer. All three answers were produced by this site’s own casting engine.",
      "每题给出三个左手根数，正如起卦者所记录的。先自己算出本卦、动爻与之卦，再打开答案。三个答案均由本站自己的起卦引擎算出。",
      "各問では、起卦者が記録する通りの左手の数を三つ示します。答えを開く前に、本卦・動爻・之卦を自分で出してください。三つの答えはいずれもこのサイト自身の起卦エンジンで算出しました。")),
    `<h3>${t("Exercise 1", "练习一", "練習一")}</h3>`,
    ex(t("Left-hand counts: <b>10, 17, 23</b>.", "左手根数：<b>10、17、23</b>。", "左手の数：<b>10・17・23</b>。"),
      [t("Change 1: 10 = 8 × 1 + 2, remainder 2, + 1 = 3 → Earlier Heaven 3 is Li 離, the lower trigram.", `第一变：10 = 8 × 1 + 2，${remChar} 2，加 1 = 3 → 先天数 3 为离，下卦。`, "一変目：10 ＝ 8 × 1 ＋ 2、余り 2、＋1 ＝ 3 → 先天数 3 は離、下卦。"),
       t("Change 2: 17 = 8 × 2 + 1, remainder 1, + 1 = 2 → Earlier Heaven 2 is Dui 兌, the upper trigram. Dui over Li is " + H(lang, 49) + ".", `第二变：17 = 8 × 2 + 1，${remChar} 1，加 1 = 2 → 先天数 2 为兑，上卦。下离上兑为` + H(lang, 49) + "。", "二変目：17 ＝ 8 × 2 ＋ 1、余り 1、＋1 ＝ 2 → 先天数 2 は兌、上卦。下に離、上に兌で" + H(lang, 49) + "。"),
       t("Change 3: 23 = 6 × 3 + 5, remainder 5, + 1 = 6 → line 6 moves.", `第三变：23 = 6 × 3 + 5，${remChar} 5，加 1 = 6 → 上爻动。`, "三変目：23 ＝ 6 × 3 ＋ 5、余り 5、＋1 ＝ 6 → 上爻が動く。")],
      t(`Result: <b>${esc(hexTitle(lang, 49))}</b>, <a href="${linePath(lang, 49, 5)}">line 6 moving</a>, changing to <b>${esc(hexTitle(lang, 13))}</b> — ${H(lang, 13)}.`, `结果：<b>${esc(hexTitle(lang, 49))}</b>，<a href="${linePath(lang, 49, 5)}">上爻动</a>，之<b>${esc(hexTitle(lang, 13))}</b>——${H(lang, 13)}。`, `結果：<b>${esc(hexTitle(lang, 49))}</b>、<a href="${linePath(lang, 49, 5)}">上爻が動き</a>、之卦は<b>${esc(hexTitle(lang, 13))}</b>――${H(lang, 13)}。`)),
    `<h3>${t("Exercise 2", "练习二", "練習二")}</h3>`,
    ex(t("Left-hand counts: <b>40, 8, 12</b>. Watch the remainders on this one.", "左手根数：<b>40、8、12</b>。这一题请特别留意余数。", "左手の数：<b>40・8・12</b>。この問では余りに注意してください。"),
      [t("Change 1: 40 = 8 × 5 + 0, remainder 0, + 1 = 1 → Earlier Heaven 1 is Qian 乾, the lower trigram. A remainder of 0 is valid: it is the +1 that turns it into a usable number.", `第一变：40 = 8 × 5 + 0，${remChar} 0，加 1 = 1 → 先天数 1 为乾，下卦。${remChar} 0 是有效的：正是那 +1 把它变成可用的数。`, "一変目：40 ＝ 8 × 5 ＋ 0、余り 0、＋1 ＝ 1 → 先天数 1 は乾、下卦。余り 0 は有効です。その＋1 が使える数に変えます。"),
       t("Change 2: 8 = 8 × 1 + 0, remainder 0, + 1 = 1 → Qian 乾 again, the upper trigram. Qian over Qian is " + H(lang, 1) + ".", `第二变：8 = 8 × 1 + 0，${remChar} 0，加 1 = 1 → 仍为乾，上卦。下乾上乾为` + H(lang, 1) + "。", "二変目：8 ＝ 8 × 1 ＋ 0、余り 0、＋1 ＝ 1 → 再び乾、上卦。下も上も乾で" + H(lang, 1) + "。"),
       t("Change 3: 12 = 6 × 2 + 0, remainder 0, + 1 = 1 → line 1 moves.", `第三变：12 = 6 × 2 + 0，${remChar} 0，加 1 = 1 → 初爻动。`, "三変目：12 ＝ 6 × 2 ＋ 0、余り 0、＋1 ＝ 1 → 初爻が動く。")],
      t(`Result: <b>${esc(hexTitle(lang, 1))}</b>, <a href="${linePath(lang, 1, 0)}">line 1 moving</a>, changing to <b>${esc(hexTitle(lang, 44))}</b> — ${H(lang, 44)}.`, `结果：<b>${esc(hexTitle(lang, 1))}</b>，<a href="${linePath(lang, 1, 0)}">初爻动</a>，之<b>${esc(hexTitle(lang, 44))}</b>——${H(lang, 44)}。`, `結果：<b>${esc(hexTitle(lang, 1))}</b>、<a href="${linePath(lang, 1, 0)}">初爻が動き</a>、之卦は<b>${esc(hexTitle(lang, 44))}</b>――${H(lang, 44)}。`)),
    `<h3>${t("Exercise 3", "练习三", "練習三")}</h3>`,
    ex(t("Left-hand counts: <b>27, 35, 20</b>.", "左手根数：<b>27、35、20</b>。", "左手の数：<b>27・35・20</b>。"),
      [t("Change 1: 27 = 8 × 3 + 3, remainder 3, + 1 = 4 → Earlier Heaven 4 is Zhen 震, the lower trigram.", `第一变：27 = 8 × 3 + 3，${remChar} 3，加 1 = 4 → 先天数 4 为震，下卦。`, "一変目：27 ＝ 8 × 3 ＋ 3、余り 3、＋1 ＝ 4 → 先天数 4 は震、下卦。"),
       t("Change 2: 35 = 8 × 4 + 3, remainder 3, + 1 = 4 → Zhen 震 again, the upper trigram. Zhen over Zhen is " + H(lang, 51) + ".", `第二变：35 = 8 × 4 + 3，${remChar} 3，加 1 = 4 → 仍为震，上卦。下震上震为` + H(lang, 51) + "。", "二変目：35 ＝ 8 × 4 ＋ 3、余り 3、＋1 ＝ 4 → 再び震、上卦。下も上も震で" + H(lang, 51) + "。"),
       t("Change 3: 20 = 6 × 3 + 2, remainder 2, + 1 = 3 → line 3 moves.", `第三变：20 = 6 × 3 + 2，${remChar} 2，加 1 = 3 → 三爻动。`, "三変目：20 ＝ 6 × 3 ＋ 2、余り 2、＋1 ＝ 3 → 三爻が動く。")],
      t(`Result: <b>${esc(hexTitle(lang, 51))}</b>, <a href="${linePath(lang, 51, 2)}">line 3 moving</a>, changing to <b>${esc(hexTitle(lang, 55))}</b> — ${H(lang, 55)}.`, `结果：<b>${esc(hexTitle(lang, 51))}</b>，<a href="${linePath(lang, 51, 2)}">三爻动</a>，之<b>${esc(hexTitle(lang, 55))}</b>——${H(lang, 55)}。`, `結果：<b>${esc(hexTitle(lang, 51))}</b>、<a href="${linePath(lang, 51, 2)}">三爻が動き</a>、之卦は<b>${esc(hexTitle(lang, 55))}</b>――${H(lang, 55)}。`)),
    `<h2>${t("Mistakes of the hand", "手法上的常见错误", "手順でよくある間違い")}</h2>`,
    `<ul class="points">`,
    `<li>${t("<b>Aiming the split.</b> Trying to split at a “lucky” place, or deliberating over the bundles, breaks the method at its root: the split is made at the moment of greatest focus, without deliberation. If you caught yourself aiming, that cast is spent. Settle yourself and begin the whole cast again.", "<b>分筮时瞄着分。</b>想分在「吉利」的位置，或对着两堆迟疑斟酌，是从根本上破坏方法：分筮要在至诚专注之际随手为之，不加思量。若发现自己在瞄，这一卦已经作废。先静下来，再从头起过。", "<b>狙って分ける。</b>「縁起の良い」場所で分けようとしたり、束の前で迷ったりすると、方法の根幹が崩れます。分けるのは最も集中した瞬間に、無心で。狙ってしまったらその起卦は無効です。心を静めて、初めからやり直してください。")}</li>`,
    `<li>${t("<b>Forgetting the hung stalk.</b> The remainder alone is never the answer: 0–7 becomes 1–8 only after adding the stalk you took from the right bundle. Skip the +1 and every trigram shifts by one.", "<b>忘记挂一。</b>余数本身永远不是答案：0–7 必须加上自右堆取出的那一策，才成为 1–8。漏掉这个 +1，每一卦都会错位一格。", "<b>掛一を忘れる。</b>余りだけが答えになることは決してありません。〇〜七は、右の束から取った一本を加えて初めて一〜八になります。＋1 を省くと、すべての卦が一つずつずれます。")}</li>`,
    `<li>${t("<b>Counting the right bundle.</b> In this abbreviated method only the left bundle is counted; the right bundle contributes exactly one stalk. Counting both is the classical rite’s business, not this one’s.", "<b>去数右手。</b>略筮法中只数左手；右手只贡献一策。两堆都数是古法大衍的事，不是本法的。", "<b>右の束を数える。</b>この略筮法で数えるのは左の束だけです。右の束の寄与はちょうど一本。両方を数えるのは古法の大衍の仕事で、この方法の仕事ではありません。")}</li>`,
    `<li>${t("<b>Building the hexagram top-down.</b> The first change gives the <i>lower</i> trigram and the second the <i>upper</i>; lines are counted from the bottom. Swap the trigrams and you are reading a different hexagram — Meng with Gen below and Kan above would be Jian, not Meng.", "<b>自上而下成卦。</b>第一变成<i>下</i>卦，第二变成<i>上</i>卦；爻自下而上数。上下易位，读的就是另一卦——下艮上坎是蹇，不是蒙。", "<b>卦を上から組み立てる。</b>一変目は<i>下</i>卦、二変目は<i>上</i>卦を定め、爻は下から数えます。上下を入れ替えれば別の卦を読んでいることになります――下が艮、上が坎なら蹇であって、蒙ではありません。")}</li>`,
    "</ul>",
    p(t("These are mistakes of procedure. The ones people make when reading, such as casting again for a better answer or weighing all six lines, are in " + L(lang, "common-mistakes") + ".",
      "以上都是手法上的错误。读卦时的错误，例如不满意就再起一卦、六爻等量齐观，另见" + L(lang, "common-mistakes") + "。",
      "以上は手順の間違いです。気に入らずに立て直す、六爻を同じ重みで読むといった読み方の間違いは、" + L(lang, "common-mistakes") + "にまとめました。")),
    `<h2>${t("You can do this now", "现在你已经能做到", "もうできること")}</h2>`,
    `<ul class="points">`,
    `<li>${t("Prepare 50 stalks, set one aside, and work with 49.", "备五十策，去一不用，用四十九。", "五十本を用意し、一本を除いて四十九本で進める。")}</li>`,
    `<li>${t("Split without aiming, take one from the right, and count the left bundle — in eights, in eights, then in sixes.", "随手分二，自右取一，只数左手——八八、八八、六六。", "無心に分け、右から一本取り、左の束を数える――八ずつ、八ずつ、六ずつ。")}</li>`,
    `<li>${t("Turn each result into a trigram or a line by adding the hung stalk, and build the hexagram from the bottom up.", "每变得数都加挂一，译成卦或爻，自下而上成卦。", "各変の結果に掛一を加えて卦や爻に直し、下から上へ卦を組み立てる。")}</li>`,
    `<li>${t("Read in order: judgment, the one moving line, then the changed hexagram as background.", "按次序读：卦辞、唯一的动爻、之卦为参照。", "順序どおりに読む：卦辞、唯一の動爻、之卦は参考。")}</li></ul>`,
    p(t("That is the whole method. The summary is in " + L(lang, "takashima-method") + "; when you are ready, do a real cast and let the site count alongside you:",
      "方法全体就是这些。提要见" + L(lang, "takashima-method") + "；准备好了，就亲手起一卦，让本站陪你一起数：",
      "方法の全体はこれだけです。要約は" + L(lang, "takashima-method") + "にあります。準備ができたら、実際に起卦して、サイトに一緒に数えさせてください：")),
    p(`<a class="btn" href="/${lang}/#cast">${esc(t("Cast a hexagram now", "现在起一卦", "今すぐ卦を立てる"))}</a>`),
  ].join("");
}

function howToReadTheText(lang: Lang): string {
  const en = lang === "en", ja = lang === "ja";
  const t = (e: string, z: string, j: string) => (en ? e : ja ? j : z);
  const qa = (q: string, a: string) => `<h3>${q}</h3>${p(a)}`;
  const faq = (items: string[]) => [`<h2>${t("Frequently asked questions", "常见问题", "よくある質問")}</h2>`, ...items].join("");
  // The classic text quoted from the site's own data: Legge for English, the traditional-character text for Japanese, the received text for Chinese.
  const lineText = (n: number, idx: number, name: string) =>
    en ? esc(LEGGE[String(n)].lines[idx]) : ja ? `${name}。${esc(TRAD[String(n)].lines[idx])}` : `${name}：${esc(lang === "hant" ? TRAD[String(n)].lines[idx] : getByNumber(n).lines[idx])}`;
  const verdictTable = () => {
    const rows: [string, string, string][] = en ? [
      ["亨", "smooth going", "the way is open; things flow without obstruction"],
      ["吉", "auspicious", "favorable to the matter at hand"],
      ["元吉", "greatly auspicious", "the strongest favorable verdict"],
      ["利贞", "favorable to persevere", "holding steady is the advantage"],
      ["咎", "blame", "fault attaches; 无咎, “no blame”, often follows a warning and marks the way out"],
      ["厉", "danger", "precarious but avoidable; often paired with its way out: 厉，无咎 — “danger, yet no blame”"],
      ["悔", "remorse", "distress from a misstep; 悔亡, “the remorse fades”, when you correct course"],
      ["吝", "regret", "embarrassment from hesitation; lighter than 厉"],
      ["凶", "inauspicious", "unfavorable to the matter at hand"],
    ] : ja ? [
      ["亨（こう）", "とおる", "道が開け、物事が阻害なく運ぶ"],
      ["吉（きち）", "よし", "その事にとって順"],
      ["元吉（げんきち）", "大いに吉", "最も強い吉の断語"],
      ["利貞（りてい）", "守るに利あり", "保つことが利になる"],
      ["咎（とが）", "とが", "无咎（とがなし）は戒めののちに置かれ、出路を示すことが多い"],
      ["厲（あやうし）", "あやうし", "危ないが避けられる。厲，无咎（危ういがとがなし）と併記されやすい"],
      ["悔（くい）", "くい", "誤りからの懊悩。悔亡（くいが消える）は軌道修正のとき"],
      ["吝（りん）", "こん", "ためらいからの恥。厲より軽い"],
      ["凶（きょう）", "わるし", "その事にとって逆"],
    ] : [
      ["亨", "通畅", "道路敞开，事情没有阻隔地运行"],
      ["吉", "有利", "对所占之事为顺"],
      ["元吉", "大吉", "吉中最强的断语"],
      ["利贞", "宜于守正", "持守不躁为利"],
      ["咎", "灾殃", "「无咎」即无灾；经文常先加戒惧，再以无咎示出路"],
      ["厉", "危险", "形势不稳但可避免；常与出路连言：厉，无咎"],
      ["悔", "追悔", "一步走错带来的憾恨；改辙则「悔亡」"],
      ["吝", "羞吝", "迟疑不决所致的难堪，较厉为轻"],
      ["凶", "不利", "对所占之事为逆"],
    ];
    const head = { en: ["Word", "Meaning", "Note"], zh: ["断语", "义", "注"], ja: ["断語", "意味", "注"] }[zhKey(lang)];
    return `<table class="tbl"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody></table>`;
  };
  const top = linePath(lang, MENG, 5), tai3 = linePath(lang, 11, 2);
  return [
    p(t("The classic text is terse. Each judgment and each line text does two things: it <b>pictures</b> a situation, and it <b>names its quality</b>. The picture is built from the hexagram’s own structure — which trigrams meet, where the line stands, what it touches. Read the picture first; the verdict hangs on it.",
      "经文极简。卦辞与爻辞各做两件事：<b>画出</b>一个处境，<b>说出</b>它的性质。画面取自卦体本身——哪两个卦相遇、此爻居于何位、与谁相接。先读象；断语挂在象上。",
      "経文はきわめて簡潔です。卦辞も爻辞も、二つのことをします：<b>状況を絵として描き</b>、<b>その性質を名指す</b>こと。絵の材料は卦そのもの――どの卦と卦が重なり、爻がどこに立ち、何に接しているか。まず絵を読みます。断語はその絵に掛かっています。")),
    p(t("The quality is named in a small verdict vocabulary, met over and over across all 64 hexagrams. Learn it once and every page of this site opens:",
      "性质由一套很小的断语词汇说出，六十四卦中反复出现。记一次，本站每一页都为你打开：",
      "性質は小さな断語の語彙で名指されます。六十四卦を通じて繰り返し現れる語ばかりです。一度覚えれば、このサイトのどのページも開けます。")),
    verdictTable(),
    `<h2>${t("How to read a line, in four steps", "读一条爻辞，四步", "一爻を四歩で読む")}</h2>`,
    `<ol class="points">`,
    `<li>${t("<b>Find the picture.</b> Ask what scene the text paints. The scene comes from the hexagram’s structure: the two trigrams meeting, the place the line stands in, the lines it touches.",
      "<b>找象。</b>先问这句经文画的是什么场景。场景取自卦体：哪两个卦相遇，此爻居什么位，与谁相接。",
      "<b>絵を見つける。</b>まず、この経文はどんな場面を描いているのかを問います。場面の材料は卦そのもの：どの卦と卦が重なり、この爻がどこに立ち、何に接しているか。")}</li>`,
    `<li>${t("<b>Find the verdict.</b> Which word from the table appears — and is it plain (吉) or qualified (厉，无咎 — “danger, yet no blame”)? A qualified verdict carries its way out inside it; the condition is the teaching.",
      "<b>找断。</b>看上表哪个词出现了；是直言（吉），还是带条件的断（厉，无咎——虽危而可免）？带条件的断语把出路写进了断语里，条件本身就是教导。",
      "<b>断語を見つける。</b>上の表のどの語が出たか。断定（吉）か、条件つき（厲，无咎――危ういがとがなし）か。条件つきの断語は出路を断語の中に含んでおり、その条件こそが教えです。")}</li>`,
    `<li>${t("<b>Connect picture and verdict.</b> Ask why this verdict follows this picture. That connection is the point of the line; once you can say it in one sentence, the line is yours.",
      "<b>连起来。</b>问为什么此象得此断。一问一答之间就是这一爻的道理；能用一句话说明白，这一爻就是你的了。",
      "<b>絵と断語をつなぐ。</b>なぜこの絵にこの断語が続くのかを問います。このつながりこそがその爻の言葉です。一文で言い表せたら、その爻はあなたのものです。")}</li>`,
    `<li>${t("<b>Set it in place.</b> Re-read the line against its position and partners — proper place, centrality, correspondence, as in " + L(lang, "lines-and-positions") + " — and against the judgment of the whole hexagram.",
      "<b>放回爻位。</b>结合爻位与应与再读一遍——当位、得中、有应，见" + L(lang, "lines-and-positions") + "——并结合全卦卦辞。",
      "<b>位に置いて読む。</b>爻の位置と応爻に照らして――当位・中・応については" + L(lang, "lines-and-positions") + "参照――そして卦全体の卦辞に照らして、もう一度読みます。")}</li></ol>`,
    `<h2>${t("Two lines read through", "两条爻辞的完整走查", "二つの爻を読み通す")}</h2>`,
    `<h3>${t("Example 1 — Meng, top line (上九)", "例一——蒙卦上九", "例一――蒙・上九")}</h3>`,
    row(cap(fig(MENG, [5]), `<a href="${top}">${esc(t("Meng, top line (上九)", "蒙卦上九", "蒙・上九"))}</a>`)),
    `<blockquote class="text">${lineText(MENG, 5, t("Shang Jiu", "上九", "上九"))}</blockquote>`,
    p(t(`Step 1, the picture: 击蒙 — force applied to ignorance, striking the uncomprehending. Step 2, the verdicts: two of them, split by posture — 为寇, acting as a bandit, is <i>unfavorable</i>; 御寇, warding off bandits, is <i>favorable</i>. Step 3, the connection: the same force helps or harms depending on whether it imposes or protects — only defensive force clears ignorance; forcing people just breeds resistance. Step 4, in place: the top line is the extreme, where instruction has run its course, which is why the line’s only remaining tool is force, and why its verdict is conditional. One sentence, and the line is yours: <b>when words no longer reach someone, protect rather than compel</b>.`,
      `第一步找象：击蒙——以力开蒙，击其不悟。第二步找断：断语有二，随姿态而分——为寇（强加于人）则<i>不利</i>，御寇（护其所守）则<i>利</i>。第三步连起来：同样是用力，强加则激其抗拒，护持则开其蒙昧；唯防御之力能启蒙。第四步放回爻位：上爻居极，教化至此已穷，故此爻所用的只剩力，而其断语是有条件的。一句话：<b>言语达不到时，护而不迫</b>。`,
      `第一歩、絵：擊蒙――蒙昧に力を加えること。第二歩、断語：二つあり、姿勢で分かれます――為寇（寇のように攻める）は<i>不利</i>、禦寇（寇を防ぐ）は<i>利</i>。第三歩、つなぐ：同じ力でも、押しつければ抵抗を生み、守れば蒙を開く。防衛の力だけが蒙昧を開きます。第四歩、位：上爻は極みで、教化はここまで。だから残る道具は力だけとなり、断語は条件つきです。一文にすれば：<b>言葉が届かないときは、迫るより守る</b>。`)),
    `<h3>${t("Example 2 — Tai, line 3 (九三)", "例二——泰卦九三", "例二――泰・九三")}</h3>`,
    row(cap(fig(11, [2]), `<a href="${tai3}">${esc(t("Tai, line 3 (九三)", "泰卦九三", "泰・九三"))}</a>`)),
    `<blockquote class="text">${lineText(11, 2, t("Jiu San", "九三", "九三"))}</blockquote>`,
    p(t(`Step 1, the picture: 无平不陂，无往不复 — no plain without a slope, no going without returning: the turning point where prosperity begins to lean. Step 2, the verdict: 无咎, no blame — but conditional: 艰贞, persevering through hardship. Step 3, the connection: because decline begins here, the care taken now is what turns the change from harm into no blame. Step 4, in place: line 3 is the top of the inner trigram, the hinge where heaven below hands over to earth above. One sentence: <b>when things are at their best, the slope is already in sight</b>.`,
      `第一步找象：无平不陂，无往不复——平地无不有坡，去者无不有回：泰极将倾的转折之点。第二步找断：无咎，然有条件——艰贞，于艰难中守正。第三步连起来：衰自此时始，此刻的戒惧艰辛，正是把转变化成无咎的东西。第四步放回爻位：九三是内卦之顶，下乾上坤交割的枢纽。一句话：<b>最好之时，坡已在望</b>。`,
      `第一歩、絵：无平不陂，无往不復――平らかな地に坂のないことはなく、去るものに帰らないことはない。繁栄が傾き始める転換点です。第二歩、断語：无咎――とがなし。ただし条件つき：艱貞、苦難の中で貞を守ること。第三歩、つなぐ：衰えはここから始まる。今このときの戒めこそが、変化を災いではなく无咎へと変えるのです。第四歩、位：九三は内卦の頂で、下の乾から上の坤へ引き渡される継ぎ目。一文にすれば：<b>最も良いときこそ、坂はすでに見えている</b>。`)),
    `<h2>${t("The verdict is not a prophecy", "断语不是预言", "断語は予言ではありません")}</h2>`,
    p(t("吉 and 凶 in the text name the quality of the situation the picture depicts — they are a quotation from the classic, not a judgment about your matter. What the situation means for you is yours to draw. This site keeps the same line everywhere: it returns text and structure, and makes no judgment of its own.",
      "经文中的吉、凶说的是象所画处境的性质——那是《周易》原文的引用，不是对你所占之事的判断。处境于你意味着什么，由你自己领会。本站处处守住这条界线：只给经文与结构，不作任何断言。",
      "経文の吉・凶は、絵が描く状況の性質を述べるもの――『周易』の引用であって、あなたの占った事柄への判断ではありません。その状況があなたにとって何を意味するかは、自分で読み取るものです。このサイトもすべてのページでこの線を守ります：経文と構造を示すだけで、自らは判断しません。")),
    p(t("<b>Where this fits after a cast.</b> Read the judgment, then your moving line, then the changed hexagram as background — the full walk-through is in " + L(lang, "worked-example") + ". When Takashima’s commentary quotes 彖曰 or 象曰, it is citing the Tradition texts — the oldest layer of explanation attached to the classic. Read them the way you read any commentary: as someone else’s careful reading of the same picture and the same verdict.",
      "<b>起卦之后在哪一步用。</b>先读卦辞，再读动爻，之卦为参照——完整走查见" + L(lang, "worked-example") + "。高岛注中引「彖曰」「象曰」处，是引《彖传》《象传》——附于经文的最古解释层。读它们如读一切注疏：那是别人对同一幅象、同一条断语的细心解读。",
      "<b>起卦ののち、どこで使うか。</b>卦辞、動爻、之卦の順に読みます――通しの実例は" + L(lang, "worked-example") + "にあります。高島の注に「彖曰」「象曰」とあれば、『彖伝』『象伝』――経文に付された最古の解釈層――を引いています。それらは、同じ絵と同じ断語を他の人が丁寧に読んだものとして読んでください。")),
    faq([
      qa(t("Do the verdict words predict my future?", "断语是在预测我的未来吗？", "断語は私の将来を予言していますか？"),
        t("No. They name the quality of the situation depicted. Even in a yearly or monthly outlook they are a traditional reading, not a guarantee, and the conclusion stays with the reader.", "不是。断语描述的是象所画处境的性质。就算用在年运、月运里，它也只是传统解读，不保证应验，结论留给读者。", "いいえ。断語は描かれた状況の性質を述べるものです。年や月の運勢に用いる場合も伝統的な解釈であって保証ではなく、結論は読む人に委ねます。")),
      qa(t("Why do some verdicts come with conditions?", "为什么有的断语带条件？", "なぜ断語に条件が付くのですか？"),
        t("Because the classic teaches rather than decrees: 厉，无咎 — danger, yet no blame — means the way out is written into the line itself. The condition is the instruction.", "因为经文在教导，不在判决：厉，无咎——虽危可免——出路就写在爻辞里，条件本身就是教导。", "経文は断罪ではなく教えだからです。厲，无咎――危ういがとがなし――のように、出路は爻辞の中に書き込まれています。その条件こそが教えです。")),
      qa(t("Where can I see a line’s picture explained in more depth?", "想更深入看一爻的象，去哪里看？", "一爻の絵をもっと深く知りたいときは？"),
        t("Each line page pairs the text with a structural reading (取象) and a practical one (义理), drawn from the classic commentaries; they are shown in Chinese.", "每一爻的页面都把爻辞与取象（爻位与卦体结构）、义理（修身处事之法）并列，依公版注疏撰述，中文显示。", "各爻のページでは、爻辞と取象（爻位と卦の構造）、義理（修身処世の道）が並べて示されます（中国語）。")),
    ]),
    castLink(lang, t("Cast one and read it with the four steps", "起一卦，用四步法读它", "一卦立てて、四歩で読んでみましょう")),
  ].join("");
}

// Closing button of each article: the text, and optionally the casting method to open.
const CTA: Record<string, [Record<"en" | "zh" | "ja", string>, string?]> = {
  "reading-a-hexagram": [{ en: "Cast one now and read it in this order", zh: "现在起一卦，按这个顺序读", ja: "今すぐ一卦立て、この順序で読みましょう" }],
  "lines-and-positions": [{ en: "Cast one and see which place your moving line takes", zh: "起一卦，看你的动爻居于何位", ja: "一卦立てて、動爻がどの位にあるか見てみましょう" }],
  "the-eight-trigrams": [{ en: "Split the stalks and watch two trigrams meet", zh: "分筮竹起一卦，看两个三画卦如何相遇", ja: "筮竹を分けて、二つの小成卦が重なるのを見てみましょう" }, "#cast=stalks"],
  "moving-lines": [{ en: "Cast one and read only your moving line", zh: "起一卦，只读你动的那一爻", ja: "一卦立てて、動いた一爻だけを読みましょう" }],
  "related-hexagrams": [{ en: "Cast one and find its kin in the left column", zh: "起一卦，在左栏找它的亲缘卦", ja: "一卦立てて、左欄の関連卦を探してみましょう" }],
  "takashima-donsho": [{ en: "Try Takashima’s method yourself", zh: "亲自试一次高岛略筮法", ja: "高島流の略筮法を自分で試す" }],
  "yarrow-vs-coins": [{ en: "Practice the 3-change stalk split", zh: "练习三变分筮竹", ja: "三変の略筮法を試してみる" }],
  "ten-wings": [{ en: "Cast a hexagram and trace its commentaries", zh: "起一卦，对照经传来读", ja: "一卦立てて、経文と伝を辿ってみましょう" }],
  "common-mistakes": [{ en: "Cast with these five points in mind", zh: "记住这五点，现在起一卦", ja: "この五点を意識して一卦立ててみる" }],
};

// Figures the article texts can insert with {{name}}.
function block(lang: Lang, name: string): string {
  const k = zhKey(lang);
  const r = relations(MENG);
  const label = (e: string, z: string, j: string) => esc({ en: e, zh: z, ja: j }[k]);
  switch (name) {
    case "meng": return row(cap(fig(MENG), H(lang, MENG)), labelledFigure(lang));
    case "meng5": return row(cap(fig(MENG, [4]), `<a href="${linePath(lang, MENG, 4)}">${label("Meng, line 5 (六五)", "蒙卦六五", "蒙・六五")}</a>`));
    case "change": return row(cap(fig(MENG, [1]), H(lang, MENG)), `<span class="arrow">→</span>`, cap(fig(23, [1]), H(lang, 23)));
    case "trigrams": return trigramTable(lang);
    case "trigramLinks": return `<ul class="points">${ORDER.map((t) => `<li><a href="${trigramPath(lang, t)}">${esc(trigramTitle(lang, t))}</a>${k === "en" ? ": " : "："}${esc(essayOf(lang, trigramPath(lang, t).split("/").pop()!).title)}</li>`).join("")}</ul>`;
    case "relations": return row(cap(fig(MENG), H(lang, MENG)), ...([["inverse", label("Inverse", "综卦", "綜卦")], ["opposite", label("Opposite", "错卦", "錯卦")], ["nuclear", label("Nuclear", "互卦", "互卦")]] as const)
      .map(([key, text]) => cap(fig(r[key]), `${text}: ${H(lang, r[key])}`)));
    case "zhuxi": return zhuxiTable(k);
    default: return TABLES[name](k);
  }
}

function inline(lang: Lang, s: string): string {
  return s
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_m, to: string, text?: string) => {
      const line = /^(\d+)\.(\d)$/.exec(to);
      if (line) return `<a href="${linePath(lang, Number(line[1]), Number(line[2]) - 1)}">${text}</a>`;
      if (/^\d+$/.test(to)) return H(lang, Number(to));
      if (to.startsWith("t:")) return `<a href="${trigramPath(lang, to.slice(2))}">${text}</a>`;
      if (to.startsWith("#")) return `<a href="/${lang}/${to}">${text}</a>`;
      if (to.startsWith("https:")) return `<a href="${to}" rel="noopener">${text}</a>`;
      return to === "/hexagrams" ? `<a href="/${lang}/hexagrams">${text}</a>` : L(lang, to.slice(1));
    })
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
}

function article(lang: Lang, slug: string): string {
  const html = ARTICLES[slug][zhKey(lang)].trim().split(/\n\n+/).map((b) => {
    if (b.startsWith("{{")) return block(lang, b.slice(2, -2));
    if (b.startsWith("## ")) return `<h2>${inline(lang, b.slice(3))}</h2>`;
    const tag = b.startsWith("- ") ? "ul" : b.startsWith("1. ") ? "ol" : "";
    return tag ? `<${tag} class="points">${b.split("\n").map((x) => `<li>${inline(lang, x.replace(/^(-|\d\.) /, ""))}</li>`).join("")}</${tag}>` : p(inline(lang, b));
  }).join("");
  const [text, hash] = CTA[slug];
  return html + castLink(lang, text[zhKey(lang)], hash);
}

const DESC: Record<string, Record<Lang, string>> = {

  "reading-a-hexagram": { en: "How to read an I Ching hexagram: lines from the bottom up, the two trigrams, line names like 六五, and how to get from the figure to a meaning, with a case from Takashima.", zh: "怎样读一卦：自下而上看六爻、上下卦与爻题，再借高岛占铁路便桥一例，看怎样从卦图走到意思。", hant: toHant("怎样读一卦：自下而上看六爻、上下卦与爻题，再借高岛占铁路便桥一例，看怎样从卦图走到意思。"), ja: "易経の卦の読み方。下から読む六爻、上下の卦、六五などの爻の名前、そして図から意味へ進む方法を、高島の占例とともに解説。" },
  "lines-and-positions": { en: "Yin and yang line positions in the I Ching: proper place, centrality and correspondence, tested by counting 吉 and 凶 across all 384 line texts.", zh: "当位、得中、应与比是什么，灵不灵：以三百八十四爻中“吉”“凶”的实际统计来检验。", hant: toHant("当位、得中、应与比是什么，灵不灵：以三百八十四爻中“吉”“凶”的实际统计来检验。"), ja: "当位・中・応・比とは何か。384爻の「吉」「凶」を実際に数えて、爻位の決まりがどこまで成り立つかを確かめます。" },
  "the-eight-trigrams": { en: "The eight trigrams (Bagua) of the I Ching — Qian, Kun, Zhen, Xun, Kan, Li, Gen, Dui — with their natural images, family roles and Earlier Heaven numbers.", zh: "周易八卦详解：乾天、坤地、震雷、巽风、坎水、离火、艮山、兑泽八象，与家人关系、先天八卦数。", hant: "周易八卦詳解：乾天、坤地、震雷、巽風、坎水、離火、艮山、兌澤八象，與家人關係、先天八卦數。", ja: "易経の八卦（乾・坤・震・巽・坎・離・艮・兌）を、天・地・雷・風・水・火・山・沢の象、家族の役割、先天数とともに解説。" },
  "moving-lines": { en: "Moving lines and the changed hexagram: why the direction of change matters, how Takashima read one line, and Zhu Xi’s rules for several moving lines.", zh: "动爻与之卦怎么读：为何方向一换吉凶就变，高岛如何只读一爻，以及朱熹对多爻俱动的读法。", hant: toHant("动爻与之卦怎么读：为何方向一换吉凶就变，高岛如何只读一爻，以及朱熹对多爻俱动的读法。"), ja: "動爻と之卦の読み方。向きが変わると読む爻が変わる理由、高島の一爻の読み、複数の動爻についての朱熹の規則。" },
  "takashima-method": { en: "Takashima Donshō’s abbreviated yarrow-stalk method, step by step, with his own worked example.", zh: "高岛呑象三变略筮法，逐步讲解，附其本人占例。", hant: "高島呑象三變略筮法，逐步講解，附其本人占例。", ja: "高島呑象の三変略筮法を一歩ずつ、本人の占例つきで。" },
  "worked-example": { en: "Takashima’s own cast (21, 22, 16 → Meng, line 5 → Huan) taken apart stalk by stalk, read in full, with practice casts and the common mistakes.", zh: "把高岛本人占例（21、22、16 → 蒙卦五爻动 → 之涣）一策一策拆开，完整读一遍，附练习与常见错误。", hant: "把高島本人占例（21、22、16 → 蒙卦五爻動 → 之渙）一策一策拆開，完整讀一遍，附練習與常見錯誤。", ja: "高島自身の占例（21・22・16 → 蒙・五爻動 → 之卦は渙）を筮竹一本ずつ分解し、読み通す。練習とよくある間違いつき。" },
  "how-to-read-the-text": { en: "The verdict vocabulary of the Zhouyi — 吉, 凶, 厉, 悔, 吝, 咎 — and a four-step way to read any judgment or line text, with two lines read through.", zh: "《周易》断语词汇——吉、凶、厉、悔、吝、咎——与四步读法，附两条爻辞的完整走查。", hant: "《周易》斷語詞彙——吉、凶、厲、悔、吝、咎——與四步讀法，附兩條爻辭的完整走查。", ja: "易経の経文（卦辞・爻辞）の読み方を、断語の語彙（吉・凶・厲・悔・吝・咎）と四歩の読み方で解説。二つの爻辞を実際に読み通します。" },
  "related-hexagrams": { en: "Inverse, opposite and nuclear hexagrams: evidence for them in the I Ching’s own wording, the 36 underlying shapes, and how Takashima used them.", zh: "综卦、错卦、互卦：经文自身的证据、六十四卦背后的三十六个形状，以及高岛怎样用互卦。", hant: toHant("综卦、错卦、互卦：经文自身的证据、六十四卦背后的三十六个形状，以及高岛怎样用互卦。"), ja: "綜卦・錯卦・互卦。経文の中にある証拠、六十四卦を作る三十六の形、高島の互卦の使い方。" },
  "takashima-donsho": { en: "Takashima Donshō (1832–1914): merchant, prisoner, railway contractor and diviner. His life, what is in the Ekidan’s 503 recorded cases, and how to read them critically.", zh: "高岛呑象（1832–1914）：商人、囚徒、铁路承包人与易占家。他的生平，《高岛易断》五百零三则占例写了什么，今天怎样读。", hant: toHant("高岛呑象（1832–1914）：商人、囚徒、铁路承包人与易占家。他的生平，《高岛易断》五百零三则占例写了什么，今天怎样读。"), ja: "高島呑象（1832–1914）。商人、囚人、鉄道工事の請負人、そして易占家。その生涯と『高島易断』503件の占例の中身、いまの読み方。" },
  "yarrow-vs-coins": { en: "Yarrow stalks, three coins and Takashima’s three changes compared: line probabilities, how many lines move, and how evenly a real hand splits 49 stalks.", zh: "大衍十八变、三枚铜钱与高岛三变的比较：各爻概率、动爻个数，以及人手分四十九策究竟有多均匀。", hant: toHant("大衍十八变、三枚铜钱与高岛三变的比较：各爻概率、动爻个数，以及人手分四十九策究竟有多均匀。"), ja: "本筮法（十八変）・銭三枚・高島の三変を比較。爻の確率、動爻の数、人の手は四十九本をどれほど均等に分けられるか。" },
  "ten-wings": { en: "The Ten Wings of the I Ching explained by following one hexagram through every commentary, with a count of how often Takashima cites each.", zh: "《十翼》是什么：以蒙卦为例，逐层走过彖、象、序卦、杂卦等传，并统计高岛注中各引几次。", hant: toHant("《十翼》是什么：以蒙卦为例，逐层走过彖、象、序卦、杂卦等传，并统计高岛注中各引几次。"), ja: "『十翼』とは何か。蒙の卦を例に彖伝・象伝・序卦伝などを一層ずつたどり、高島の注での引用回数も数えました。" },
  "common-mistakes": { en: "Five common mistakes when reading the I Ching: casting again, looking only for 吉 or 凶, rushing to the changed hexagram, scoring by position, and vague questions without notes.", zh: "学《易》常犯的五个错误：再三起卦、只找吉凶二字、急看之卦、拿爻位打分、问得太大又不记录。每条附经文例子与改法。", hant: toHant("学《易》常犯的五个错误：再三起卦、只找吉凶二字、急看之卦、拿爻位打分、问得太大又不记录。每条附经文例子与改法。"), ja: "易経でよくある五つの誤り。立て直し、吉凶の字だけを探す、之卦へ急ぐ、爻位で採点する、大きすぎる問いと記録不足。例と直し方つき。" },
};

// Search-result titles for pages whose query wording differs from the on-page
// title. Only the <title> tag changes; the H1 and navigation keep learnTitle().
const SEO_TITLE: Partial<Record<string, Partial<Record<Lang, string>>>> = {
  "how-to-read-the-text": { ja: "経文の読み方｜卦辞・爻辞の断語（吉・凶・厲・悔・吝・咎）を四歩で読む" },
};

export function learnPage(lang: Lang, slug: string) {
  if (!LEARN.includes(slug)) return null;
  const i = LEARN.indexOf(slug);
  const prev = i > 0 ? `<a rel="prev" href="${learnPath(lang, LEARN[i - 1])}">← ${esc(learnTitle(lang, LEARN[i - 1]))}</a>` : "<span></span>";
  const next = i < LEARN.length - 1 ? `<a rel="next" href="${learnPath(lang, LEARN[i + 1])}">${esc(learnTitle(lang, LEARN[i + 1]))} →</a>` : "";
  const title = SEO_TITLE[slug]?.[lang] ?? learnTitle(lang, slug);
  const description = DESC[slug][lang];
  const meta = {
    en: "I Ching · Takashima Method Study Guide · Updated 2026-12-24",
    zh: "周易 · 高岛略筮研读指南 · 更新于 2026-12-24",
    hant: "周易 · 高島略筮研讀指南 · 更新於 2026-12-24",
    ja: "易経 · 高島流略筮 学習ガイド · 更新 2026-12-24",
  }[lang];
  const rawBody = `<article class="learn"><p class="kicker">${esc({ en: "Learn", zh: "入门", hant: "入門", ja: "入門" }[lang])} · ${i + 1}/${LEARN.length}</p><h1>${esc(learnTitle(lang, slug))}</h1><p class="muted small article-meta">${esc(meta)}</p>${body(lang, slug)}<nav class="prevnext">${prev}${next}</nav></article>`;
  return lang === "hant"
    ? { title: toHant(title), description: toHant(description), body: toHant(rawBody) }
    : { title, description, body: rawBody };
}

// --- sidebars ----------------------------------------------------------------

const SIDE = {
  en: { learn: "Learn", related: "Related hexagrams", inverse: "Inverse (upside down)", opposite: "Opposite (all lines changed)", nuclear: "Nuclear (hidden inside)", pair: "Its pair in the sequence", sameUpper: "Same upper trigram", sameLower: "Same lower trigram", build: "Build a hexagram", buildHint: "Click a line to switch yin ⚋ / yang ⚊.", table: "All 64 hexagrams", tableHint: "Rows: lower trigram · columns: upper trigram" },
  zh: { learn: "入门", related: "亲缘卦", inverse: "综卦（上下颠倒）", opposite: "错卦（六爻全变）", nuclear: "互卦（卦中之卦）", pair: "卦序之对", sameUpper: "同上卦", sameLower: "同下卦", build: "自己画一卦", buildHint: "点击一爻切换阴 ⚋ / 阳 ⚊。", table: "六十四卦表", tableHint: "行：下卦 · 列：上卦" },
  hant: { learn: "入門", related: "親緣卦", inverse: "綜卦（上下顛倒）", opposite: "錯卦（六爻全變）", nuclear: "互卦（卦中之卦）", pair: "卦序之對", sameUpper: "同上卦", sameLower: "同下卦", build: "自己畫一卦", buildHint: "點擊一爻切換陰 ⚋ / 陽 ⚊。", table: "六十四卦表", tableHint: "行：下卦 · 列：上卦" },
  ja: { learn: "入門", related: "関連する卦", inverse: "綜卦（上下逆さ）", opposite: "錯卦（全爻反転）", nuclear: "互卦（内に隠れた卦）", pair: "卦序の対", sameUpper: "上卦が同じ", sameLower: "下卦が同じ", build: "卦を組み立てる", buildHint: "爻をクリックして陰 ⚋／陽 ⚊ を切り替え。", table: "六十四卦一覧", tableHint: "行：下卦・列：上卦" },
};

export type SideCtx = { n?: number; p?: number; learn?: string; trigram?: string };

export function leftSidebar(lang: Lang, ctx: SideCtx) {
  const s = SIDE[lang];
  const learn = LEARN.map((slug) => `<li><a href="${learnPath(lang, slug)}"${slug === ctx.learn ? ' aria-current="page"' : ""}>${esc(learnTitle(lang, slug))}</a></li>`).join("");
  let related = "";
  if (ctx.n) {
    const r = relations(ctx.n);
    const h = getByNumber(ctx.n);
    const item = (label: string, n: number) => `<li><span class="muted small">${esc(label)}</span>${mini(lang, n)}</li>`;
    related = `<section><h4>${esc(s.related)} <a class="help" href="${learnPath(lang, "related-hexagrams")}" title="?">?</a></h4><ul class="rel">${item(s.inverse, r.inverse)}${item(s.opposite, r.opposite)}${item(s.nuclear, r.nuclear)}${item(s.pair, r.pair)}</ul>
<p class="small"><a href="${trigramPath(lang, h.upper)}">${esc(s.sameUpper)}: ${SYMBOLS[h.upper]}</a> · <a href="${trigramPath(lang, h.lower)}">${esc(s.sameLower)}: ${SYMBOLS[h.lower]}</a></p></section>`;
  }
  const start = ctx.n ? linesOf(getByNumber(ctx.n)) : [1, 0, 0, 0, 1, 0];
  const builder = `<section><h4>${esc(s.build)}</h4><p class="muted small">${esc(s.buildHint)}</p>
<div class="builder" data-lang="${lang}" data-lines="${start.join("")}">${[5, 4, 3, 2, 1, 0].map((i) => `<button type="button" data-i="${i}" aria-label="${i + 1}"></button>`).join("")}</div>
<p class="builder-out"></p></section>`;
  return `<aside class="side left"><section><h4>${esc(s.learn)}</h4><ol class="learn-list">${learn}</ol></section>${related}${builder}</aside>`;
}

export function rightSidebar(lang: Lang, ctx: SideCtx) {
  const s = SIDE[lang];
  const cur = ctx.n;
  const head = `<tr><th></th>${ORDER.map((u) => `<th title="${esc(trigramTitle(lang, u))}"><a href="${trigramPath(lang, u)}">${SYMBOLS[u]}</a></th>`).join("")}</tr>`;
  const rows = ORDER.map((lo) => `<tr><th title="${esc(trigramTitle(lang, lo))}"><a href="${trigramPath(lang, lo)}">${SYMBOLS[lo]}</a></th>${ORDER.map((up) => {
    const h = HEXAGRAMS.find((x) => x.lower === lo && x.upper === up)!;
    const isCur = h.number === cur || (ctx.trigram && (lo === ctx.trigram || up === ctx.trigram));
    return `<td${isCur ? ' class="cur"' : ""} data-n="${h.number}"><a href="${hexPath(lang, h.number)}" title="${esc(hexTitle(lang, h.number))}">${figure(linesOf(h), { small: true })}<span>${h.number}</span></a></td>`;
  }).join("")}</tr>`).join("");
  return `<aside class="side right"><section><h4><a href="/${lang}/hexagrams">${esc(s.table)}</a></h4><p class="muted small">${esc(s.tableHint)}</p><table class="matrix">${head}${rows}</table></section></aside>`;
}

/** Compact data for the builder and the table highlighting in /explore.js. */
export function hexData(lang: Lang) {
  return HEXAGRAMS.map((h) => [h.number, linesOf(h).join(""), hexTitle(lang, h.number), hexPath(lang, h.number)]);
}
