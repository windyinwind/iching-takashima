// Nine of the Learn articles, written separately in Chinese, English and Japanese (not
// translations of one another line by line). Traditional Chinese is converted from the
// Chinese text by learnPage().
//
// Markup: blocks are separated by blank lines. "## " is a heading, lines starting "- " or
// "1. " make a list, "{{name}}" inserts a figure or table, anything else is a paragraph.
// Inline: **bold**, [[4]] hexagram, [[4.5|label]] line page, [[/slug]] article,
// [[t:坎|label]] trigram page, [[#journal|label]] home-page section, [[https://…|label]] source.
import { getByNumber, linesOf } from "./engine/core.ts";
import { HEXAGRAMS } from "./engine/data.ts";

type Text = Record<"en" | "zh" | "ja", string>;

// --- counts over the 384 line texts ------------------------------------------
// A line is counted when the character occurs in its text, whatever the condition attached.

type Count = { n: number; ji: number; xiong: number };
export type LineFacts = { hex: number; pos: number; text: string; ji: boolean; xiong: boolean; proper: boolean; central: boolean; answered: boolean };

export const LINE_FACTS: LineFacts[] = HEXAGRAMS.flatMap((h: any) => {
  const l = linesOf(getByNumber(h.number));
  return h.lines.map((text: string, i: number) => ({
    hex: h.number, pos: i + 1, text, ji: text.includes("吉"), xiong: text.includes("凶"),
    proper: (l[i] === 1) === (i % 2 === 0), central: i === 1 || i === 4, answered: l[i] !== l[(i + 3) % 6],
  }));
});
export const count = (f: (x: LineFacts) => boolean): Count => {
  const r = LINE_FACTS.filter(f);
  return { n: r.length, ji: r.filter((x) => x.ji).length, xiong: r.filter((x) => x.xiong).length };
};

const table = (head: string[], rows: (string | number)[][]) =>
  `<table class="tbl"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

const PLACE = { zh: ["初", "二", "三", "四", "五", "上"], en: ["1 (bottom)", "2", "3", "4", "5", "6 (top)"], ja: ["初", "二", "三", "四", "五", "上"] };

export const TABLES: Record<string, (k: "en" | "zh" | "ja") => string> = {
  places: (k) => table({ zh: ["爻位", "爻数", "含“吉”", "含“凶”"], en: ["Place", "Lines", "With 吉", "With 凶"], ja: ["爻位", "爻数", "「吉」を含む", "「凶」を含む"] }[k],
    PLACE[k].map((name, i) => { const c = count((x) => x.pos === i + 1); return [name, c.n, c.ji, c.xiong]; })),
  rules: (k) => {
    const names = {
      zh: ["当位", "不当位", "得中（二、五）", "不得中", "有应", "无应"],
      en: ["In proper place", "Out of place", "Central (2 and 5)", "Not central", "Answered", "Not answered"],
      ja: ["当位", "不当位", "中を得る（二・五）", "中を得ない", "応あり", "応なし"],
    }[k];
    const cs = [count((x) => x.proper), count((x) => !x.proper), count((x) => x.central), count((x) => !x.central), count((x) => x.answered), count((x) => !x.answered)];
    const pc = (a: number, n: number) => `${a} (${Math.round((100 * a) / n)}%)`;
    return table({ zh: ["条件", "爻数", "含“吉”", "含“凶”"], en: ["Condition", "Lines", "With 吉", "With 凶"], ja: ["条件", "爻数", "「吉」を含む", "「凶」を含む"] }[k],
      cs.map((c, i) => [names[i], c.n, pc(c.ji, c.n), pc(c.xiong, c.n)]));
  },
  odds: (k) => table({ zh: ["爻", "大衍十八变", "三枚铜钱"], en: ["Line", "Eighteen changes", "Three coins"], ja: ["爻", "十八変", "銭三枚"] }[k],
    ({ zh: ["老阴（六，动）", "少阳（七，静）", "少阴（八，静）", "老阳（九，动）"], en: ["Old yin (6, moving)", "Young yang (7, still)", "Young yin (8, still)", "Old yang (9, moving)"], ja: ["老陰（六・動）", "少陽（七・静）", "少陰（八・静）", "老陽（九・動）"] }[k])
      .map((n, i) => [n, ["1/16", "5/16", "7/16", "3/16"][i], ["1/8", "3/8", "3/8", "1/8"][i]])),
  moving: (k) => table({ zh: ["动爻数", "0", "1", "2", "3", "4", "5", "6"], en: ["Moving lines", "0", "1", "2", "3", "4", "5", "6"], ja: ["動爻の数", "0", "1", "2", "3", "4", "5", "6"] }[k],
    [[{ zh: "机会", en: "Chance", ja: "確率" }[k], ...[1, 6, 15, 20, 15, 6, 1].map((c, i) => { const v = 100 * c * 0.25 ** i * 0.75 ** (6 - i); return `${v < 1 ? v.toFixed(2) : v.toFixed(1)}%`; })]]),
  wings: (k) => table({ zh: ["传", "篇数", "讲什么", "高岛注中提名次数"], en: ["Wing", "Parts", "What it does", "Named in Takashima’s notes"], ja: ["伝", "篇数", "内容", "高島の注に名が出る回数"] }[k],
    ({
      zh: [["《彖传》", 2, "解卦辞：从卦体、卦德说明为何如此断"], ["《象传》", 2, "大象说全卦之象与君子所法；小象逐爻作注"], ["《系辞传》", 2, "通论：阴阳、变化、占筮之法"], ["《文言传》", 1, "只讲乾、坤两卦"], ["《说卦传》", 1, "八卦的卦德与取象"], ["《序卦传》", 1, "六十四卦何以如此相次"], ["《杂卦传》", 1, "两两对举，一字数字说尽一卦"]],
      en: [["彖 Tuan", 2, "Explains each judgment from the hexagram’s structure"], ["象 Xiang", 2, "The Great Image reads the whole picture; the Small Images gloss each line"], ["繫辭 Xici", 2, "Essays on change, yin and yang, and divination itself"], ["文言 Wenyan", 1, "Covers Qian and Kun only"], ["說卦 Shuogua", 1, "What each trigram does and stands for"], ["序卦 Xugua", 1, "Why the hexagrams follow one another as they do"], ["雜卦 Zagua", 1, "Contrasting pairs, a word or two for each hexagram"]],
      ja: [["彖伝", 2, "卦の構造から卦辞を説明する"], ["象伝", 2, "大象は卦全体の象、小象は各爻の注"], ["繋辞伝", 2, "陰陽・変化・占筮についての総論"], ["文言伝", 1, "乾と坤だけを論じる"], ["説卦伝", 1, "八卦の性質と象の一覧"], ["序卦伝", 1, "六十四卦の並び順の理由"], ["雑卦伝", 1, "対になる卦を一言ずつで対比"]],
    }[k]).map((r, i) => [...r, [148, 698, 19, 3, 16, 52, 17][i]])),
};

// --- the articles --------------------------------------------------------------

export const ARTICLES: Record<string, Text> = {
  "reading-a-hexagram": {
    zh: `
一卦是六条横线，自下而上叠成。连着的一条是**阳**（⚊），断开的一条是**阴**（⚋）。每条线称为一爻，六爻各有两种可能，所以一共是 2⁶ = 64 卦。看懂这幅图只需要几分钟，难的是接下来那一步：从图走到意思。

{{meng}}

## 先看图

**从下往上数。**最下一爻叫初爻，最上一爻叫上爻。古人把卦看作从根部长出来的东西，所以初爻往往说事情刚起头，上爻往往说事情走到了尽头。

**再把六爻分成两半。**下面三爻是下卦，又叫内卦；上面三爻是上卦，又叫外卦。蒙卦下为[[t:坎|坎]]，坎是水；上为[[t:艮|艮]]，艮是山。山脚下冒出一股泉水，还不知道往哪里流——“蒙”这个名字，就是从这幅画面来的。

**认得爻题。**阳爻叫“九”，阴爻叫“六”。“九二”是第二位上的阳爻，“六五”是第五位上的阴爻。首尾两爻把位置放在前面：初六、上九。看到爻题，不必翻图也知道那里是连是断。

## 再从图走到意思

高岛有一则占例，正好可以看清这一步怎么走。明治十五年十月大水，上野至高崎的铁路上，户田川口的临时桥被冲垮。造铁桥太贵，再搭便桥又怕再被冲走，铁道局长井上问他怎么办。他起得[[45]]，初爻动。

他先看图：萃是泽在地上，水漫过了平地，这正是眼前的大水。再看爻辞：“有孚不终，乃乱乃萃”——有信而不能到底，刚聚起来又散乱。他说，这就是那座桥，刚搭好就塌。然后才谈办法：下卦是坤，坤为地、为厚，所以应当先培土筑基；桥身用铁索拴住两岸，水涨随高，水落随平。据他记载，第二年又发大水，桥安然无恙。

信不信占筮，可以先放在一边。值得学的是次序：**先认出图里画的是什么，再看爻辞说这幅图怎么了，最后才问自己该做什么。**倒过来，先想好答案再去卦里找证据，什么卦都能说通，也就什么都没读到。

## 起卦之后，按这个顺序读

1. **卦辞。**它说全局，在每一卦自己的页面上。先弄明白自己身处什么样的局面。
2. **动爻。**高岛的方法每次只动一爻，这一爻说的是你在局面中的位置，全卦的重心在此。
3. **之卦。**动爻一变，卦就成了另一卦。它是远处的背景，轻轻看一眼即可。

第二步为什么最重要，见[[/moving-lines]]；同样一条爻辞放在不同的位置为何意思不同，见[[/lines-and-positions]]。
`,
    en: `
A hexagram is six horizontal lines stacked from the bottom up. An unbroken line is **yang** (⚊) and a broken one is **yin** (⚋). Two choices, six times over, give 2⁶ = 64 hexagrams. The drawing takes a few minutes to learn. The harder step is the one after it, from the drawing to a meaning.

{{meng}}

## First, look at the drawing

**Count from the bottom.** Line 1 is the lowest and line 6 the highest. The figure is thought of as growing from its root, so first lines tend to speak about beginnings and sixth lines about things that have gone as far as they can.

**Then cut it in half.** The lower three lines are the lower, or inner, trigram; the upper three are the upper, or outer, one. Meng has [[t:坎|Kan]], water, below and [[t:艮|Gen]], the mountain, above. A spring comes out at the foot of a mountain and does not yet know where to run. That picture is why the hexagram is named for inexperience.

**Learn the line names.** Yang lines are called Nine (九) and yin lines Six (六). 九二 is a yang line in the second place and 六五 a yin line in the fifth. The bottom and top lines put the place first: 初六, 上九. Once you can read the name you know what the line looks like without checking.

## Then go from the drawing to a meaning

One of Takashima’s recorded cases shows the step clearly. In October 1882 a flood swept away the temporary bridge at Toda on the Ueno–Takasaki railway. An iron bridge was too expensive, and another temporary one might go the same way. Inoue, the head of the railway bureau, asked him what to do. He cast [[45]] with the first line moving.

He began with the picture. The hexagram is a lake lying on top of the earth: water standing where there should be land, which was exactly the problem in front of them. Next came the line, which speaks of good faith that does not last to the end, of gathering and falling into disorder. That, he said, was the bridge, no sooner put up than knocked down. Only then did he turn to advice. The lower trigram is earth, which is thick and makes a foundation, so build up the ground first; then tie the bridge to both banks with iron cables, so that it can rise and settle with the water. By his own account the river flooded again the next year and the bridge held.

You can leave aside whether divination works. The order is the thing to copy: **see what the figure depicts, see what the line says about that picture, and only then ask what to do.** Going the other way, with an answer already in mind, you can make any hexagram agree with you, and then you have read nothing.

## After a cast, read in this order

1. **The judgment.** It describes the whole situation and sits at the top of each hexagram’s page. Work out what kind of situation you are in.
2. **The moving line.** Takashima’s method always moves exactly one. It describes where you stand within the situation, and most of the reading rests on it.
3. **The changed hexagram.** Turn the moving line over and you have a second hexagram. Treat it as distant background and look at it lightly.

[[/moving-lines]] explains why the second step carries the weight, and [[/lines-and-positions]] shows how a line’s place affects what it says.
`,
    ja: `
卦は六本の横線を下から上へ重ねたものです。つながった線が**陽**（⚊）、切れた線が**陰**（⚋）。二通りが六回で、2⁶＝64卦になります。図の見方は数分で覚えられます。難しいのはその次、図から意味へ進むところです。

{{meng}}

## まず図を見る

**下から数えます。**一番下が初爻、一番上が上爻です。卦は根元から育つものと考えられているので、初爻は物事の始まりを、上爻は行き着いた先を語ることが多くなります。

**次に上下二つに分けます。**下の三本が下卦（内卦）、上の三本が上卦（外卦）です。蒙は下が[[t:坎|坎]]で水、上が[[t:艮|艮]]で山。山のふもとに泉が湧き、まだどこへ流れるか知らない。「蒙」という名はこの光景から来ています。

**爻の名前を覚えます。**陽爻は「九」、陰爻は「六」。九二は二番目の陽爻、六五は五番目の陰爻です。両端の爻だけは位置が先に来て、初六、上九と呼びます。名前が読めれば、図を見なくても線の形が分かります。

## 図から意味へ

高島の占例に、この一歩がよく見えるものがあります。明治十五年十月の大水で、上野・高崎間の鉄道の戸田川口に架けた仮橋が流されました。鉄橋は費用がかかりすぎ、仮橋ではまた流されかねない。鉄道局長の井上に相談され、高島は[[45]]の初爻を得ます。

最初に見たのは象でした。萃は沢が地の上にある形。平地に水があふれていて、まさに目の前の洪水です。次に爻辞。「孚有れど終わらず、乃ち乱れ乃ち萃まる」。架けてはすぐ崩れるあの橋のことだ、と彼は言います。策を語るのはその後です。下卦の坤は地であり、厚さであり、基礎である。だからまず土を盛って基を固め、橋は鉄索で両岸につなぎ、水かさに合わせて上下できるようにする。本人の記録によれば、翌年また大水が出ても橋は無事でした。

占いが当たるかどうかは、ひとまず脇に置いてかまいません。学びたいのは順序です。**図が何を描いているかを見る。爻辞がその図について何を言うかを見る。どうするかを考えるのは最後。**逆に、答えを決めてから卦に証拠を探せば、どの卦も都合よく読めてしまい、結局は何も読んでいないのと同じです。

## 起卦のあとに読む順序

1. **卦辞。**全体の状況を述べます。各卦のページの初めにあります。自分がどんな局面にいるのかをつかみます。
2. **動爻。**高島の方法で動く爻は必ず一つ。局面の中での自分の立ち位置を語り、読みの重心はここにあります。
3. **之卦。**動爻を裏返すともう一つの卦になります。遠くの背景として、軽く眺めます。

二番目がなぜ重いのかは[[/moving-lines]]に、同じ言葉でも位置で意味が変わることは[[/lines-and-positions]]に書きました。
`,
  },

  "lines-and-positions": {
    zh: `
注家解释一条爻辞，常说它“当位”“得中”“有应”。这几个词是读注的钥匙，却也容易被用成死规矩：当位便吉，不当位便凶。规矩究竟灵不灵，可以数一数。

## 四个词

- **当位。**初、三、五是阳位，二、四、上是阴位。阳爻居阳位、阴爻居阴位，叫当位。
- **得中。**二是下卦的正中，五是上卦的正中。五常比作君，二常比作臣。
- **应。**初与四、二与五、三与上，两两相对。一阴一阳则相应，同性则不应。
- **比。**上下紧邻的两爻也互相牵动。阴爻在阳爻之下，叫“承”；在阳爻之上，叫“乘”，注家多以为不顺。

{{meng5}}

[[4.5|蒙卦六五]]是好例子。阴爻占了阳位，不当位；但它在上卦正中，又与九二相应。爻辞只有四个字：“童蒙，吉。”三条里犯了一条，仍然是吉。

## 用三百八十四爻验一验

下表把全部爻辞分类，数其中出现“吉”字和“凶”字的各有多少条。这个数法很粗：“终吉”“征凶”之类带条件的，都照字计入。但看大势足够了。

{{rules}}

**当位几乎看不出差别。**当位的一百九十二爻，五十七条有“吉”；不当位的同样多，反有六十一条。单凭当位与否断吉凶，和抛硬币相去不远。

**得中差别最大。**二、五两爻有“吉”的占四成多，其余只有两成多；“凶”则不到其余各爻的一半。古人重“中”过于重“正”，在经文用字上看得出来。

**有应略好，也略险。**有应的爻“吉”多一些，“凶”也多一些。有人呼应，事情就动得起来，动起来便两头都有可能。

## 位置自己的脾气

{{places}}

第三爻最难：六十四条里只有六条有“吉”。它在下卦之顶，将出未出，《系辞》说“三多凶，五多功”，正是这个意思。上爻也不好坐，“吉”与“凶”恰好各十七条，事情到头，或收得住，或收不住。

那六条例外因此格外值得读。[[15.3|谦卦九三]]说“劳谦，君子有终，吉”：出了大力而不自夸，在最容易摔跤的位置站住了。反过来，[[23.2|剥卦六二]]既当位又得中，爻辞却是“蔑贞凶”——床已经烂到床板，自己端正也挡不住，何况上面的六五同是阴爻，无人接应。

## 高岛怎么用“应”

有客请高岛占，得[[16.1|豫卦初六]]：“鸣豫，凶。”高岛看的是应：豫卦只有九四一个阳爻，威权在握，初六恰与它相应，是有大人物宠着的样子；自己又在最低处，便扬扬得意，叫嚷起来。他劝来客收敛。客人走后，主人才说，此人把女儿送给某显贵作妾，常借着那人的名头谋利。

照死规矩，有应该是好事。高岛却问：应的是谁，凭什么得来的应？**这四个词不是打分表，是四个问题：你在不在自己该在的地方，有没有守住中间，谁会回应你，紧挨着你的又是谁。**
`,
    en: `
Commentators explain a line by saying that it is in its proper place, that it is central, or that another line answers it. You need these terms to follow any commentary. They are also easily turned into a rule of thumb: proper place good, wrong place bad. Whether that rule holds can be checked by counting.

## Four terms

- **Proper place (當位).** Places 1, 3 and 5 are yang; 2, 4 and 6 are yin. A line whose kind matches its place is in its proper place.
- **Central (中).** Line 2 is the middle of the lower trigram and line 5 the middle of the upper. The fifth is often compared to a ruler and the second to a minister.
- **Correspondence (應).** Lines 1 and 4, 2 and 5, and 3 and 6 are partners. If one is yin and the other yang, they answer each other.
- **Neighbours (比).** Adjacent lines affect each other too. A yin line below a yang line supports it; a yin line sitting on top of a yang line is usually thought awkward.

{{meng5}}

[[4.5|Meng, line 5]] is a good test. It is a yin line in a yang place, so it is out of position. But it is in the middle of its trigram and the yang second line answers it. The text is four characters long: the simple lad, good fortune. It breaks one of the rules and is favourable all the same.

## Checking the rules against 384 lines

The table sorts every line text and counts how many contain the word 吉 (good fortune) or 凶 (misfortune). It is a blunt measure. Conditional phrases such as “misfortune if you advance” count like any other. It is enough to show the general drift.

{{rules}}

**Proper place makes almost no difference.** Of the 192 lines in their proper place, 57 contain 吉. Of the 192 out of place, 61 do. On this evidence, position alone tells you next to nothing about whether a line is favourable.

**Being central makes the most.** More than four in ten central lines contain 吉, against about a quarter of the others, and 凶 is less than half as common. The old preference for the middle over mere correctness shows in the wording of the text itself.

**Being answered cuts both ways.** Answered lines have somewhat more 吉 and somewhat more 凶. When someone responds to you, things start to move, and they can move in either direction.

## Each place has its own temper

{{places}}

The third place is the hardest. Only six of its 64 lines contain 吉. It is the top of the lower trigram, about to leave and not yet out, and the Xici, one of the oldest commentaries, already remarks that third lines are mostly unfortunate and fifth lines mostly successful. The top place is a gamble: 17 lines have 吉 and 17 have 凶.

That makes the exceptions worth reading. [[15.3|Qian (Modesty), line 3]] describes someone who works hard, does not boast, and carries things through; they keep their footing where most people slip. In the other direction, [[23.2|Bo, line 2]] is both central and in its proper place, and it still ends in 凶. The bed is rotting up to its frame, and being upright yourself does not stop that. Nor is there help from above, since the fifth line is yin as well.

## How Takashima used correspondence

A visitor once asked Takashima for a reading and received [[16.1|Yu, line 1]]: crowing about one’s pleasure, misfortune. Takashima looked at the correspondence. Yu has a single yang line, the fourth, which holds all the authority, and the first line is its partner. Here was someone at the very bottom with a powerful patron, and noisy about it. He advised the visitor to be careful. Afterwards the host explained that the guest had placed a daughter as concubine to a high official and traded on the connection.

By the rule of thumb, being answered should have been good. Takashima asked who was answering, and why. **The four terms work better as questions than as a score: are you where you belong, have you kept to the middle, who will respond to you, and who is standing right beside you?**
`,
    ja: `
注釈書は爻を説明するとき、「位を得る」「中を得る」「応がある」といった言い方をします。注を読むには欠かせない言葉ですが、当位なら吉、不当位なら凶、という決まりのように使われがちです。その決まりは本当に成り立つのか、数えてみました。

## 四つの言葉

- **当位。**初・三・五は陽の位、二・四・上は陰の位です。陽爻が陽位に、陰爻が陰位にあれば当位といいます。
- **中。**二爻は下卦の真ん中、五爻は上卦の真ん中です。五は君主に、二は臣下にたとえられます。
- **応。**初と四、二と五、三と上が相手どうし。一方が陰で一方が陽なら応じ合います。
- **比。**隣り合う爻も影響し合います。陰爻が陽爻の下にあれば「承ける」、上に乗れば「乗る」といい、後者は穏やかでないとされます。

{{meng5}}

[[4.5|蒙の六五]]がよい例です。陰爻が陽の位にあるので不当位。しかし上卦の真ん中にあり、九二の陽と応じています。爻辞は「童蒙、吉」の一言。決まりを一つ破っていても吉です。

## 三百八十四爻で確かめる

次の表は、すべての爻辞を分類し、「吉」の字と「凶」の字を含むものを数えたものです。「征けば凶」のような条件つきの言葉もそのまま数えた、大ざっぱな調べ方ですが、傾向を見るには足ります。

{{rules}}

**当位かどうかは、ほとんど差が出ません。**当位の192爻のうち「吉」を含むのは57。不当位の192爻では61で、むしろ多いほどです。当位だけでは吉凶はまず分かりません。

**最も差が出るのは「中」です。**二爻と五爻は四割以上が「吉」を含み、ほかの爻は四分の一ほど。「凶」は半分以下です。正しさより中庸を重んじる考えが、経文の言葉づかいにも表れています。

**「応」は両刃です。**応のある爻は「吉」がやや多く、「凶」もやや多い。応える相手がいれば物事は動き出し、動けばどちらにも転びます。

## 位ごとの気質

{{places}}

最も難しいのは三爻です。64爻のうち「吉」を含むのは六つだけ。下卦の頂上で、出ようとしてまだ出ていない場所です。『繋辞伝』も「三は凶多く、五は功多し」と述べています。上爻は「吉」も「凶」も17ずつで、行き着いた先で収まるか、収まらないか、半々です。

だからこそ例外は読む価値があります。[[15.3|謙の九三]]は「労謙す。君子終わり有り、吉」。大いに働いて誇らない人は、いちばん転びやすい場所でも踏みとどまります。反対に[[23.2|剥の六二]]は当位で中も得ているのに「凶」です。寝台は床板まで傷んでいて、自分が正しくあるだけでは止められない。五爻も陰なので、上からの助けもありません。

## 高島は「応」をどう使ったか

ある客に占いを請われ、高島は[[16.1|豫の初六]]「鳴豫、凶」を得ました。目をつけたのは応です。豫には陽爻が九四の一本しかなく、権威はすべてそこにある。初六はその相手にあたります。つまり、いちばん低い所にいながら大物に目をかけられ、得意になって騒いでいる姿です。高島は身を慎むよう勧めました。客が帰ったあと主人が明かすには、その人は娘をある高官の妾に出し、その名を借りて利を得ていたのでした。

決まりどおりなら、応があるのは良いことのはずです。高島は、誰が応じているのか、なぜ応じているのかを問いました。**四つの言葉は採点表ではなく、四つの問いです。いるべき場所にいるか。真ん中を守っているか。誰が応えてくれるか。すぐ隣にいるのは誰か。**
`,
  },

  "the-eight-trigrams": {
    zh: `
三爻叠成一卦，得 2³ = 8 种，这就是八卦。六十四卦的画面都由它们两两拼成，所以认得这八个，等于认得了全部六十四幅画的零件。下表列出每一卦的自然之象、家中的位置和先天数。

{{trigrams}}

## 三样东西都不必死背

**家人看“少数”。**三爻之中，数目少的那一爻作主。一阳二阴是儿子，一阴二阳是女儿；这一爻在下为长，在中为次，在上为少。震卦阳爻在下，是长男；兑卦阴爻在上，是少女。纯阳为父，纯阴为母。

**先天数是算出来的。**自下而上看三爻，阳记 0，阴记 1，当作二进制数读出来，再加 1，就是先天数。乾是 000，得 1；离是 010，得 3；坎是 101，得 6；坤是 111，得 8。高岛的筮法把策数变成卦，靠的就是这一列数字。

**自然之象看形状。**坎卦外柔内刚，像水流当中有力；离卦外刚内柔，像火焰明亮而中间是空的；艮卦一阳压在上头，像山顶；震卦一阳伏在底下，像雷在地里要冲出来。

## 同样两卦，上下一换就是两回事

天在下、地在上，是[[11]]：天气上升，地气下降，两者相遇，所以通。反过来天在上、地在下，是[[12]]：各回各处，互不往来，所以塞。零件一模一样，只是换了上下。

水火也是如此。水在火上是[[63]]，火能把水烧开，事情成了；火在水上是[[64]]，火往上走，水往下流，还差一步。所以看一卦，不要停在“有水有火”，要问**谁在下，谁在上，它们自己会往哪里动。**

## 高岛怎么用一个三画卦

高岛在爱知县办水泥厂。有一次管事来问来年的行情，他起得[[26.4|大畜六四]]。大畜上卦是艮，他便从艮说起：《说卦传》说艮为手，山又有厚重的意思；用手练成厚实之物，正是水泥。卦名“大畜”是积蓄，爻辞又是“童牛之牿”，把小牛先拦在栏里。他的结论是今年货会压着，宜入库等价钱。

同一个艮，在[[4]]里是挡住泉水的山，在这里是做工的手。八卦的象不是词典里一对一的释义，而是一串相关的东西，要由所问的事来挑。

## 逐个细读

每一卦另有专文，讲它的性情，以及它在上、在下时各是什么样子：

{{trigramLinks}}

两两相配的结果，见[[/hexagrams|六十四卦全表]]。
`,
    en: `
Stack three lines and there are 2³ = 8 possible figures: the eight trigrams. Every one of the 64 hexagrams is a picture assembled from two of them, so learning these eight gives you the parts for all the rest. The table shows each one’s image in nature, its place in the family, and its number in the Earlier Heaven order.

{{trigrams}}

## None of the three columns needs rote learning

**For the family, look for the odd one out.** Whichever kind of line is in the minority decides. One yang among two yin is a son; one yin among two yang is a daughter. If that line is at the bottom the child is the eldest, in the middle the second, at the top the youngest. Zhen has its yang line at the bottom, so it is the eldest son. All yang is the father, all yin the mother.

**The number can be worked out.** Read the lines from the bottom, writing 0 for yang and 1 for yin. Treat the result as a binary number and add one. Qian is 000, which gives 1. Li is 010, which gives 3. Kan is 101, which gives 6. Kun is 111, which gives 8. Takashima’s method uses these numbers to turn a count of stalks into a trigram.

**For the image, look at the shape.** Kan is soft outside and firm inside, like water with a strong current. Li is bright outside and hollow within, like a flame. In Gen the yang line sits on top like a summit; in Zhen it lies underneath, like thunder about to break out of the ground.

## Swap the two halves and you have a different situation

Heaven below and earth above makes [[11]]. Heaven’s nature is to rise and earth’s is to sink, so the two meet, and things flow. Heaven above and earth below makes [[12]]. Each goes back to its own place, nothing passes between them, and things are blocked. The parts are identical.

Water and fire behave the same way. Water over fire is [[63]]: the fire can heat the pot, and the job is done. Fire over water is [[64]]: the flames go up, the water runs down, and there is still a step to go. So do not stop at “this one has water and fire in it”. Ask **which is below, which is above, and which way each would move if left alone.**

## How Takashima used a single trigram

Takashima had a cement works in Aichi. When its manager came to ask about the coming year’s trade, he cast [[26.4|Daxu, line 4]]. The upper trigram is Gen, and he started there. An old commentary lists the hand among Gen’s meanings, and a mountain is thick and solid. Something thick and solid worked up by hand was, he said, cement. The hexagram’s name means great storing-up, and the line is about a young ox kept behind a board. He concluded that stock would sit unsold that year and should be warehoused until the price improved.

The same Gen that is a mountain holding back a spring in [[4]] is a working hand here. Trigram images are not one-to-one dictionary entries. Each is a cluster of related things, and the matter you asked about tells you which to pick.

## Read them one by one

Each trigram has an essay of its own on its character and on how it behaves above and below:

{{trigramLinks}}

For all the combinations, see [[/hexagrams|the table of 64 hexagrams]].
`,
    ja: `
三本の爻を重ねると 2³＝8 通りの形ができます。これが八卦です。六十四卦の絵はどれも、このうちの二つを組み合わせたもの。八つを覚えれば、六十四枚の絵の部品をすべて知ったことになります。次の表に、自然の象、家族の中の位置、先天数をまとめました。

{{trigrams}}

## 三つの列は丸暗記しなくてよい

**家族は「少ないほう」で決まります。**三本のうち数の少ない種類の爻が主役です。陽が一本なら息子、陰が一本なら娘。その爻が下にあれば長子、中なら次子、上なら末子です。震は陽爻が一番下にあるので長男。すべて陽なら父、すべて陰なら母です。

**先天数は計算できます。**下から順に、陽を0、陰を1として並べ、二進数として読んで1を足します。乾は000で1、離は010で3、坎は101で6、坤は111で8。高島の筮法が筮竹の数を卦に変えるときに使うのが、この数です。

**自然の象は形から分かります。**坎は外が柔らかく中が強い、流れに力のある水。離は外が明るく中が空ろな炎。艮は陽爻が頂にある山。震は陽爻が底に潜み、地面から飛び出そうとする雷です。

## 上下を入れ替えると別の話になる

天が下、地が上にあるのが[[11]]。天は昇り、地は降りようとするので、両者は出会い、通じます。天が上、地が下なら[[12]]。それぞれ元の場所へ帰って行き来がなく、塞がります。部品はまったく同じです。

水と火も同様です。火の上に水があれば[[63]]で、湯が沸き、事は成ります。水の上に火があれば[[64]]で、火は上へ、水は下へと離れ、あと一歩が残ります。「水と火の卦だ」で止まらず、**どちらが下でどちらが上か、放っておけばそれぞれどちらへ動くか**を考えてください。

## 高島は一つの小成卦をどう使ったか

高島は愛知でセメント工場を営んでいました。支配人が来年の商いを尋ねに来たとき、得たのは[[26.4|大畜の六四]]です。上卦は艮。彼はそこから読み始めます。『説卦伝』では艮は手であり、山には厚いという意味もある。手で練り上げた厚く堅いもの、つまりセメントだ、と。卦名の大畜は大きく蓄えること、爻辞は若い牛に横木を付けて囲うこと。今年は品が滞るから、倉に入れて値を待つのがよいと判断しました。

[[4]]では泉をせき止める山だった艮が、ここでは働く手になります。八卦の象は辞書のような一対一の訳語ではなく、似たものの集まりです。どれを取るかは、尋ねた事柄が決めます。

## 一つずつ読む

それぞれの性格と、上にあるとき下にあるときの違いは、個別のページに書きました。

{{trigramLinks}}

組み合わせの全体は[[/hexagrams|六十四卦の一覧表]]をご覧ください。
`,
  },

  "moving-lines": {
    zh: `
爻有静有动。传统的蓍草筮法里，每一爻得一个数：七是少阳，八是少阴，都静；九是老阳，六是老阴，都动。阳到极处便转阴，阴到极处便转阳，好比正午之后日头开始偏西。把动爻翻过来，得到的另一卦就是**之卦**，“之”是“往”的意思。

{{change}}

## 同样两卦，方向不同，读的就不同

初学的人常以为，起得“蒙之剥”，便是把蒙和剥两卦合起来看。其实真正要读的是一条爻辞，而方向一变，爻辞就换了。

[[4]]的第二爻由阳变阴，成为[[23]]；剥的第二爻由阴变阳，又成为蒙。来去之间是同样两卦：

- **蒙之剥**，读[[4.2|蒙九二]]：“包蒙吉，纳妇吉，子克家。”能容得下不懂事的人，家里的事有人担得起来。
- **剥之蒙**，读[[23.2|剥六二]]：“剥床以辨，蔑贞凶。”床已经烂到床板了。

一吉一凶。这不是孤例。三百八十四爻两两相对，成一百九十二组，其中有十二组像这样：一头只言吉，另一头只言凶。之卦若与动爻同等看待，这两种处境就分不开了。所以次序是：**先本卦卦辞，次动爻，最后才看之卦。**

## 之卦能补什么

高岛任北海道炭矿铁道会社社长时，去北海道之前占整顿之事，得[[41.3|损卦六三]]，之大畜：“三人行，则损一人；一人行，则得其友。”他据这条爻辞断定，公司冗员太多，应当三分减一，随后单身赴任，照此裁减。

第二次是煤卖不出去，他又起得同一爻。这回爻辞仍然是主，他说少则得利、多则有损；但他接着往下看损卦四、五、上三爻，把它们当作事情往后的几步。可见动爻定下要害之后，别处的文字可以用来看后续。它们是补充，不能推翻动爻。

## 要是动了不止一爻

高岛的略筮每次恰动一爻，没有这个难题。用三枚铜钱或古法起卦，动爻从零到六都可能有。宋代朱熹在《易学启蒙》里整理过一套读法，后来最通行：

{{zhuxi}}

看得出它的用意：动爻少，就读动的；动爻多，静的反而成了少数，就去之卦里读那几条静的；正好一半，便两卦的卦辞并看。无论几爻动，最后都收到一两条文字上，不会六条都读。

高岛的选择更干脆，在起卦时就只许动一爻。得失如何，见[[/yarrow-vs-coins]]。
`,
    en: `
Some lines are still and some are moving. In the classical yarrow method each line comes out as a number. Seven (young yang) and eight (young yin) are still. Nine (old yang) and six (old yin) are moving: they have gone as far as they can and are about to turn into their opposite, as the sun begins to sink once noon has passed. Turn the moving lines over and you have a second figure, the **changed hexagram** (之卦). The character 之 here simply means “going to”.

{{change}}

## The same two hexagrams, read in opposite directions

Beginners often take “Meng changing to Bo” to mean that Meng and Bo should be blended together. What you actually read is one line, and it is a different line depending on which way you are going.

Turn over the second line of [[4]] and you get [[23]]. Turn over the second line of Bo and you are back at Meng. The pair is the same in both cases:

- **Meng going to Bo** is read from [[4.2|Meng, line 2]], which speaks of bearing with the inexperienced and of a son able to run the household. It says 吉, good fortune, twice.
- **Bo going to Meng** is read from [[23.2|Bo, line 2]], where the bed is rotting up to its frame. It says 凶, misfortune.

This is no freak example. The 384 lines form 192 such pairs, and in twelve of them one end mentions only good fortune while the other mentions only misfortune. Give the changed hexagram equal weight and you lose the difference between the two situations. Hence the order: **the judgment of the first hexagram, then the moving line, and the changed hexagram last.**

## What the rest can add

When Takashima became president of the Hokkaido coal and railway company in 1892, he cast on how to reform it before travelling north. He received [[41.3|Sun, line 3]], going to Daxu: when three walk together one is lost; one who walks alone finds a companion. He took it as an instruction to cut by a third, went north on his own, and began with the directors and officers.

Later the company’s coal was not selling, and he received the same line again. The line still led: less brings gain, more brings loss. This time, though, he read on through lines 4, 5 and 6 as the stages that would follow. Once the moving line has settled the main point, other passages can fill in what comes after. They add to it and do not overrule it.

## If more than one line moves

Takashima’s method moves exactly one line, so the question never arises. With three coins or the classical stalks you can get anything from none to six. The best-known scheme is the one Zhu Xi set out in the twelfth century:

{{zhuxi}}

The idea behind it is easy to see. When few lines move, read the ones that move. When most of them move, the still ones are the exception, so read those, in the changed hexagram. When it is half and half, compare the two judgments. In every case you end up with one or two short texts and never with all six lines.

Takashima’s solution was blunter: allow only one moving line in the first place. [[/yarrow-vs-coins]] looks at what that gains and costs.
`,
    ja: `
爻には静かなものと動くものがあります。古い筮法では一爻ごとに数が出ます。七（少陽）と八（少陰）は静、九（老陽）と六（老陰）は動。正午を過ぎた日が傾き始めるように、極まったものは反対へ転じます。動爻を裏返してできるもう一つの卦が**之卦**です。「之」は「ゆく」という意味です。

{{change}}

## 同じ二つの卦でも、向きが違えば読む文が違う

「蒙の剥に之く」と出ると、蒙と剥を混ぜて読むものだと思われがちです。実際に読むのは一つの爻辞で、向きが変わればその爻辞が入れ替わります。

[[4]]の二爻を裏返すと[[23]]になり、剥の二爻を裏返すと蒙に戻ります。組み合わせは同じ二卦です。

- **蒙から剥へ**なら、読むのは[[4.2|蒙の九二]]。「蒙を包む、吉。婦を納る、吉。子、家を克くす」。未熟な者を受け入れ、家を任せられる子がいる。
- **剥から蒙へ**なら、読むのは[[23.2|剥の六二]]。「牀を剥するに辨を以てす」。寝台が床板まで傷んでいて、凶です。

片方は吉、片方は凶。珍しい例ではありません。384爻は192組の対になりますが、そのうち12組は、一方が吉だけを、もう一方が凶だけを語ります。之卦を動爻と同じ重さで読むと、この違いが消えてしまいます。だから順序は、**本卦の卦辞、動爻、最後に之卦**です。

## ほかの文は何を補うか

明治二十五年、北海道炭礦鉄道の社長となった高島は、赴任の前に改革について占い、[[41.3|損の六三]]を得ました。之卦は大畜。「三人行けば一人を損す。一人行けば其の友を得」。人が多すぎる、三分の一を減らせということだと読み、単身で北海道へ渡って役員から手をつけました。

その後、石炭が売れずに困ったときも、同じ爻が出ました。このときも柱は爻辞で、少なければ得、多ければ損と読みます。ただし続けて損の四・五・上爻にも目を通し、その後の段階として扱いました。動爻が要点を定めたあとなら、ほかの文は先の成り行きを補えます。ただし、動爻を覆すものではありません。

## 二つ以上動いたら

高島の略筮では動爻は必ず一つなので、この問題は起きません。銭三枚や古法では、〇から六までどれもありえます。最もよく知られているのは、南宋の朱熹が『易学啓蒙』でまとめた読み方です。

{{zhuxi}}

狙いははっきりしています。動く爻が少なければ動いた爻を読む。多ければ静かな爻のほうが少数派なので、之卦でそちらを読む。ちょうど半分なら二つの卦辞を並べる。どの場合も一つか二つの短い文に絞られ、六爻すべてを読むことはありません。

高島はもっと思い切って、初めから一爻しか動かないようにしました。その得失は[[/yarrow-vs-coins]]で取り上げます。
`,
  },

  "related-hexagrams": {
    zh: `
六十四卦不是六十四个各自独立的格子。把一卦倒过来、翻过去、或者往里看，都会得到另一卦。这些亲缘不是后人的游戏，经文自己就用到了。

## 三种关系

- **综卦：**整卦上下颠倒，好比两个人对面坐着，看同一样东西。
- **错卦：**六爻阴阳全变，处处相反。
- **互卦：**取二、三、四爻作下卦，三、四、五爻作上卦，看的是藏在中间的那一卦。

以[[4]]为例：

{{relations}}

## 综卦：经文自己的证据

一卦颠倒之后，初爻成了上爻，二爻成了五爻，三爻成了四爻。如果综卦真有关系，对应的两爻应当能看出痕迹。确实有：

- [[41.5|损卦六五]]：“或益之十朋之龟，弗克违。”[[42.2|益卦六二]]也是这一句，一字不差。损倒过来就是益，五爻倒过来就是二爻。
- [[43.4|夬卦九四]]：“臀无肤，其行次且。”[[44.3|姤卦九三]]开头也是这八个字……夬倒过来正是姤，四爻倒过来正是三爻。
- [[63.3|既济九三]]说高宗“伐鬼方”，[[64.4|未济九四]]又说“震用伐鬼方”，同一场征伐，写在两卦颠倒后重合的位置上。

损与益共用一句话，意思就很深：同一件礼物，从给的一方看是损，从受的一方看是益。

## 六十四卦其实是三十六幅图

通行本的卦序两卦一组，每组都是综卦。只有八个卦颠倒过来还是自己：乾、坤、颐、大过、坎、离、中孚、小过。它们没有综卦可配，便与错卦相配，成四组。于是二十八组颠倒的，加上八个不变的，六十四卦实际只有三十六个不同的形状。

还有八卦更特别：泰否、随蛊、渐归妹、既济未济这四组，颠倒过来恰好也就是阴阳全变，综卦与错卦是同一卦。

## 互卦：越往里越少

互卦只用中间四爻，首尾两爻不参与，所以每四卦共有一个互卦，六十四卦的互卦只有十六种。再取一次互卦，就只剩四种：乾、坤、既济、未济。剥去外层，里面要么纯阳、纯阴，要么阴阳相间。

高岛用互卦，多是用来解释爻辞里某个字的来历。他讲蒙卦“初筮告”，说二至四爻互出震，震为草，便是手里的蓍草；讲蒙卦六五“顺以巽也”，说三至五爻互出坤，坤为顺。这是汉代以来象数家的手法。你可以觉得牵强，但知道他在做什么，读注时就不会被突然冒出来的“坤”弄糊涂。

## 什么时候用得上

起得一卦，仍以卦辞和动爻为准，亲缘卦只作参照。最有用的一问来自综卦：**这件事，对面那个人看是什么样子？**错卦可以问：若事事相反，会是什么局面？互卦可以问：表面之下还有什么在动？

每一卦页面的左栏都列出它的综、错、互卦，点过去便可以对照。
`,
    en: `
The 64 hexagrams are not 64 separate boxes. Turn one upside down, switch all its lines, or look at its middle, and you arrive at another. Later scholars made a great deal of these relations, but the oldest layer of the text already uses one of them.

## Three relations

- **Inverse (綜):** the whole figure turned upside down, the way two people facing each other see the same object on the table between them.
- **Opposite (錯):** every line changed, so that the two differ at every point.
- **Nuclear (互):** lines 2, 3 and 4 taken as the lower trigram and 3, 4 and 5 as the upper; the hexagram hidden in the middle.

For [[4]] they are:

{{relations}}

## Evidence for the inverse in the text itself

When a hexagram is turned over, its first line becomes the sixth, its second the fifth, and its third the fourth. If the relation means anything, the matching lines should show some trace of it. They do:

- [[41.5|Sun, line 5]] tells of a gift of tortoises worth ten strings of cowries that cannot be refused. [[42.2|Yi, line 2]] has the same words, character for character. Decrease turned over is Increase, and its fifth line lands on the second.
- [[43.4|Guai, line 4]] describes someone with no skin on their haunches who walks with difficulty. [[44.3|Gou, line 3]] opens with the identical phrase. Those two hexagrams are inverses, and fourth turns into third.
- [[63.3|Jiji, line 3]] has the campaign against the Demon Territory, and [[64.4|Weiji, line 4]] mentions it again, once more in the matching place.

The shared sentence in Decrease and Increase makes a point of its own. It is one and the same gift, a loss seen from the giver’s side and a gain seen from the receiver’s.

## Sixty-four hexagrams, thirty-six shapes

The traditional order sets the hexagrams out in twos, and nearly every pair is a hexagram and its inverse. Eight look the same upside down: Qian, Kun, Yi (27), Daguo, Kan, Li, Zhongfu and Xiaoguo. Having no inverse, they are matched with their opposites instead, in four pairs. Twenty-eight shapes that can be turned over, plus eight that cannot, means the whole book is built from only thirty-six.

Eight others are special in a different way. In the pairs Tai and Pi, Sui and Gu, Jian and Guimei, Jiji and Weiji, turning the figure over gives the same result as changing every line.

## The nuclear hexagram: fewer each time

The nuclear hexagram uses only the middle four lines and ignores the ends, so every four hexagrams share one, and there are only sixteen in all. Take the nuclear of the nuclear and just four remain: Qian, Kun, Jiji and Weiji. Strip off the outer layers and what is left is all yang, all yin, or a strict alternation of the two.

Takashima mostly uses it to explain where a particular word comes from. On Meng’s phrase about the first divination, he notes that lines 2 to 4 form Zhen, which can stand for plants, and so for the yarrow stalks in the hand. On line 5 he finds Kun in lines 3 to 5, and Kun means compliance, a word used in the commentary on that line. This is a technique that goes back to Han-dynasty scholars. You may find it strained, but once you know what he is doing, a trigram that seems to come from nowhere will no longer throw you.

## When to use them

The judgment and the moving line still decide a reading; related hexagrams are for perspective. The most useful question comes from the inverse: **what does this look like to the person on the other side?** The opposite asks what things would be like if every element were reversed, and the nuclear asks what is going on under the surface.

Every hexagram page lists its inverse, opposite and nuclear in the left column, so you can go across and compare.
`,
    ja: `
六十四卦は、ばらばらの六十四個の箱ではありません。逆さにする、全部裏返す、中をのぞく。そのたびに別の卦が現れます。後世の学者の遊びのようですが、実は経文そのものがこの関係を使っています。

## 三つの関係

- **綜卦：**卦を上下逆さにしたもの。向かい合った二人が、机の上の同じ物を見ているような関係です。
- **錯卦：**六爻の陰陽をすべて変えたもの。どこを取っても反対です。
- **互卦：**二・三・四爻を下卦、三・四・五爻を上卦としたもの。真ん中に隠れている卦です。

[[4]]の場合はこうなります。

{{relations}}

## 綜卦の証拠は経文の中にある

卦を逆さにすると、初爻は上爻に、二爻は五爻に、三爻は四爻になります。綜卦に意味があるなら、重なり合う爻に何か跡があるはずです。実際にあります。

- [[41.5|損の六五]]の「或いは之を益す、十朋の亀も違う克わず」。同じ文が[[42.2|益の六二]]に一字も違わず出てきます。損を逆さにすると益、五爻は二爻に重なります。
- [[43.4|夬の九四]]の「臀に膚无し、其の行くこと次且たり」。[[44.3|姤の九三]]も同じ言葉で始まります。夬の逆さが姤で、四爻は三爻に重なります。
- [[63.3|既済の九三]]に鬼方を伐つ話があり、[[64.4|未済の九四]]にもまた鬼方が出てきます。これも重なる位置です。

損と益が同じ一文を分け合っているのは、意味深いことです。一つの贈り物が、贈る側から見れば損、受ける側から見れば益なのです。

## 六十四卦は三十六の形でできている

伝統的な順序では卦が二つずつ組になり、ほとんどが綜卦どうしです。逆さにしても変わらない卦が八つあります。乾・坤・頤・大過・坎・離・中孚・小過。綜卦がないため、錯卦どうしで四組になります。逆さにできる形が二十八、変わらない形が八つ。つまり全体は三十六の形からできています。

別の意味で特別な八卦もあります。泰と否、随と蠱、漸と帰妹、既済と未済。この四組は、逆さにしても、陰陽をすべて変えても、同じ相手になります。

## 互卦は中へ入るほど少なくなる

互卦は真ん中の四本だけを使い、両端は関係しません。そのため四つの卦が一つの互卦を共有し、互卦は全部で十六種しかありません。互卦の互卦を取ると、残るのは乾・坤・既済・未済の四つだけ。外側をはがすと、陽ばかりか、陰ばかりか、陰陽が交互に並ぶ形になります。

高島が互卦を使うのは、たいてい爻辞のある字がどこから来たかを説明するときです。蒙の「初筮は告ぐ」では、二〜四爻に震があり、震は草だから手に持つ蓍のことだと言います。六五の注では、三〜五爻に坤があり、坤は「順」だと述べます。漢代以来の象数の手法です。こじつけに感じるかもしれませんが、何をしているかを知っていれば、突然「坤」が出てきても戸惑いません。

## いつ使うか

占いの読みは、あくまで卦辞と動爻が基本で、関連する卦は視点を変えるためのものです。いちばん役に立つ問いは綜卦から出てきます。**この件は、向かい側にいる人からどう見えるか。**錯卦なら、すべてが逆だったらどうか。互卦なら、表面の下で何が動いているか。

各卦のページの左欄に綜卦・錯卦・互卦を載せています。行き来して見比べてください。
`,
  },

  "takashima-donsho": {
    zh: `
高岛嘉右卫门（1832–1914），号呑象，在日本以占筮闻名。可是他前半生并不靠《易》吃饭。他是商人、包工头，修过铁路、点过煤气灯，还坐过牢。读他的《高岛易断》，先知道这些，才明白为什么他说起《周易》来总像在谈一桩具体的生意。

## 从商人到囚徒

日本国立国会图书馆的[[https://www.ndl.go.jp/portrait/datas/4411|人物简介]]勾勒了他的前半生：1859 年横滨开港，他去开了贸易店；次年因买卖幕府禁止的物品入狱，在狱中接触到《易经》；1865 年出狱，此后以土木承包为业。

他自己在占例里也常提起这段日子。[[53.3|渐卦九三]]之下记着：在押时，有个姓和田的狱吏忽然问他，何不为自己的案子卜一卦？他起得渐之观，爻辞说“夫征不复，妇孕不育，凶；利御寇”。字面很凶，他却逐句往案子上落：“不复”是旧案不再追究，“不育”是不会再生枝节，“御寇”是审案的官。末了《象传》有“顺相保也”，他认定能保他的就是眼前这位和田。据他说，后来和田升了职，五十个月的刑期减为二十个月。

这一则最能见出他的手法，也最能见出它的危险：同样的爻辞，换一个人，完全可以读成大难临头。

## 四大业

出狱后，他接下神奈川到横滨之间填海筑路的工程，好让日本第一条铁路通过；1871 年办起一所教西学的学校。横滨的煤气灯也是他参与兴办的。

这些事，他说与一次占筮有关。明治初年他占自己一生的方向，得[[1.2|乾卦九二]]，之同人：“见龙在田，利见大人。”他说，龙出现在田野上，就是自己从牢里出来重见天日；利见大人，就是结交当朝主事的人。又取“同人”与众人同事之意，创办铁道、煤气、学校、轮船四项事业。同一则里他说自己坐牢七年，与图书馆所记 1860 至 1865 年对不上。占例是他的回忆，不是档案，读时要留这个心。

1876 年，他四十多岁，退出实业，专心治《易》。不过并没有真的闲下来：此后的占例里，他还在爱知办水泥厂，1892 年又出任北海道炭矿铁道会社社长。

## 《高岛易断》是怎样一本书

它按六十四卦排列，每卦、每爻之下大致有三层：先解释经文；再分事占断，如时运、商业、家宅、婚姻；最后是占例，写明谁来问、问什么、得什么卦、怎样断、后来如何。

本站所据的本子里，占例共五百零三则。写明年份的，大多落在 1885 到 1898 年之间，正是日本修铁路、开议会、办公司的年代。来问的有县知事、铁道局长、生丝商、矿山经营者，问的是桥怎么修、丝价涨不涨、市长选不选得上。涉及战事和疾病的一百零八则，本站没有收录，其余三百九十五则都附在中文各爻页面上。

## 今天怎么读

**灵验之说，听一半。**占例由他本人挑选、本人记录，结局也由他本人讲述。不应验的有多少，书里不会告诉你。它不能证明占筮有效。

**看他怎样从字走到事。**这才是书里真正可学的。[[45.1|萃卦初六]]一则，他从“泽在地上”看到洪水，又从坤为地想到培土筑基；[[16.1|豫卦初六]]一则，他从应爻看出来客背后有靠山。每一步都指得出根据，你可以同意，也可以反驳。

**分清时代。**书中谈到政治、女性和邻国，带着明治人的眼光。把它当作那个时代的记录来读，不必替他辩护，也不必照搬。

若想看他本人怎样完整走一遍，可读[[/worked-example]]；手法本身见[[/takashima-method]]。
`,
    en: `
Takashima Kaemon (1832–1914), who wrote under the name Donshō, is remembered in Japan as a diviner. For the first half of his life he was nothing of the kind. He was a merchant and a building contractor who worked on a railway, helped light Yokohama with gas, and spent years in prison. It helps to know this before opening his <i>Ekidan</i>, because he talks about the I Ching like someone discussing a job that has to be finished.

## From merchant to prisoner

The [[https://www.ndl.go.jp/portrait/datas/4411|short biography]] published by Japan’s National Diet Library gives the outline. When Yokohama opened to foreign trade in 1859 he set up a trading shop there. The next year he was jailed for dealing in goods the shogunate had banned, and it was in prison that he came to the I Ching. He was released in 1865 and went into construction.

He often returns to those years in his own cases. Under [[53.3|Jian, line 3]] he recalls a jailer named Wada suddenly asking why he did not cast on his own trial. The line he received is grim: a husband marches out and does not return, a wife conceives and does not bring the child to term, misfortune; it is good for fending off raiders. Takashima fitted it to his case phrase by phrase. “Does not return” meant the old charge would not be reopened. The pregnancy that comes to nothing meant no new trouble would grow out of it. The one who fends off raiders was the examining official, and the commentary’s remark about protecting one another pointed to Wada himself. By his account Wada was then promoted and a sentence of fifty months was cut to twenty.

No other case shows his way of working so well, or its danger. Someone else could have read the same words as a disaster on its way.

## Four enterprises

After his release he took the contract to fill in the shoreline between Kanagawa and Yokohama so that Japan’s first railway could cross it. In 1871 he founded a school for Western learning. He was also among those who brought gas lighting to Yokohama.

He connects all this with one reading. Early in the Meiji period he cast on the direction of his life and received [[1.2|Qian, line 2]], going to Tongren: a dragon appears in the field, it is good to see the great person. The dragon in the field, he says, was himself, out of prison and in daylight again. The great people were the statesmen he came to know. From Tongren, fellowship with others, he took the idea of founding four public enterprises: a railway, gas, a school and a steamship line. In the same passage he says he was imprisoned for seven years, which does not match the library’s dates of 1860 to 1865. The cases are his recollections, not archives, and should be read that way.

In 1876, in his forties, he left business to study the I Ching. The retirement was not very strict. Later cases have him running a cement works in Aichi, and in 1892 he became president of the Hokkaido coal and railway company.

## What kind of book it is

The <i>Ekidan</i> follows the order of the 64 hexagrams. Under each hexagram and each line there are roughly three layers. He explains the text. He gives short readings by topic, such as fortune, trade, the home and marriage. Then come the cases: who asked, what about, what was cast, how he read it, and what happened.

The edition behind this site has 503 cases. Most of those that give a date fall between 1885 and 1898, when Japan was laying railways, opening its parliament and founding companies. Prefectural governors, a railway chief, silk dealers and mine managers want to know how to rebuild a bridge, whether the price of silk will hold, who will be elected mayor. We leave out the 108 cases that touch on war or illness. The other 395 are on the Chinese versions of the line pages, in Chinese.

## Reading him today

**Discount the success stories.** He chose the cases, he wrote them down, and he reports how they turned out. The book does not say how many readings failed. It is not evidence that divination works.

**Watch how he gets from the words to the matter in hand.** This is what can really be learned from him. Under [[45.1|Cui, line 1]] he sees a flood in “lake above earth” and gets the remedy, a raised earth footing, from the lower trigram. Under [[16.1|Yu, line 1]] he infers from the corresponding line that his visitor has a powerful protector. He shows his grounds each time, so you can agree or argue.

**Keep the period in mind.** On politics, on women and on neighbouring countries he speaks as a man of his time. It is a record of that time, and needs neither defending nor imitating.

To follow one of his readings from the first stalk to the last word, see [[/worked-example]]. The procedure is in [[/takashima-method]].
`,
    ja: `
高島嘉右衛門（1832–1914）、号は呑象。易占の大家として知られていますが、人生の前半は易で暮らしていたわけではありません。商人であり、土木の請負人であり、鉄道工事に携わり、ガス灯をともし、牢にも入った人です。それを知ってから『高島易断』を開くと、彼の易がいつも具体的な仕事の話のように聞こえる理由が分かります。

## 商人から囚人へ

国立国会図書館の[[https://www.ndl.go.jp/portrait/datas/4411|人物解説]]によれば、安政六年（1859）の横浜開港に際して貿易店を開き、翌年、幕府の禁制品を売買した罪で投獄され、獄中で『易経』に触れました。慶応元年（1865）に出獄し、その後は土木建築の請負を中心に事業を営みます。

本人も占例の中でたびたびこの時期を振り返っています。[[53.3|漸の九三]]には、在獄中に和田という役人から、自分の罪案を占ってみてはどうかと突然言われた話があります。得た爻辞は「夫征きて復らず、婦孕みて育せず、凶。寇を禦ぐに利ろし」。字面は不吉です。高島はこれを一句ずつ自分の件に当てはめました。「復らず」は過ぎた件が蒸し返されないこと、「育せず」は新たな面倒が生じないこと、「寇を禦ぐ」のは取り調べの役人。そして小象の「順いて相保つ」から、自分を守ってくれるのは目の前の和田だと見ました。本人の記録では、その後和田が昇進し、五十か月の刑が二十か月に減ったといいます。

彼の読み方がいちばんよく見える占例であり、その危うさも見える占例です。別の人なら、同じ言葉を災難の予告と読んだかもしれません。

## 四つの事業

出獄後は、京浜間の鉄道を通すため、神奈川から横浜にかけての海面埋め立てを請け負いました。明治四年（1871）には洋学を教える藍謝堂（高島学校）を設立。横浜のガス灯の事業にも加わっています。

本人は、これらを一つの占いと結びつけています。明治の初め、自分の進む方向を占って[[1.2|乾の九二]]、之卦は同人を得ました。「見龍田に在り、大人を見るに利ろし」。田に現れた龍は、牢を出て再び日の目を見た自分。大人とは、交わるようになった政府の要人たち。そして「同人」、人と事を共にするという卦の意味から、鉄道・ガス・学校・汽船の四大事業を興したと書いています。同じ文章で獄中生活を七年としていますが、図書館の解説の1860年から1865年とは合いません。占例は公文書ではなく、本人の回想として読む必要があります。

明治九年（1876）、四十代で実業界を退き、易学に打ち込みます。もっとも、完全に引退したわけではなく、その後の占例では愛知でセメント工場を営み、明治二十五年には北海道炭礦鉄道の社長になっています。

## 『高島易断』はどんな本か

六十四卦の順に並び、各卦・各爻の下はおおよそ三層になっています。まず経文の解釈。次に時運・商業・家宅・婚姻など、事項別の短い占断。最後に占例で、誰が何を尋ね、何の卦を得て、どう読み、その後どうなったかが書かれます。

このサイトの底本には占例が503件あります。年の分かるものの多くは1885年から1898年に集まっています。鉄道が延び、議会が開かれ、会社が次々に生まれた時代です。県知事、鉄道局長、生糸商、炭鉱の経営者が、橋の架け直し、生糸の相場、市長選挙の行方を尋ねています。戦争と病気に関わる108件は掲載せず、残る395件を中国語版の各爻ページに漢文のまま載せています。

## いま読むなら

**的中の話は割り引いて聞く。**占例を選んだのも、書いたのも、結末を語るのも本人です。外れた占いがどれだけあったかは書かれていません。易占が当たる証拠にはなりません。

**言葉から事柄へどう進むかを見る。**学べるのはここです。[[45.1|萃の初六]]では「沢が地の上にある」形に洪水を見て、下卦の坤から盛り土という策を引き出します。[[16.1|豫の初六]]では、応じる爻から来客に後ろ盾があることを見抜きます。どの一歩にも根拠が示されているので、納得することも、反論することもできます。

**時代を区別する。**政治、女性、隣国についての言葉には明治の人の見方が出ています。その時代の記録として読めばよく、弁護する必要も、まねる必要もありません。

一つの占いを初めから終わりまで追うなら[[/worked-example]]、手順そのものは[[/takashima-method]]へどうぞ。
`,
  },

  "yarrow-vs-coins": {
    zh: `
起卦的方法，常见的有三种：古法用蓍草，经十八变成一卦；三枚铜钱，掷六次成一卦；高岛的略筮法，分三次蓍草成一卦。三者都给你六十四卦之一，差别在动爻：会动几条，哪一种爻容易动。

## 手上的功夫

**大衍十八变**依《系辞》“大衍之数五十，其用四十有九”而来。每一爻要分、挂、揲、归三遍，六爻共十八变，熟手也要十五分钟上下。慢，正是它的用意之一。

**铜钱**掷六次，每次看三枚的正反，从下往上记六爻，一两分钟便成。

**高岛三变**仍用四十九策，但只分三次：第一次定下卦，第二次定上卦，第三次定动爻。每次左手的余数都要加上挂起的那一策。细节见[[/takashima-method]]。

## 蓍草与铜钱：概率不一样

{{odds}}

两种方法都是每四爻有一爻动，阴阳也各占一半。差别在于**谁动**。铜钱一视同仁，阴爻阳爻都有四分之一的机会动。蓍草偏向一边：成了阳爻，八次里有三次是动的；成了阴爻，八次里只有一次。

落到整卦上，差别便很可观。用蓍草得到六爻皆阴的坤卦，有四成五的机会一爻不动；得到六爻皆阳的乾卦，全静的机会只有百分之六。用铜钱，两者都是百分之十八。古法里阴是安静的，阳是好动的，这倒合乎《易》对阴阳的看法。至于当初是有意还是巧合，没有人知道。

（蓍草的几个分数，是假定每次数剩的余数机会均等算出来的，通行的说法都是如此；真用手分，略有出入。）

## 一次会动几爻

铜钱和蓍草，每爻动的机会都是四分之一，所以动爻个数的分布相同：

{{moving}}

恰好动一爻的，只有三分之一多一点。将近一半的时候要面对两条以上动爻，彼此还可能一吉一凶；另有近五分之一一爻不动。于是才需要[[/moving-lines]]里那样的读法规则。

高岛的办法是在源头解决：第三次分策，得数一到六，指定一爻动，不多也不少。代价也明白：它从不说“此事静而无变”，也不会告诉你处处都在变。

## 三变真的均匀吗

高岛的方法有八种下卦、八种上卦、六个爻位，共 384 种结果。常有人说每种机会都是 1/384。这话要加一个条件：**左手分到 1 策到 48 策，每种机会相同。**在这个条件下，八八数的余数恰好各占六种，六六数的余数恰好各占八种，确实完全均匀。

可是人手分策，多半落在中间附近。我们试算了一下：若左手策数以一半为中心、上下常差三策左右，乾、兑各约占百分之十三点九，巽、坎最少，约占百分之十一点一，与均匀的百分之十二点五相差不大。若分得过于整齐，上下只差两策，偏差就很厉害：最多的近百分之十九点四，最少的不到百分之六。

所以书上说“随手分”“不可瞄着分”，不只是心诚的问题。**手越放得开，结果越公平。**

## 选哪一种

- 想问一件具体的事，要一个集中的回答：高岛三变。只读一条爻辞，初学者最不容易迷路。
- 手边没有蓍草，或想看局面里有几处在变：铜钱。
- 想把起卦本身当作静心的功夫，又有一段完整的时间：十八变。

选定一种就用下去。换来换去，多半是在等一个中意的答案。
`,
    en: `
There are three common ways to cast a hexagram. The classical one sorts yarrow stalks through eighteen changes. The popular one tosses three coins six times. Takashima’s divides the stalks just three times. Each gives you one of the 64 hexagrams. They differ in the moving lines: how many you get, and which kind of line tends to move.

## What your hands do

**Eighteen changes.** The procedure comes from a passage in the Xici which says that the number of the great expansion is fifty, of which forty-nine are used. Each line needs three rounds of dividing, setting one aside, counting off and collecting, so six lines take eighteen. Even with practice, allow about a quarter of an hour. The slowness is part of the point.

**Three coins.** Toss them six times, note heads and tails, and build the figure from the bottom. It takes a minute or two.

**Takashima’s three changes.** You still use 49 stalks, but you divide them only three times: once for the lower trigram, once for the upper and once for the moving line. Each time you add the one stalk held aside to the remainder in the left hand. The details are in [[/takashima-method]].

## Stalks and coins do not have the same odds

{{odds}}

In both methods one line in four moves, and yin and yang come up equally often. What differs is **which lines move**. Coins treat yin and yang alike: either moves a quarter of the time. The stalks do not. A yang line is moving three times in eight, a yin line only once in eight.

Over a whole hexagram that adds up. If the stalks give you Kun, all yin, there is a 45% chance that nothing in it moves. If they give you Qian, all yang, the chance is 6%. With coins it is 18% for both. In the old method yin tends to rest and yang tends to act, which suits the way the I Ching speaks of them. Whether anyone intended it is not known.

(The fractions for the stalks assume that every remainder is equally likely when you count off, as published figures generally do. Real hands will depart from them slightly.)

## How many lines will move

With coins or eighteen changes, each line has a one-in-four chance of moving, so the spread is the same for both:

{{moving}}

You get exactly one moving line only a little over a third of the time. In nearly half of all casts there are two or more, and they may contradict each other. In nearly a fifth there are none. That is why rules like those in [[/moving-lines]] had to be invented.

Takashima deals with the problem at the source. His third division gives a number from one to six, and that line moves, no more and no fewer. The cost is plain too. His method can never tell you that a matter is settled and still, or that everything is shifting at once.

## Are the three changes really even?

Eight lower trigrams, eight upper and six lines make 384 possible results, and it is often said that each has a chance of 1 in 384. That needs a condition: **every split, from 1 to 48 stalks in the left hand, must be equally likely.** If so, each remainder by eights turns up exactly six ways and each remainder by sixes exactly eight ways, and the method is perfectly fair.

People, however, tend to divide a bundle near the middle. We worked out what that does. If the left-hand count is centred on half and typically strays by about three stalks, the commonest trigrams come up about 13.9% of the time and the rarest 11.1%, not far from an even 12.5%. If the split is very neat, straying by only about two, the bias becomes serious: 19.4% for the commonest and under 6% for the rarest.

So the old advice to divide freely and never aim is about more than sincerity. **The looser the hand, the fairer the result.**

## Which to choose

- For a specific question and a focused answer, use Takashima’s three changes. With a single line to read, a beginner is least likely to get lost.
- If you have no stalks, or want to see how many parts of a situation are in motion, use coins.
- If you want the casting itself to be a time of quiet, and you have the time, use eighteen changes.

Then stay with your choice. Switching between methods is usually a way of waiting for an answer you like.
`,
    ja: `
卦を立てる方法で、よく使われるのは三つです。筮竹を十八回さばく古法（本筮法）、銭三枚を六回投げる方法、そして筮竹を三回だけ分ける高島の略筮法。どれも六十四卦の一つを与えてくれます。違うのは動爻です。いくつ動くか、どの爻が動きやすいか。

## 手の動き

**十八変**は、『繋辞伝』の「大衍の数五十、其の用四十有九」に基づきます。一爻ごとに、分ける・掛ける・数える・まとめるを三度くり返し、六爻で十八変。慣れても十五分ほどかかります。この遅さも方法の一部です。

**銭**は三枚を六回投げ、表裏を見て下から爻を記します。一、二分で終わります。

**高島の三変**は同じ四十九本を使いますが、分けるのは三回だけ。一回目で下卦、二回目で上卦、三回目で動爻を決めます。毎回、左手の余りに、掛けておいた一本を加えます。詳しくは[[/takashima-method]]へ。

## 筮竹と銭では確率が違う

{{odds}}

どちらも四爻に一つが動き、陰と陽は半々に出ます。違うのは**どちらが動くか**です。銭では陰も陽も四分の一ずつ。筮竹では偏りがあり、陽爻は八回に三回動くのに、陰爻は八回に一回しか動きません。

卦全体で見ると大きな差になります。筮竹で六爻すべて陰の坤が出た場合、一つも動かない確率は約45％。すべて陽の乾なら約6％です。銭ならどちらも約18％。古法では陰は静まり、陽は動く。易が語る陰陽の性格によく合っていますが、意図されたものか偶然かは分かりません。

（筮竹の分数は、数えた余りがどれも同じ確率で出ると仮定した、一般に行われている計算です。実際に手で分ければ少しずれます。）

## いくつ動くか

銭でも十八変でも、一爻が動く確率は四分の一なので、動爻の数の分布は同じになります。

{{moving}}

ちょうど一つだけ動くのは三分の一あまり。半分近くは二つ以上動き、互いに食い違うこともあります。二割近くは一つも動きません。[[/moving-lines]]で紹介したような読み方の規則が必要になるのはこのためです。

高島はこれを根元で解決しました。三回目に得た一から六の数がそのまま動爻を指し、多くも少なくもなりません。代償もはっきりしています。「この件は静まっていて変化がない」とも、「すべてが変わりつつある」とも、この方法は決して言いません。

## 三変は本当に均等か

下卦が八通り、上卦が八通り、爻が六通りで、結果は384通り。どれも確率は384分の1だとよく言われますが、これには条件があります。**左手の本数が1本から48本まで、どれも同じ確率で出ること。**そうであれば、八で割った余りはそれぞれちょうど六通り、六で割った余りは八通りずつになり、完全に均等です。

けれども人の手は、束をだいたい真ん中で分けます。試算してみました。左手の本数が半分を中心に三本ほどばらつくなら、最も出やすい卦が約13.9％、最も出にくい卦が約11.1％。均等な場合の12.5％と大きくは違いません。ところが、きれいに分けすぎてばらつきが二本ほどになると、偏りは深刻です。多い卦は約19.4％、少ない卦は6％を切ります。

「無心に分けよ、狙うな」という教えは、心構えだけの話ではないのです。**手がのびのびしているほど、結果は公平になります。**

## どれを選ぶか

- 具体的な一つの問いに、的をしぼった答えがほしいなら高島の三変。読む爻が一つなので、初心者が迷いにくい方法です。
- 筮竹がないとき、状況の中で何か所が動いているかを見たいときは銭。
- 起卦そのものを心を静める時間にしたく、時間も取れるなら十八変。

一つ選んだら続けてください。方法をあれこれ変えるのは、たいてい気に入る答えを待っているだけです。
`,
  },

  "ten-wings": {
    zh: `
打开高岛的注，常见“《象传》曰”“《彖传》曰”。这些都不是《周易》最古的本文，而是后来附上去的七种解说。其中三种各分上下，合为十篇，像给经文添了翅膀，所以叫“十翼”。

经文本身很短，只有卦辞和爻辞。十翼旧传是孔子所作，现代学者大多认为出于战国至汉初，不止一人之手。1973 年长沙马王堆汉墓出土的帛书《周易》，附有《系辞》，却没有《彖传》和《象传》，可见这些篇章当初各自流传，后来才汇成一套。

## 七种，十篇

{{wings}}

最右一栏，是我们在本站所用《高岛易断》的注文中（不含占例）数出来的，只计写出篇名的地方。他几乎每爻都引《象传》；讲一卦为何接在另一卦之后，便引《序卦传》；要找某个字的取象，便引《说卦传》。

## 拿蒙卦走一遍

看一卦如何被各层解说包起来，比背篇名有用。以[[4]]为例：

- **卦辞**（经）：“蒙：亨。匪我求童蒙，童蒙求我……”只说事，不解释。
- **《彖传》**：“山下有险，险而止，蒙。”险是坎，止是艮，它告诉你这卦为什么叫蒙。
- **《大象》**：“山下出泉，蒙；君子以果行育德。”同样两个三画卦，它不说险，说泉水，然后转到人该学什么。
- **《小象》**：在六五之下说“童蒙之吉，顺以巽也”，解释这一爻为什么吉。
- **《序卦传》**：“物生必蒙，故受之以蒙。”万物初生，必定蒙昧，所以蒙接在屯后面。
- **《杂卦传》**：“蒙杂而著。”只用四个字。
- **《说卦传》**不谈蒙卦，但坎为什么是险、艮为什么是止，根据在它那里：“坎，陷也”，“艮，止也”。

《彖传》与《大象》看的是同一幅图，一个见险，一个见泉。古注彼此就不一致，经文容得下不止一种读法。

《文言传》在这里不出场，它只讲乾坤。《系辞传》讲的是通则，“大衍之数五十，其用四十有九”便出自它，今天用四十九策，来源就是这一句。

## 读高岛注时怎么分层

一条爻的注，通常是这样叠起来的。先是爻辞，那是经。接着“《象传》曰”，那是传，比经晚几百年。最后是高岛自己的话：先讲象，说阴阳、爻位、互卦；再讲人事，说君臣、买卖、进退。

分清这三层，有两个好处。注里若有一句你不同意，先看它出自哪一层：是经文如此，还是两千年前的解说，还是一位明治商人的意见。另外，经文留白的地方，也就不会被注填满。爻辞说“童蒙，吉”，并没有说谁是君、谁是臣，那是注家加上去的。

## 先读哪几种

初学者先读《象传》，它短，又逐爻紧跟经文；再读《彖传》，学它怎样从卦体推出卦义。《说卦传》当作工具书，遇到不明白的取象再查。《系辞传》最有思想，也最难，不妨等读熟十几卦之后再看。至于断语的意思，见[[/how-to-read-the-text]]。
`,
    en: `
Takashima’s notes are full of phrases like “the Xiang says” and “the Tuan says”. These quotations are not from the oldest part of the I Ching. They come from seven commentaries that were attached to it later. Three of the seven are in two parts, which makes ten pieces, known as the Ten Wings.

The core text is short, just the judgments and the line texts. Tradition credits the Wings to Confucius. Most modern scholars date them from the Warring States period to the early Han and see more than one hand in them. The silk manuscript of the I Ching found at Mawangdui in 1973 includes a version of the Xici but has neither the Tuan nor the Xiang, which suggests that the pieces circulated separately before they became a set.

## Seven commentaries in ten parts

{{wings}}

The last column is our own count from the commentary text used on this site, leaving out the recorded cases and counting only places where the title is written out. He cites the Xiang on almost every line. He turns to the Xugua to explain why one hexagram follows another, and to the Shuogua when he needs a source for an image.

## One hexagram through all the layers

It is more useful to watch the layers wrap around a single hexagram than to memorise their titles. Take [[4]]:

- **The judgment** (core text): inexperience, success; it is not I who seek the simple lad, the simple lad seeks me. It states and does not explain.
- **Tuan:** danger below a mountain; in danger, and stopping: that is Meng. Danger is the trigram Kan and stopping is Gen, so this tells you where the name comes from.
- **Great Image:** a spring comes out below the mountain; the noble person acts with resolve and nurtures character. It has the same two trigrams but sees a spring where the Tuan sees danger, and then turns to what a person should learn.
- **Small Image,** on line 5: the simple lad’s good fortune comes from being compliant and gentle. This explains one line’s verdict.
- **Xugua:** things that have just been born are bound to be undeveloped, so Meng comes next, after Zhun.
- **Zagua:** four characters, to the effect that Meng is mixed up and yet comes to light.
- **Shuogua** does not discuss Meng, but it is the source for what the trigrams do: Kan is falling in, Gen is stopping.

The Tuan and the Great Image look at the same picture, and one sees danger while the other sees a spring. The ancient commentaries already disagree, and the text has room for more than one reading.

The Wenyan is missing here because it covers only Qian and Kun. The Xici deals in general principles. It is the source of the line about fifty stalks with forty-nine used, which is why people still cast with forty-nine.

## Separating the layers in Takashima’s notes

His note on a line is usually built up like this. First comes the line text, the core. Then “the Xiang says”, a commentary some centuries younger. Only after that does Takashima speak for himself, first about the figure (yin and yang, places, hidden trigrams) and then about people (rulers and ministers, buying and selling, going ahead or holding back).

Keeping the three apart helps in two ways. When you disagree with something, you can see whose statement it is: the text’s, a commentator’s from two thousand years ago, or a Meiji businessman’s. And you can see what the text left open. Meng’s fifth line says only that the simple lad has good fortune. It does not mention a ruler or a minister; the commentators added them.

## Where to start

Read the Xiang first. It is short and stays close to each line. Then read the Tuan to learn how a meaning is drawn from the structure. Use the Shuogua as a reference when an image puzzles you. The Xici is the most philosophical and the hardest, and is better left until you know a dozen or so hexagrams well. For the words 吉, 凶 and the rest, see [[/how-to-read-the-text]].
`,
    ja: `
高島の注には「象伝に曰く」「彖伝に曰く」という引用が次々に出てきます。これは『周易』の最も古い本文ではなく、後から付けられた七種の解説です。うち三種が上下に分かれるので合わせて十篇。本文を助ける翼という意味で「十翼」と呼ばれます。

本文にあたる「経」は短く、卦辞と爻辞だけです。十翼は孔子の作と伝えられてきましたが、現代の研究では、戦国時代から漢の初めにかけて複数の人の手で成ったと見るのが一般的です。1973年に長沙の馬王堆漢墓から出た帛書『周易』には繋辞伝はあっても、彖伝と象伝がありません。もとは別々に伝わり、後に一組になったことがうかがえます。

## 七種・十篇

{{wings}}

右端の列は、このサイトで使っている『高島易断』の注（占例を除く）で、書名が明記されている箇所を数えたものです。象伝はほとんどの爻で引かれています。卦の並びの理由を語るときは序卦伝、ある字の象の根拠を求めるときは説卦伝を引きます。

## 蒙の卦で各層をたどる

題名を覚えるより、一つの卦が解説に包まれていく様子を見るほうが役に立ちます。[[4]]を例にします。

- **卦辞**（経）：「蒙は亨る。我、童蒙に求むるに匪ず、童蒙、我に求む」。述べるだけで、説明はしません。
- **彖伝**：「山下に険有り。険にして止まるは蒙」。険は坎、止は艮。なぜ蒙と呼ぶのかを教えます。
- **大象**：「山下に出泉あるは蒙。君子以て行いを果たし徳を育う」。同じ二つの小成卦を見て、険ではなく泉と言い、人が何を学ぶかへ進みます。
- **小象**（六五）：「童蒙の吉は、順にして以て巽なればなり」。この爻がなぜ吉かの説明です。
- **序卦伝**：「物生ずれば必ず蒙なり。故に之を受くるに蒙を以てす」。生まれたばかりのものは未熟だから、屯の次に蒙が来る。
- **雑卦伝**：「蒙は雑りて著る」。わずか一言です。
- **説卦伝**は蒙を論じませんが、「坎は陥るなり」「艮は止まるなり」と、小成卦の意味のよりどころになっています。

彖伝と大象は同じ絵を見ながら、一方は険を、一方は泉を見ています。古い注釈どうしがすでに一致していないのです。経文には、一つではない読み方を受け入れる余地があります。

文言伝は乾と坤だけを扱うので、ここには出てきません。繋辞伝は総論です。「大衍の数五十、其の用四十有九」もここにあり、今も四十九本で占うのはこの一文によります。

## 高島の注を層に分けて読む

一爻の注は、たいてい次のように重なっています。まず爻辞、これが経。次に「象伝に曰く」、これは経より数百年新しい伝。その後が高島自身の言葉で、陰陽・爻位・互卦といった象の話から、君臣・売買・進退といった人の話へ移ります。

三つを分けておくと、よいことが二つあります。納得できない一文に出会ったとき、それが経の言葉なのか、二千年前の解説なのか、明治の実業家の意見なのかを確かめられます。もう一つは、経が何を言っていないかが見えることです。「童蒙、吉」には君主も臣下も出てきません。それは注釈者が加えたものです。

## どれから読むか

最初は象伝。短く、爻に沿っています。次に彖伝で、卦の構造から意味を引き出す筋道を学びます。説卦伝は、分からない象に出会ったときに引く参考書として。繋辞伝は最も思想的で最も難しいので、十数卦に慣れてからで十分です。吉・凶などの断語については[[/how-to-read-the-text]]をご覧ください。
`,
  },

  "common-mistakes": {
    zh: `
手上的错误容易改：忘了加挂起的那一策，把上下卦装反，照着[[/worked-example]]做两遍就不会再犯。真正让人越学越糊涂的，是下面五个读卦的习惯。每一个都附上经文里的例子，和一个可以马上用的改法。

## 一、不满意，就再起一次

这一条，经文自己先说了。[[4]]的卦辞是：“初筮告，再三渎，渎则不告。”第一次问，告诉你；问了又问，是轻慢，便不再说了。

不信神明，道理也一样。同一个问题起三次，得到三卦，你自然会挑最顺眼的那一卦，于是起卦成了替自己找借口。

**改法：**一件事只问一次。事情真有了变化，再问，而且问的应当是新的问题。读不懂的卦先记下来，过几天再看。

## 二、只找“吉”“凶”两个字

很多爻辞的断语是带条件的，跳过条件，意思就反了。[[3.5|屯卦九五]]说“小贞吉，大贞凶”：小事守正则吉，大事即便守正也凶。同一爻，答案要看你问的事有多大。[[31.2|咸卦六二]]说“咸其腓，凶，居吉”：小腿先动，凶；留在原处，吉。它是在说动与不动的分别，不是给你这个人判刑。

**改法：**看到断语，先找前后有没有“小”“大”“居”“征”“终”“厉”这类字。把整句改写成“如果……就……”，再放回自己的事情里。

## 三、急着看之卦

起得一卦，眼睛先跑到变出来的那一卦，因为它像是“结局”。但动爻才是读法的重心。[[/moving-lines]]里举过一对：蒙之剥与剥之蒙，用的是同样两卦，前者读到“包蒙吉”，后者读到“蔑贞凶”。只看卦名，两者毫无分别。

六条爻辞全读，是同一个毛病的另一面：没有动的五爻，说的是别人的处境，不是你的。

**改法：**先把之卦盖住。卦辞和动爻能用自己的话说清楚了，再揭开看一眼。

## 四、拿爻位规则打分

学过当位、得中、有应，便容易一条条打钩：两个好，一个坏，总评小吉。可是统计全部三百八十四爻，当位与不当位的爻，出现“吉”字的几乎一样多。数字见[[/lines-and-positions]]。

**改法：**先读爻辞，再用爻位去解释它为什么这样说。爻位是帮你理解经文的，不能拿来推翻经文。

## 五、问得太大，过后又不记

“我的将来怎么样”，这种问题什么卦都答得上，也就等于没有答。再加上过后不记，几个月后只记得应验的几次，便会以为自己读得很准。这种偏差人人都有。

高岛的占例值得学的一点，是写法具体：谁问，问哪座桥、哪一年的货，得哪一爻，当时怎么断。正因为写得具体，后人才能拿来核对和反驳。

**改法：**问题里要有一件事和一段时间，例如“这个月要不要接下这份工作”。起卦当天写三行：问题、卦与动爻、你当时的理解。几周后补上第四行：实际怎样。本站的[[#journal|卦录]]只存在你自己的浏览器里，可以拿来做这件事。读错的那几条，往往比读对的更有用。
`,
    en: `
Mistakes of the hand are easy to fix. If you forget to add the stalk you set aside, or put the trigrams together upside down, working through [[/worked-example]] twice will cure it. The five habits below are about reading, and they do more harm because they feel like progress. Each comes with an example from the text and something you can do about it.

## 1. Casting again because you did not like the answer

The text got there first. The judgment of [[4]] says that the first divination is answered, that asking two or three times is disrespectful, and that disrespect gets no answer.

It is good sense even if you believe in no one behind the answer. Cast three times on one question, and you will pick whichever hexagram suits you. By then you are only collecting excuses.

**Instead:** cast once for each matter. If the situation really changes, ask again, and ask a new question. If a hexagram makes no sense, write it down and come back to it in a few days.

## 2. Looking only for 吉 and 凶

Many verdicts are conditional, and if you skip the condition you can end up with the reverse of what was said. [[3.5|Zhun, line 5]] gives good fortune for persistence in small things and misfortune for persistence in great ones. It is one line, and the answer depends on the size of what you asked. [[31.2|Xian, line 2]] says that being moved in the calves brings misfortune and staying put brings good fortune. It distinguishes two courses of action. It is not a sentence passed on you.

**Instead:** when you see a verdict, check the words around it for small or great, staying or advancing, in the end, danger. Rewrite the whole line as “if this, then that”, and only then apply it to your own situation.

## 3. Rushing to the changed hexagram

The eye goes straight to the second hexagram because it looks like the ending. The weight of the reading, though, lies in the moving line. [[/moving-lines]] has a pair that shows why. Meng going to Bo and Bo going to Meng involve the same two hexagrams, yet one is read from a line of good fortune and the other from a line of misfortune. The names alone cannot tell you which you have.

Reading all six lines is the same mistake from the other side. The five that did not move describe positions that are not yours.

**Instead:** cover up the changed hexagram. Uncover it once you can put the judgment and the moving line into your own words.

## 4. Scoring a line by the rules of position

Once you have learned about proper place, centrality and correspondence, it is tempting to tick boxes: two good, one bad, mildly favourable. But across all 384 lines, those in their proper place mention good fortune about as often as those out of it. The figures are in [[/lines-and-positions]].

**Instead:** read the line first, then use its position to understand why it says what it says. The rules are there to explain the text and cannot overrule it.

## 5. Asking too broadly and keeping no record

“What does my future hold?” can be answered by any hexagram, which means that it is answered by none. If you also keep no notes, in a few months you will remember only the readings that seemed to come true and conclude that you are very good at this. Everyone’s memory does it.

One thing worth copying from Takashima’s cases is how specific they are: who asked, about which bridge or which year’s stock, which line came up, and how he read it then. Because they are specific, later readers can check them and disagree.

**Instead:** put one matter and one stretch of time in the question, such as “Should I take on this job this month?” On the day, write three lines: the question, the hexagram and moving line, and what you took it to mean. A few weeks later add a fourth, what actually happened. The [[#journal|reading journal]] on this site is stored only in your own browser and works well for this. The entries you got wrong are often the most useful ones.
`,
    ja: `
手順の間違いは簡単に直せます。掛けておいた一本を足し忘れる、上下の卦を逆に組む。[[/worked-example]]を二度なぞれば、もうしなくなります。厄介なのは次の五つの読み方の癖で、本人は上達しているつもりになりやすいものです。それぞれに経文の例と、すぐできる直し方を添えました。

## 一、気に入らないので、もう一度立てる

これは経文が先に戒めています。[[4]]の卦辞は「初筮は告ぐ。再三すれば瀆る。瀆るれば則ち告げず」。最初の問いには答えるが、何度も問うのは礼を欠くことで、もう答えない。

神霊を信じない人にとっても、理屈は同じです。一つの問いに三回立てて三つの卦を得れば、いちばん都合のよいものを選ぶに決まっています。それでは言い訳集めです。

**直し方：**一つの件には一度だけ。状況が本当に変わったら、改めて新しい問いとして立てます。分からない卦は書き留めておき、数日後に読み返しましょう。

## 二、「吉」と「凶」の字だけを探す

爻辞の断語には条件つきのものが多く、条件を飛ばすと意味が逆になることもあります。[[3.5|屯の九五]]は「小貞は吉、大貞は凶」。小さな事なら正しく守って吉、大きな事では守っても凶。同じ爻でも、尋ねた事の大きさで答えが変わります。[[31.2|咸の六二]]は「其の腓に咸ず、凶。居れば吉」。ふくらはぎが先に動けば凶、とどまれば吉。動くか動かないかの違いを述べているので、あなたという人に下された判決ではありません。

**直し方：**断語を見たら、前後に「小・大」「居る・征く」「終に」「厲」などの語がないか探します。全体を「もし～なら～」の形に言い直してから、自分の件に当てはめてください。

## 三、急いで之卦を見る

二つ目の卦は「結末」のように見えるので、つい先に目が行きます。しかし読みの重心は動爻です。[[/moving-lines]]で挙げた例では、蒙から剥へ、剥から蒙へ、使う卦は同じ二つなのに、一方は「蒙を包む、吉」、もう一方は凶の爻を読みます。卦の名前だけ見ていては区別がつきません。

六爻をすべて読むのも、同じ間違いの裏返しです。動かなかった五つの爻が語るのは、あなたのものではない立場です。

**直し方：**之卦は隠しておきます。卦辞と動爻を自分の言葉で言えるようになったら、開いて眺めます。

## 四、爻位の規則で採点する

当位・中・応を覚えると、良い点が二つ、悪い点が一つ、だから小吉、と採点したくなります。ところが384爻を数えると、当位の爻と不当位の爻で「吉」の字が出る割合はほとんど変わりません。数字は[[/lines-and-positions]]に載せました。

**直し方：**まず爻辞を読み、なぜそう言うのかを理解するために爻位を使います。規則は経文を説明するためのもので、経文を覆すものではありません。

## 五、問いが大きすぎ、記録もしない

「私の将来はどうなりますか」。こういう問いにはどの卦でも答えられます。つまり、答えになっていません。しかも記録がなければ、数か月後には当たったように思える数回だけが記憶に残り、自分はよく当たると思い込みます。誰にでも起こることです。

高島の占例で見習いたいのは、書き方が具体的なことです。誰が、どの橋を、どの年の商いを尋ね、どの爻を得て、そのときどう読んだか。具体的に書いてあるから、後の人が確かめたり反論したりできます。

**直し方：**問いには一つの事柄と一つの期間を入れます。たとえば「今月、この仕事を引き受けるべきか」。当日に三行、問い、卦と動爻、自分の読みを書く。数週間後に四行目、実際にどうなったかを足します。このサイトの[[#journal|占いの記録]]は自分のブラウザの中だけに保存されるので、そのまま使えます。読み違えた記録のほうが、たいてい役に立ちます。
`,
  },
};

// The rules Zhu Xi gives in 易学启蒙 for zero to six moving lines.
export const ZHUXI: Record<"en" | "zh" | "ja", [string[], string[][]]> = {
  zh: [["动爻", "读什么"], [["0", "本卦卦辞"], ["1", "本卦的那一条动爻"], ["2", "本卦两条动爻，以上面一条为主"], ["3", "本卦与之卦的卦辞，以本卦为主"], ["4", "之卦里两条没有动的爻，以下面一条为主"], ["5", "之卦里唯一没有动的那一爻"], ["6", "乾、坤读“用九”“用六”，其余读之卦卦辞"]]],
  en: [["Moving lines", "What to read"], [["0", "The judgment of the first hexagram"], ["1", "That line, in the first hexagram"], ["2", "Both lines, in the first hexagram; the upper one leads"], ["3", "The judgments of both hexagrams; the first one leads"], ["4", "The two still lines, in the changed hexagram; the lower one leads"], ["5", "The one still line, in the changed hexagram"], ["6", "For Qian and Kun, their extra texts (用九, 用六); otherwise the judgment of the changed hexagram"]]],
  ja: [["動爻", "読むもの"], [["〇", "本卦の卦辞"], ["一", "本卦のその爻"], ["二", "本卦の二つの動爻。上の爻が主"], ["三", "本卦と之卦の卦辞。本卦が主"], ["四", "之卦のうち動かなかった二爻。下の爻が主"], ["五", "之卦のうち動かなかった一爻"], ["六", "乾・坤は「用九」「用六」、ほかは之卦の卦辞"]]],
};
export const zhuxiTable = (k: "en" | "zh" | "ja") => table(...ZHUXI[k]);
