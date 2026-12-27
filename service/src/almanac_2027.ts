// The 2027 almanac: one hexagram for the year and one for each month, with original notes in
// Chinese, English and Japanese (Traditional Chinese is converted from the Chinese).
// `at` is the solar-term instant the hexagram is cast from (Beijing time; ephemeris values
// published by NAOJ and the Taiwan CWA). `n` and `p` record the hexagram and moving line the
// notes were written for; tests/almanac.test.ts checks that the engine still gives the same.
// [[36]] links a hexagram. Cases retold here are in Takashima’s own book, on the linked line page.
export type Note = { title: string; sum: string; body: string[]; good: string; care: string };
export type Entry = { at: string; term: { zh: string; en: string; ja: string }; n: number; p: number; zh: Note; en: Note; ja: Note };

export const YEAR = 2027;
/** The solar term after the last month: where December’s hexagram stops applying (小寒 2028). */
export const END = "2028-01-06T03:55:00+08:00";

export const YEAR_ENTRY: Entry = {
  at: "2026-12-22T04:50:00+08:00", term: { zh: "冬至", en: "winter solstice", ja: "冬至" }, n: 36, p: 4,
  zh: {
    title: "把灯护在怀里走路", sum: "外面不亮的时候，先保住自己心里那盏灯。",
    body: [
      "[[36]]是太阳落到地底下。这幅图容易看得悲观，其实太阳没有灭，只是此刻照不到地面。卦辞只有“利艰贞”三个字：知道难，仍然守得住，就有利。",
      "动的是第五爻：“箕子之明夷，利贞。”箕子是商纣的长辈，劝谏不听，又不肯一走了之去张扬君主的过错，于是披发装疯，把学问和主张藏了起来。等到周朝建立，他才把治国的大法讲给武王听。高岛读到这里，抓住《象传》的五个字：“明不可息也。”明治十八年有人请他占佛教的气运，得的正是这一爻，他的意思是教法一时衰微，守得住宗旨就不会断。",
      "放到一整年来想，这一爻问的是：哪些东西你不必急着让人看见，却绝不能丢？可以是一门手艺、一项还没有回报的研究，也可以是做事的底线。这样的年份适合打底子、存余力、少作没有意义的争辩。之卦是[[63]]，水火各就其位，事情终归有个安顿，不过既济的卦辞同时提醒“初吉终乱”，成了以后更要小心。",
    ],
    good: "练内功，留余地，把重要的事写下来慢慢做。", care: "为了证明自己而争一时的输赢。",
  },
  en: {
    title: "Carrying a lamp under your coat", sum: "When it is dark outside, keep your own light going first.",
    body: [
      "[[36]] shows the sun gone below the earth. It looks bleak, but the sun has not gone out; it is only shining where nobody can see it. The judgment is very short: it helps to know that things are hard and to stay steady anyway.",
      "The fifth line moves, and it names a man. The Viscount of Ji was an elder kinsman of the last Shang king. His advice was ignored, and he would not leave and so advertise the king’s faults, so he let his hair down, played the madman and kept what he knew to himself. After the dynasty fell he taught its principles of government to the new king. Takashima leaned on the old commentary’s remark that this light cannot be put out. Asked in 1885 about the fortunes of Buddhism, he drew this same line and answered that a teaching in decline survives if its keepers hold to it.",
      "As a thought for a whole year, the line asks what you need not show anyone yet and must not lose. It might be a craft, a piece of work that has not paid off, or a rule you keep. Such a year suits laying foundations and keeping something in reserve. The changed hexagram is [[63]], where fire and water are each in place. Its own judgment adds a warning: good at the start, disorder at the end, so take care once things are settled.",
    ],
    good: "Build skill quietly, keep a margin, write down what matters and work on it slowly.", care: "Fighting to be proved right today.",
  },
  ja: {
    title: "灯を懐に入れて歩く", sum: "外が暗いときは、まず自分の灯を絶やさない。",
    body: [
      "[[36]]は、太陽が地の下に沈んだ形です。暗い図に見えますが、日は消えたのではなく、いま地上を照らしていないだけです。卦辞は「艱貞に利し」とだけ言います。難しさを承知したうえで、なお守り通すのがよいということです。",
      "動くのは五爻、「箕子の明夷る、貞に利し」。箕子は殷の紂王の年長の親族でした。諫めても聞かれず、かといって去れば主君の悪を言い触らすことになる。そこで髪を乱して狂人を装い、学識を胸にしまいました。周の世になってから、治国の大法を武王に説いています。高島が重んじたのは『象伝』の「明息むべからざるなり」という一句です。明治十八年に仏教の気運を占って同じ爻を得たときも、衰えた時こそ教えを守れば絶えることはない、と説きました。",
      "一年の題として読むなら、この爻の問いはこうなります。まだ人に見せなくてよいが、決して失ってはならないものは何か。手仕事かもしれず、まだ実らない研究かもしれず、自分に課した決まりかもしれません。土台を固め、余力を残すのに向く年です。之卦は[[63]]。水と火がそれぞれ所を得た形ですが、卦辞は「初めは吉、終わりは乱る」とも言います。整った後こそ気を抜けません。",
    ],
    good: "静かに力を養う。余白を残す。大事なことを書き留め、ゆっくり進める。", care: "正しさを証明するために、目先の勝ち負けを争うこと。",
  },
};

export const MONTHS: Entry[] = [
  {
    at: "2027-01-05T22:10:00+08:00", term: { zh: "小寒", en: "Minor Cold", ja: "小寒" }, n: 60, p: 3,
    zh: {
      title: "不觉得苦的节制，才守得住", sum: "定一个做得到的规矩，比定一个漂亮的规矩有用。",
      body: [
        "新年头一个月得到[[60]]，很像是给“新年计划”出的题。泽上有水，水多了要溢，所以要有堤岸。卦辞却先泼了一点冷水：“苦节不可贞”，太苦的节制长久不了。",
        "动的第四爻叫“安节”。阴爻落在阴位，紧挨着上面的九五，规矩对它来说不是负担，只是日常。安排工作和开销时可以照这个标准检查：这条规矩，到二月底我还愿意照做吗？不愿意，就把它改小一点。高岛注营商，说的也是初次出门做买卖的人，事事节俭，才能在外地站住脚。",
        "有位官员来问升迁，高岛得的就是这一爻。他认为能升，理由是此人安守本分、承接上意，又因为四爻离五爻还隔一步，推断要等到明年。好的分寸不一定当月见效。之卦[[58]]是喜悦，规矩守得舒服，人自然松快。",
      ],
      good: "预算、作息、边界，各定一条做得到的。", care: "一口气列十条，月底全部作废。",
    },
    en: {
      title: "Limits that do not hurt are the ones you keep", sum: "A rule you can follow beats a rule that looks impressive.",
      body: [
        "The first month of the year draws [[60]], which could have been written for New Year’s resolutions. Water stands above a lake, and without banks it spills. Yet the judgment starts by cooling things down: limits that are bitter cannot be kept up.",
        "The moving fourth line is called contented limitation. A yin line in a yin place, just beneath the ruler of the hexagram, it treats the rule as ordinary life. That makes a good test for a budget or a work schedule: will I still be willing to do this at the end of February? If not, make it smaller now. Takashima’s note on trade for this line pictures someone selling away from home for the first time, who gets a footing by being careful with every expense.",
        "An official once asked him about promotion and received this line. Takashima thought it would come, because the man kept to his place and carried out what was asked of him, but he put it a year off, since the fourth line is still one step short of the fifth. Good measure may not pay within the month. The changed hexagram is [[58]], joy: a limit that fits leaves you lighter.",
      ],
      good: "Set one workable limit each for money, hours and other people’s demands.", care: "Ten resolutions at once, all abandoned by the end of the month.",
    },
    ja: {
      title: "苦しくない節度だけが続く", sum: "立派な決まりより、守れる決まりを一つ。",
      body: [
        "年の初めに[[60]]を得ました。新年の抱負に向けて出された題のようです。沢の上に水があり、多すぎればあふれるので堤が要る。ところが卦辞は先に釘を刺します。「苦節は貞にすべからず」、つらすぎる節制は長続きしないと。",
        "動く四爻は「安節」と呼ばれます。陰爻が陰位にあり、すぐ上に九五を戴く。この爻にとって決まりは重荷ではなく日常です。仕事の段取りや家計を決めるときは、二月の末にもまだ続けたいと思えるかを物差しにしてみてください。思えないなら、いま小さくしておく。高島も商いについて、初めて他国へ売りに出た者が万事を倹約して足場を得る姿を挙げています。",
        "昇進を尋ねた役人がこの爻を得たことがあります。高島は、分を守り上の意をよく承ける人だから昇ると見ましたが、四爻は五爻まであと一段あるので来年だろうと言いました。よい節度の成果は、その月のうちに出るとは限りません。之卦の[[58]]は悦び。身に合った決まりは人を軽くします。",
      ],
      good: "お金・時間・人づきあいに、守れる線を一本ずつ引く。", care: "抱負を十も並べ、月末にすべて捨てること。",
    },
  },
  {
    at: "2027-02-04T09:46:00+08:00", term: { zh: "立春", en: "Start of Spring", ja: "立春" }, n: 18, p: 4,
    zh: {
      title: "收拾旧摊子，请对人来做", sum: "年前年后正好清一清积压的事，不必样样亲自动手。",
      body: [
        "[[18]]字是器皿里生了虫：盖得太久，不通风，里面就坏了。山下有风，风吹不出去，也是这个意思。立春起卦，两天后就是丁未年正月初一，得到一个“清理积弊”的卦，倒和扫尘的习俗相合。",
        "第五爻说“干父之蛊，用誉”。父辈留下的烂摊子，处理得当，反而得了名声。关键在一个“用”字：五爻自己性子柔，靠的是下面与它相应的九二，一个能办事的人。所以本月遇到老问题，先别急着自己扛，想想谁最懂这件事。高岛注商业，也说旧业虽不甚佳，重新改作能见起色。",
        "他有一则占例，说的是某豪商家里弊病已久，要不要改革。他得了这一爻，主张赞成改，而且要快、要果断，因为卦辞讲“先甲三日，后甲三日”，事前事后都要周密，中间那一刀却不能拖。据他记载，几天之内便办成了，后来家业也恢复了。之卦[[57]]是风，话要一遍一遍说进去，家里人之间尤其如此。",
      ],
      good: "清账、清库存、修旧东西、谈拖了很久的事。", care: "一边翻旧账，一边追究是谁的错。",
    },
    en: {
      title: "Clearing an old mess with the right person", sum: "A good month to deal with what has piled up, though not single-handed.",
      body: [
        "The character for [[18]] is a bowl with worms in it. Something was covered too long, no air got in, and it spoiled. The trigrams say the same: wind shut in at the foot of a mountain. This hexagram is cast at the Start of Spring, two days before the lunar new year, when households sweep out the old year’s dust anyway.",
        "In the fifth line, someone puts right what a parent left behind and is praised for it. The praise comes from how it is done. The line itself is soft and relies on the second line, which answers it: a capable person further down. So when an old problem comes up this month, ask who understands it best before you shoulder it yourself. On business, Takashima says that an old trade in poor shape can recover if it is properly remade.",
        "He records the case of a rich merchant house with long-standing abuses. Should it be reformed? He said yes, quickly and firmly. The judgment speaks of three days before and three days after the turning point, and he took that to mean careful preparation and follow-up around a cut that must not be put off. It was done within days, he writes, and the family’s fortune recovered. The changed hexagram, [[57]], is wind, which gets in by coming back again and again. With relatives, that is usually how things get said.",
      ],
      good: "Settle accounts, clear stock, mend things, have the talk you keep postponing.", care: "Turning a clean-up into a trial about whose fault it was.",
    },
    ja: {
      title: "古い始末は、ふさわしい人と", sum: "溜まったことを片づける月。ただし一人で抱えない。",
      body: [
        "[[18]]の字は、皿の中に虫がわいた形です。長く蓋をして風が通らず、中のものが傷んでしまった。山の下で風がこもる卦の形も同じことを言っています。立春に立てた卦で、二日後が旧暦の元日。煤払いの季節に、片づけの卦が出ました。",
        "五爻は「父の蠱を幹す、用て誉れあり」。親の代の不始末を正して、かえって名を上げるという爻です。五爻そのものは柔らかく、応じ合う九二の働き手を頼みにしています。昔からの問題が出てきたら、背負い込む前に、それを一番よく知る人は誰かを考えてみる。商売について高島は、旧業が振るわなくても、新しく作り直せば名も利も得られると書いています。",
        "ある豪商の家で、積もった弊害を改めるべきかを占った例があります。高島は改革に賛成し、しかも速やかに断行せよと言いました。卦辞の「甲に先だつこと三日、甲に後るること三日」は前後の用意を周到にすることで、切る瞬間を延ばす理由にはならない、と読んだのです。数日で実行され、後に家産も元に戻ったと記しています。之卦の[[57]]は風。身内への話は、一度で通そうとせず、繰り返し静かに届けるほうが入ります。",
      ],
      good: "帳簿と在庫の整理、修繕、先延ばしにした話し合い。", care: "片づけのはずが、誰のせいかの追及になること。",
    },
  },
  {
    at: "2027-03-06T03:40:00+08:00", term: { zh: "惊蛰", en: "Awakening of Insects", ja: "啓蟄" }, n: 5, p: 4,
    zh: {
      title: "坐下来吃饭，也是一种等", sum: "条件在成熟，急不来；趁这段时间养好自己。",
      body: [
        "[[5]]是云在天上，雨还没有下来。该做的已经做了，剩下的只有等。许多人难受的不是等，而是等的时候不知道该干什么。",
        "第五爻给的答案十分家常：“需于酒食，贞吉。”好好吃饭。此爻阳刚居中得正，底气足，所以等得从容。同一卦里，第三爻陷在泥里等，第四爻在血里等，处境差得多，可见等的滋味取决于你站在哪里。本月手上若有悬着的事，与其天天催问，不如照常过日子，把身体、家务和下一步的材料备好。高岛提醒，酒食之乐也会让人耽溺，忘了“贞”字就把已有的成果丢了。",
        "有人想去拜见一位贵显，求他帮忙，问对方会如何相待。高岛得了这一爻，说对方必定高兴，会留你吃饭叙旧。那人后来专程道谢。这个月值得多约人吃顿饭，把求人的话放在饭后。之卦[[11]]，上下之气相通，往往就是从一张桌子开始的。",
      ],
      good: "请人吃饭，休整，把等回音的时间用来准备。", care: "一再催促；或者干脆玩过了头。",
    },
    en: {
      title: "Sitting down to dinner is a way of waiting", sum: "Conditions are ripening. Use the time to look after yourself.",
      body: [
        "In [[5]] there are clouds in the sky and no rain yet. What could be done has been done. Waiting itself is rarely the painful part; not knowing what to do with yourself meanwhile is.",
        "The fifth line’s answer could hardly be more domestic: wait with food and drink. This line is strong, central and in its proper place, so it can afford to be calm. Others in the same hexagram wait in mud (line 3) or in blood (line 4), so how waiting feels depends on where you stand. If something is hanging this month, live normally instead of asking for news every day, and get your health, your house and the material for the next step in order. Takashima adds that comfort can turn into indulgence, and people who forget the word “steady” lose what they had gained.",
        "A man who wanted a favour from someone important asked how he would be received. Takashima drew this line and said the great man would be glad to see him, keep him to dinner and talk over old times. The visitor came back later to thank him. It is a good month to share a meal and leave the request until afterwards. The changed hexagram is [[11]], where above and below are on speaking terms. That often begins at a table.",
      ],
      good: "Invite someone to eat, rest, prepare while you wait for a reply.", care: "Chasing people for answers, or relaxing so far that you forget what you were waiting for.",
    },
    ja: {
      title: "食卓につくことも、待つうち", sum: "機は熟しつつある。急がず、自分を養って待つ。",
      body: [
        "[[5]]は、雲が天に昇ってまだ雨にならない形です。やるべきことは済んだ。あとは待つだけ。つらいのは待つことより、その間どう過ごせばよいか分からないことかもしれません。",
        "五爻の答えはごく家庭的です。「酒食に需つ、貞なれば吉」。きちんと食べて待つ。剛く、中正を得た爻なので、落ち着いていられます。同じ卦でも三爻は泥の中で、四爻は血の中で待っています。待つ心地は、立つ場所しだいというわけです。返事待ちの件があるなら、毎日せっつくよりふだんどおりに暮らし、体と家と次の支度を整える。高島は、楽しみに溺れて戒めを忘れれば築いたものを失うとも書き添えました。",
        "ある貴顕に頼みごとをしたい人が、どう迎えられるかを尋ねました。高島はこの爻を得て、先方は喜んで迎え、宴でもてなし、昔話に花が咲くだろうと答えます。その人は後日、礼を言いに来ました。誰かを食事に誘い、用件は食後に切り出すくらいがよい月です。之卦は[[11]]。上と下の気が通うのは、案外ひとつの食卓からです。",
      ],
      good: "人を食事に招く。休む。返事を待つ間に支度をする。", care: "催促を重ねること。逆に、気を緩めすぎること。",
    },
  },
  {
    at: "2027-04-05T08:17:00+08:00", term: { zh: "清明", en: "Clear and Bright", ja: "清明" }, n: 27, p: 1,
    zh: {
      title: "看清楚自己靠什么吃饭", sum: "来路不顺的好处，先放一放。",
      body: [
        "[[27]]是一张张开的嘴，上下两阳是唇齿，中间四阴是空着的口腔。卦辞说“观颐，自求口实”：看看你在养什么，又靠什么养活自己。",
        "第二爻的路子走反了。它本该与上面的五爻相应，五爻却也是阴，给不了什么，于是它回头去求下面的初爻，又想往高处的山丘上找。两头都不合常理，所以说“征凶”，贸然前去不利。这是全年十二爻里话说得较重的一条，高岛注营商，也直说此爻变[[41]]，损是耗损，买卖出入不合常理。放在日常里，它提醒的是几种熟悉的情形：回报高得说不清来历的机会、靠透支撑着的开销、总从最没有余力的人那里索取。",
        "颐也管人说出口的话和吃进去的东西。《象传》给的功课极朴素：“慎言语，节饮食。”这个月与其四处寻找新的来源，不如列一张单子，写明时间、钱和精力各从哪里来、往哪里去。之卦是损，减掉一两样，常常比添一样更管用。",
      ],
      good: "盘点收支，少说一句，吃得清淡些。", care: "说不清道理的捷径，以及拿不出闲钱的投入。",
    },
    en: {
      title: "Look at what feeds you", sum: "Put aside gains that arrive by an odd road.",
      body: [
        "[[27]] is a picture of an open mouth: a solid line above and below for the jaws, four broken lines for the space between. The judgment tells you to look at what you nourish and at how you find your own food.",
        "The second line has it backwards. Its natural partner is the fifth, but that one is yin too and has nothing to give, so the line turns down to the first for support and then looks up to the hill for more. Neither is the regular way, and setting out brings misfortune. This is among the harsher lines of the twelve. Takashima’s note on trade is blunt as well: the line changes to [[41]], loss, and buying and selling that ignore ordinary sense come to no good. In daily life it describes familiar things: an offer whose high return nobody can explain, spending propped up by credit, always leaning on the person with the least to spare.",
        "The hexagram also covers what leaves the mouth. The old commentary’s homework is to be careful in speech and moderate in food and drink. Before hunting for a new source this month, make a list of where your time, money and energy come from and where they go. The changed hexagram is loss, and dropping one or two things may do more than adding another.",
      ],
      good: "Review income and spending, say a little less, eat simply.", care: "Shortcuts nobody can explain, and stakes you cannot spare.",
    },
    ja: {
      title: "何に養われているかを見る", sum: "筋の通らない得は、ひとまず脇へ。",
      body: [
        "[[27]]は開いた口の形です。上下の陽が顎、間の四つの陰が口の中の空き。卦辞は「頤を観て、自ら口実を求む」と言います。何を養い、何によって自分を養っているかをよく見よ、と。",
        "二爻は道筋が逆さまです。本来応じるはずの五爻も陰で、与えるものがない。そこで下の初爻に頼り、さらに高い丘にも求めようとする。どちらも常の道ではないので「征けば凶」。十二の月の中では厳しい部類の爻です。高島も商いについて、この爻は[[41]]に変じ、損は耗りであり、売り買いが常理に合わないと率直に書いています。暮らしに引き寄せれば、高い利回りの理由を誰も説明できない話、借りて支える出費、いちばん余裕のない人にばかり頼る癖、といったところでしょうか。",
        "頤は口から出るものにも関わります。『象伝』の宿題は「言語を慎み、飲食を節す」。新しい当てを探す前に、時間とお金と気力がどこから来てどこへ行くのか、一枚の紙に書き出してみてください。之卦は損。一つ足すより、一つ二つ減らすほうが効くことがあります。",
      ],
      good: "収支の棚卸し。言葉を一つ控える。食を軽くする。", care: "理由を説明できない近道と、余裕のない出資。",
    },
  },
  {
    at: "2027-05-06T01:25:00+08:00", term: { zh: "立夏", en: "Start of Summer", ja: "立夏" }, n: 53, p: 2,
    zh: {
      title: "大雁离了群", sum: "别一个人冲得太远，把力气用在守护上。",
      body: [
        "[[53]]讲大雁怎样一步步飞到高处：水边、石上、高地、树枝、山陵、云路。山上的树也是这样长的，看不出它在动，几年后却已成荫。全卦的好处都在“慢”和“有次序”。",
        "第三爻恰好是耐不住的那一步。刚爻居刚位，停在下卦的顶端，一心要往外冲，经文用远行不归来形容，断语是凶。但它随后留了一条路：“利御寇。”同样一股劲，拿去进攻会伤到家里人，拿去防守却正合适。本月若觉得非要立刻做出一个大动作，先问一句：同伴跟上了吗？比起开新战线，备份、合同、保险、门锁这类防护的事更值得花力气。",
        "高岛当年身陷狱中，曾为自己的案子筮得这一爻。他抓住的是“利御寇，顺相保也”，认为狱中有人能够保护他。后来官员更替，刑期由五十个月减为二十个月。最凶的爻里也读得出一线转机，靠的是相互照应。之卦[[20]]，先登高看一看，再决定往哪里飞。",
      ],
      good: "补漏洞，做备份，陪家人，和同伴对一次进度。", care: "撇下别人单独行动，跳过中间的步骤。",
    },
    en: {
      title: "The wild goose that left its flock", sum: "Do not run too far ahead alone. Spend the energy on protection.",
      body: [
        "[[53]] follows a wild goose upward in stages: the shore, a rock, the plateau, a branch, a ridge, the sky. Trees on a mountain grow the same way, too slowly to see, until one year there is shade. Everything good in this hexagram comes from going slowly and in order.",
        "The third line is the step where patience runs out. Strong in a strong place, at the top of the lower trigram, it wants to push outward; the text speaks of setting out and not coming home, and calls it misfortune. Then it leaves one door open: this is good for keeping robbers away. The same force that hurts your own people in attack is right for defence. If you feel this month that a big move has to happen at once, first check whether the others have kept up. Backups, contracts, insurance and locks deserve the effort more than a new front does.",
        "Takashima once drew this line about his own case while he was in prison. He held on to the words about defence and mutual protection, and concluded that someone inside would look after him. Officials changed, and his sentence was cut from fifty months to twenty. Even in a line this dark he found a way through, and it ran through other people. The changed hexagram is [[20]]: climb up and look before choosing where to fly.",
      ],
      good: "Close gaps, make backups, spend time at home, check progress with your partners.", care: "Acting alone and skipping the steps in between.",
    },
    ja: {
      title: "群れを離れた雁", sum: "一人で先へ行きすぎない。力は守りに使う。",
      body: [
        "[[53]]は、雁が水辺、岩、陸、木の枝、丘、雲の路へと順に高みへ進むさまを描きます。山の木も同じ育ち方をします。動いているとは見えないのに、何年か経つと木陰ができている。この卦のよさは、ゆっくりであることと順序があることに尽きます。",
        "三爻は、その辛抱が切れるところです。剛爻が剛位にあって下卦の頂に立ち、外へ突き進もうとする。経文は出て行ったまま帰らぬ人にたとえ、凶と断じます。ただし一つだけ道を残しました。「寇を禦ぐに利し」。攻めれば身内を傷つける力も、守りに回せばちょうどよい。いますぐ大きく動かねばと感じたら、仲間がついて来ているかをまず確かめる。新しい戦線より、控えの保存、契約の確認、保険、戸締まりに手をかけたい月です。",
        "高島は獄中にあったとき、自分の件を占ってこの爻を得ています。彼が拠り所にしたのは、互いに守り合うという『象伝』の言葉で、獄内に自分をかばう人がいると読みました。やがて役人が交代し、五十か月の刑は二十か月に減じられます。暗い爻にも抜け道はあり、それは人とのつながりの中にありました。之卦は[[20]]。飛ぶ先を決める前に、高い所から見渡すことです。",
      ],
      good: "穴をふさぐ。控えを取る。家族と過ごす。仲間と進み具合を合わせる。", care: "単独行動と、途中の段階を飛ばすこと。",
    },
  },
  {
    at: "2027-06-06T05:26:00+08:00", term: { zh: "芒种", en: "Grain in Ear", ja: "芒種" }, n: 22, p: 0,
    zh: {
      title: "车不坐了，下来走路", sum: "少一点排场，自己走一遍，看得更清楚。",
      body: [
        "[[22]]讲装饰。山下有火，火光把草木照得好看。卦辞对装饰的评价很有分寸：“小利有攸往”，有点用，用处不大。",
        "第一爻装饰的是脚。有车可坐，它却下来走路，因为车不是它该坐的，走着心里踏实。芒种是田里最忙的时候，这个意思很应景：脸面上的事可以省，地要自己下。换成今天的场面，或许是推掉一次只为露脸的活动，亲自去跑一趟现场，亲手把流程做一遍。高岛注商业，说的是肩挑背负的小买卖，“虽小亦亨”。",
        "明治十九年他替一位退居在家的维新元勋筮得此爻，读成“舍位而徒行”：放下官位，走进民间看看风俗人情，等以后再出来做事，会做得更好。退一步未必是失势，也可以是换一种速度看东西。之卦[[52]]是山，走累了，就停下来坐一会儿。",
      ],
      good: "步行，走访，用朴素的办法把小事做牢靠。", care: "为了好看而花钱，借来的体面。",
    },
    en: {
      title: "Leaving the carriage and going on foot", sum: "Less display. Walk the ground yourself and you will see more.",
      body: [
        "[[22]] is about ornament. Fire at the foot of a mountain lights up the trees and makes them handsome. The judgment is measured about how much that is worth: a small advantage in having somewhere to go.",
        "The first line adorns its feet. There is a carriage, but it is not this line’s to ride in, so it climbs down and walks and feels better for it. Grain in Ear is the busiest time in the fields, which suits the idea: appearances can wait, and somebody has to go down to the soil. Today that might mean skipping an event that is only about being seen, visiting the site in person, or running through the whole process with your own hands. Takashima’s note on trade speaks of a pedlar with goods on his shoulder: small, and doing well.",
        "In 1886 he drew this line for a founding statesman of the Meiji era who had withdrawn from office. He read it as leaving the carriage of rank to walk among ordinary people and learn how they lived, which would make the man better at his work when he came back. Stepping down can be a change of pace that lets you notice more. The changed hexagram, [[52]], is a mountain. When you are tired of walking, sit down for a while.",
      ],
      good: "Walk, visit in person, do small things solidly with simple means.", care: "Spending for show, and borrowed prestige.",
    },
    ja: {
      title: "車を降りて、歩いて行く", sum: "見栄えを減らし、自分の足で確かめる。",
      body: [
        "[[22]]は飾りの卦です。山の下に火があり、その明かりが草木を美しく見せる。もっとも卦辞の評価は控えめで、「小しく往く攸有るに利し」、役には立つが少しだけ、と言います。",
        "初爻が飾るのは足です。車があるのに降りて歩く。自分が乗るべき車ではないから、歩くほうが気持ちが落ち着くのです。芒種は田のいちばん忙しい時期で、この爻がよく似合います。体裁は後回しにできても、土に入る人は要る。顔を出すだけの集まりを一つ断る、現場に足を運ぶ、手順を最初から最後まで自分でやってみる、といったことでしょうか。商売について高島は、荷を肩に担ぐ小商いを挙げ、小さくとも通ると述べています。",
        "明治十九年、官を退いて閑居していた維新の元勲のためにこの爻を得ました。位という車を降り、民間を歩いて風俗と人情を見ておけば、再び立つ日に生きるという読みです。退くことは、ものを見る速さを変えることでもあります。之卦の[[52]]は山。歩き疲れたら、腰を下ろして休めばよいのです。",
      ],
      good: "歩く。訪ねる。素朴なやり方で小さな仕事を固める。", care: "見せるための出費と、借り物の体裁。",
    },
  },
  {
    at: "2027-07-07T15:37:00+08:00", term: { zh: "小暑", en: "Minor Heat", ja: "小暑" }, n: 49, p: 2,
    zh: {
      title: "要改的事，先说三遍", sum: "变革可以谈，拍板之前多商量几轮。",
      body: [
        "[[49]]的本义是去毛的兽皮，引申为改换。泽中有火，水要灭火，火要把水蒸发掉，两样东西挤在一处，旧局面维持不下去了。年过一半，想换工作、换做法、换地方的念头冒出来，并不奇怪。",
        "第三爻的话前后两截。前一截是“征凶，贞厉”，直接冲上去不利，死守不动也危险。后一截给了办法：“革言三就，有孚。”把要改的话说上三轮，等大家信了再动。高岛注时运，说得很明白：遇到有事的时候，再三筹度而行，才能得众人信服。",
        "有位旧藩士来问藩政该不该改，他得的正是这一爻，回答是不可不改，也不可骤改。实际用起来，三轮可以各有任务。第一轮只讲为什么；第二轮听反对的人把话说完；第三轮定下时间、花费，以及行不通时怎么退回来。三轮走完还想改，多半是真该改了。之卦[[17]]是跟随，人心服了，后面的路不用推着走。",
      ],
      good: "写出方案，听听反对意见，小范围试一试。", care: "在火气上头的那天递交辞呈或宣布决定。",
    },
    en: {
      title: "Say it three times before you change it", sum: "Change is on the table. Go a few more rounds before deciding.",
      body: [
        "The word for [[49]] first meant a hide with the hair scraped off, and so a thing made over. Fire sits inside a lake: water would put out the fire, fire would dry up the water, and the old arrangement cannot last. Halfway through the year it is no surprise if you want a different job, method or place.",
        "The third line comes in two parts. The first says that charging ahead brings misfortune and that sitting tight is dangerous too. The second gives the way through: when talk of change has gone round three times, people believe it. Takashima’s general note on the line agrees. In a time when things are happening, weigh it again and again before you act, and others will trust you.",
        "A former domain retainer asked him whether the domain’s government should be reformed, and this was the line. His answer was that it could not stay as it was and could not be changed in a rush. In practice each round can have its own job. In the first, explain only why. In the second, let the opponents finish. In the third, fix the date, the cost and the way back if it fails. If you still want the change after that, it is probably due. The changed hexagram is [[17]], following: once people are persuaded, nobody needs pushing.",
      ],
      good: "Write the plan down, ask for objections, try it on a small scale.", care: "Resigning, or announcing a decision, on the day you are angry.",
    },
    ja: {
      title: "変えるなら、三度話してから", sum: "変革は語ってよい。決める前にもう幾巡か相談を。",
      body: [
        "[[49]]の字はもともと毛を取り去った獣の皮で、そこから「あらためる」の意味になりました。沢の中に火がある。水は火を消そうとし、火は水を乾かそうとし、これまでの形はもう保てません。一年の折り返しに、仕事ややり方や住まいを変えたくなっても不思議はないでしょう。",
        "三爻の言葉は前後に分かれます。前半は「征けば凶、貞なれば厲し」。突き進むのはよくないが、固守するのも危うい。後半が手立てです。「革言三たび就れば、孚有り」。改める話を三巡させ、信じてもらえてから動く。高島も時運の項で、事の多い時には再三はかってから行えば衆人が信服すると書いています。",
        "旧藩士が藩政の改革を尋ねたときに出たのが、この爻でした。答えは、改めないわけにはいかないが、にわかに改めてもいけない。実際には三巡それぞれに役目を持たせるとよいでしょう。一巡目は理由だけを話す。二巡目は反対する人に最後まで話してもらう。三巡目で日取りと費用と、うまくいかない時の戻り方を決める。それでもなお変えたいなら、たぶん変えどきです。之卦は[[17]]。納得が得られれば、後ろから押す必要はありません。",
      ],
      good: "案を書く。反対意見を求める。小さく試す。", care: "腹の立った日に辞表を出したり、決定を発表したりすること。",
    },
  },
  {
    at: "2027-08-08T01:27:00+08:00", term: { zh: "立秋", en: "Start of Autumn", ja: "立秋" }, n: 8, p: 5,
    zh: {
      title: "来得太晚的亲近", sum: "关系靠平日，不靠临时。该联系的人早些联系。",
      body: [
        "[[8]]是水在地上，水往低处渗，与土没有一点缝隙，所以讲亲近。全卦只有第五爻是阳，大家都向它靠拢。卦辞在祝福之后补了一句“后夫凶”：最后才来的，不好。",
        "第六爻正是最后来的那一个。别人已经围坐成一圈，它还站在外面的高处，“比之无首”，开头没有打好，结尾自然落空。这一爻断凶，说的不是运气差，而是交情欠账。想一想通讯录里那些只在有事时才找的人，便明白它的意思。高岛注营商，说的是伙计与店主不相亲，谋什么都没有结果。",
        "他有个占例几乎就是注脚：有人进京，想请一位显贵的同乡提拔，自称素来相熟。高岛得了这一爻，看出两人恐怕没有真正来往，说多半不会答应。那人去了，果然碰壁。好在月卦不是判决。立秋以后主动写几封不求什么的信，见一见久未见面的朋友，正是把“无首”补成“有首”。之卦[[20]]，先看看自己平日待人怎样。",
      ],
      good: "主动问候，兑现答应过的事，早点表态。", care: "临时抱佛脚；拖到最后才说加入。",
    },
    en: {
      title: "Friendship that arrives too late", sum: "Ties are made on ordinary days. Get in touch before you need to.",
      body: [
        "[[8]] shows water on the ground. It soaks in until no gap is left, and so the hexagram is about closeness. Only the fifth line is yang, and the rest gather around it. After its blessing the judgment adds that whoever comes last does badly.",
        "The sixth line is the one who comes last. The circle has formed, and it is still standing outside, above everyone. It joins without a beginning, so there can be no proper end. The verdict is misfortune, but the subject is neglect and not bad luck. Think of the people in your phone you only write to when you want something. Takashima’s note on trade describes an employee who was never close to the owner and whose plans therefore lead nowhere.",
        "One of his cases could serve as a footnote. A man travelling to the capital hoped that an important person from his home district would help him, and claimed they had long been acquainted. Takashima drew this line, suspected that the two had never really known each other, and said the request would probably be refused. It was. A hexagram for a month is not a sentence, though. A few letters that ask for nothing, or a visit to someone you have not seen for years, supply the beginning this line lacks. The changed hexagram, [[20]], suggests looking first at how you usually treat people.",
      ],
      good: "Write first, keep an old promise, say early whether you are in.", care: "Calling only when you need help, or joining at the last minute.",
    },
    ja: {
      title: "遅れてきた親しみ", sum: "縁は平日につくるもの。用のないうちに連絡を。",
      body: [
        "[[8]]は水が地の上にある形です。水は土にしみ込み、すき間を残さない。だから親しみの卦とされます。陽は五爻ただ一つで、ほかの爻はみなそこに寄っていく。卦辞は祝いの言葉のあとに「後夫は凶」と付け足しました。最後に来る者はよくない、と。",
        "上爻がまさにその最後の人です。輪はもうできているのに、外の高い所に立ったまま。「之に比するに首なし」、始めをおろそかにしたので終わりも結べません。断語は凶ですが、運の悪さというより付き合いの怠りを言っています。用のある時だけ連絡する相手を思い浮かべれば、意味はすぐ分かるでしょう。高島は商いの項で、店主と親しまない使用人は何を企てても実を結ばないと書きました。",
        "そのまま注釈になりそうな占例があります。上京して同郷の貴顕に引き立てを頼みたいという人が、旧知の間柄だと称していました。高島はこの爻から、実際には深い付き合いがないと見て、おそらく承諾されまいと答え、そのとおりになったそうです。とはいえ月の卦は判決ではありません。何も頼まない手紙を数通書く、長く会っていない人を訪ねる。それが、この爻に欠けた「首」を補うことになります。之卦の[[20]]は、ふだんの自分の人への接し方を見直すことを勧めています。",
      ],
      good: "こちらから挨拶する。約束を果たす。参加の意思を早めに伝える。", care: "困った時だけの連絡と、締め切り間際の合流。",
    },
  },
  {
    at: "2027-09-08T04:28:00+08:00", term: { zh: "白露", en: "White Dew", ja: "白露" }, n: 36, p: 2,
    zh: {
      title: "暗处出猎，一次就好", sum: "年卦再现。可以出手，抓最要紧的那一件，得手即止。",
      body: [
        "九月再次遇到[[36]]，与年卦相同，只是动的爻换了。年卦动在第五爻，讲的是藏；这个月动在第三爻，刚爻居刚位，又在离火的顶端，讲的是暗中出手。",
        "“明夷于南狩，得其大首，不可疾贞。”去南方打猎，猎到最大的那一头，却不可操之过急。这里有三层意思可用：选一个目标，不要见什么追什么；认准最大的那一件，小的放过；成了以后不要连着再来。年初以来悄悄准备的东西，本月可以挑一件拿出来试试。",
        "明治十六年有位商人问气运，高岛得了此爻，说眼下的大运本来不佳，但冬天可以往南海道一带收货，会有一笔大生意，之后不宜再去。据他说，后来果然获利。最难做到的其实是最后半句，赚过一次的人总想原样再来一遍。之卦[[24]]是回来：做完便回到自己的节奏里。",
      ],
      good: "集中力量办成一件大事，做完收手。", care: "趁热连做第二次、第三次；想一口气纠正所有毛病。",
    },
    en: {
      title: "One hunt in the dark, and only one", sum: "The year’s hexagram returns. Act on the one thing that matters, then stop.",
      body: [
        "September brings [[36]] again, the same hexagram as the year, with a different line moving. The year’s fifth line is about concealment. This third line, strong in a strong place at the top of the fire trigram, is about acting while it is still dark.",
        "Hunting in the south, it takes the great head, and it should not be in a hurry to put everything right. There are three usable ideas here. Choose one target and stop chasing whatever moves. Make it the big one and let the small game go. When you have it, do not go straight out again. If you have been preparing something quietly since the start of the year, this could be the month to try one piece of it in the open.",
        "In 1883 a merchant asked about his fortunes and got this line. Takashima told him that the times were against him in general, but that in winter he could go buying along the southern coast, where one large deal was waiting, and that he should not go a second time. The man did well, he reports. The last part is the hardest to follow, because anyone who has won once wants to repeat it exactly. The changed hexagram is [[24]], return: finish, and go back to your own rhythm.",
      ],
      good: "Put your strength into one important thing, and stop when it is done.", care: "A second and third round while you are hot, or trying to fix every fault at once.",
    },
    ja: {
      title: "暗がりの狩りは一度だけ", sum: "年の卦がふたたび。いちばん大事な一つに手を出し、得たら止まる。",
      body: [
        "九月は[[36]]。年の卦と同じですが、動く爻が違います。年卦の五爻は隠すことを説き、今月の三爻は暗いうちに動くことを説きます。剛爻が剛位にあり、離の火の頂に立つ爻です。",
        "「明夷る、于きて南狩し、其の大首を得たり。疾く貞にすべからず」。南へ狩りに出て大物を得るが、急いで何もかも正そうとしてはいけない。使える考えが三つあります。的を一つに絞ること。小物を見送り、最も大きなものを狙うこと。得たあと、続けて出かけないこと。年初から黙って用意してきたものがあるなら、その一つを表に出して試すのによい月かもしれません。",
        "明治十六年、気運を問うた商人がこの爻を得ました。高島は、いまの大運はもともとよくないが、冬に南海道のあたりへ買い付けに行けば大きな取引が一つある、ただし二度は行くな、と告げます。後に大きな利を得たと記されています。守りにくいのは最後の一言でしょう。一度うまくいった人は、同じことをもう一度したくなるからです。之卦の[[24]]は帰ること。終えたら自分の調子に戻ります。",
      ],
      good: "大事な一件に力を集め、済んだら手を引く。", care: "勢いに乗った二度目三度目。欠点を一気に正そうとすること。",
    },
  },
  {
    at: "2027-10-08T20:17:00+08:00", term: { zh: "寒露", en: "Cold Dew", ja: "寒露" }, n: 28, p: 0,
    zh: {
      title: "重东西底下，先垫一层草", sum: "担子重的时候，多一道小心不嫌多。",
      body: [
        "[[28]]的图像是一根大梁，中间四条阳爻太重，两头的阴爻太弱，梁便弯了。“栋桡”两个字，写的是压力超出了支撑。到了第四季度，手上的事堆在一起，多少有些这种感觉。",
        "动的是最底下的一爻：“藉用白茅，无咎。”祭器放在地上本来也可以，它还要铺一层洁白的茅草。《系辞》记孔子评这一爻，称之为“慎之至也”。茅草不值钱，用对地方却很贵重。本月的功夫就在这些便宜的小动作上：发出去之前再读一遍，搬动之前先量尺寸，开口之前想一想对方的处境。",
        "明治元年，一队人奉命去收浦贺，对方兵多船多。高岛为他们筮得此爻，说内卦是我，我方宜柔，硬攻不得。带队的人只领了十几个人前去，结果不战而定。力量悬殊的时候，柔软是一种实在的策略。之卦[[43]]是决断，垫好了草，该放下去的东西就稳稳放下去。",
      ],
      good: "多检查一遍，加垫层，措辞放软，把担子分出去一些。", care: "再往大梁上添一件；嫌小心太麻烦。",
    },
    en: {
      title: "Put grass under the heavy thing", sum: "When the load is great, one more precaution is not too many.",
      body: [
        "[[28]] draws a roof beam. Its four middle lines are solid and heavy, the broken lines at either end are weak, and the beam sags. The load is greater than the support. By the last quarter of the year, with everything coming due together, the picture may feel familiar.",
        "The line that moves is at the very bottom: spread white grass underneath, and there is no error. The ritual vessel could simply have been set on the ground, but someone laid down clean rushes first. In the Great Commentary Confucius calls this the height of carefulness. Grass costs next to nothing and becomes precious where it is used well. This month’s work is in cheap gestures of that kind: read it once more before you send it, measure before you move it, think of the other person’s position before you speak.",
        "In 1868 a party was sent to take over Uraga, where the other side had more men and several ships. Takashima cast for them and got this line. The lower trigram stands for one’s own side, he said, so be soft and do not storm the place. The leader went ahead with little more than ten men, and it was settled without a fight. When the weights are this unequal, gentleness is a practical plan. The changed hexagram is [[43]], resolution. Once the grass is down, set the thing on it firmly.",
      ],
      good: "Double-check, add padding, soften the wording, hand over part of the load.", care: "Hanging one more thing on the beam, or finding care too much trouble.",
    },
    ja: {
      title: "重いものの下に、茅を一枚", sum: "荷が重い時ほど、もう一手間の用心を。",
      body: [
        "[[28]]が描くのは一本の棟木です。中の四つの陽が重すぎ、両端の陰が弱すぎて、梁がたわむ。支えを超えた重みがかかっているわけです。年の最後の四半期、仕事が一度に重なってくると、思い当たる人も多いでしょう。",
        "動くのは一番下の爻。「藉くに白茅を用う、咎なし」。祭りの器は地面にじかに置いてもよいのに、清らかな茅をわざわざ敷く。『繋辞伝』で孔子はこれを「慎の至りなり」と評しました。茅は安いものですが、使いどころを得れば貴くなります。今月の要は、そういう安上がりなひと手間にあります。送る前にもう一度読む。動かす前に寸法を測る。口を開く前に相手の立場を考える。",
        "明治元年、浦賀の接収に向かう一隊がありました。相手は兵も船も多い。高島は占ってこの爻を得、内卦は味方を表すのだから柔らかく出よ、力攻めはならぬと告げます。隊長は十数人だけで進み、戦わずに収まりました。力の差が大きい時、柔らかさは現実的な策になります。之卦の[[43]]は決断。茅を敷いたら、あとはしっかり下ろすだけです。",
      ],
      good: "見直し。緩衝を入れる。言葉を和らげる。荷を分ける。", care: "たわんだ梁にもう一つ載せること。用心を面倒がること。",
    },
  },
  {
    at: "2027-11-07T23:39:00+08:00", term: { zh: "立冬", en: "Start of Winter", ja: "立冬" }, n: 59, p: 5,
    zh: {
      title: "该散的，让它散远一点", sum: "放下积压已久的烦恼，离开伤人的地方。",
      body: [
        "[[59]]是风吹在水面上，冰化开，雾散去。散字听来不吉，要看散的是什么。人心散了要聚，郁结散了却是好事。",
        "第六爻站在全卦最外面，离下面那片险水最远。经文说“涣其血，去逖出，无咎”，把伤处的淤血散掉，远远走开，便没有过错。高岛注时运，八个字：“运途通达，灾去福来。”注营商则把血比作资财，说货物流通到远处，自然不必担忧。两种读法指向同一件事，堵着的要让它流动起来。",
        "本月适合想一想哪些事其实已经结束了，只是自己还没有走开：一场早就分出是非的争执、一个只会带来消耗的群聊、一笔该认的亏损。离开时不必再争最后一句话。之卦[[29]]是重重的水，也算一个提醒：走出来以后，别因为熟悉又绕回去。",
      ],
      good: "了结旧怨，清理订阅和杂物，出一趟远门。", care: "已经走到门口，又回头争个明白。",
    },
    en: {
      title: "Let it scatter, and let it go far", sum: "Put down an old worry and leave the place that hurts.",
      body: [
        "In [[59]] wind moves over water; ice breaks up and mist clears. Dispersal sounds like bad news, but it depends on what is being dispersed. Scattered people need gathering. A knot that comes loose is a relief.",
        "The sixth line stands at the outer edge of the hexagram, as far as it can get from the dangerous water below. It scatters the blood, goes away and keeps its distance, and there is no error. Takashima’s general note on the line is cheerful: the road is open, trouble leaves and good comes. On trade he reads blood as capital, which stays healthy by travelling a long way. Both readings point at the same thing, which is to get moving whatever is blocked.",
        "This is a month to ask what is really over, though you have not yet walked away from it: an argument settled long ago, a group chat that only drains you, a loss that ought to be written off. You do not need the last word on the way out. The changed hexagram is [[29]], water upon water, and it is a fair warning. Once you are out, do not wander back in just because you know the way.",
      ],
      good: "End an old quarrel, clear out subscriptions and clutter, take a longer trip.", care: "Turning round at the door to win the argument.",
    },
    ja: {
      title: "散るべきものは、遠くへ散らす", sum: "長く抱えた悩みを下ろし、傷つく場所から離れる。",
      body: [
        "[[59]]は風が水の上を行く形です。氷が解け、霧が晴れる。散るというと不吉に聞こえますが、何が散るかによります。人の心が散ったなら集めねばならず、こもったものが散るなら喜ばしい。",
        "上爻は卦のいちばん外側にいて、下の険しい水から最も遠い。経文は「其の血を渙らす。去りて逖く出づれば、咎なし」。傷を散らし、遠く離れれば過ちはないと言います。高島の時運の項は明るく、運の道が通じ、災いは去り福が来るとあります。商いでは血を資財と見て、遠くまで巡れば憂いはないと読みました。どちらも、滞ったものを流すという一点で重なります。",
        "本当はもう終わっているのに、自分だけがまだ立ち去っていないことはないでしょうか。とうに決着のついた言い争い、気力を吸われるだけの集まり、認めるべき損。去り際に最後の一言を取りに行く必要はありません。之卦の[[29]]は水また水で、これも一つの忠告です。せっかく出たのに、慣れているからと戻らないこと。",
      ],
      good: "古いわだかまりを終える。契約や持ち物の整理。少し遠い旅。", care: "戸口まで来て、言い負かしに引き返すこと。",
    },
  },
  {
    at: "2027-12-07T16:38:00+08:00", term: { zh: "大雪", en: "Major Snow", ja: "大雪" }, n: 59, p: 1,
    zh: {
      title: "散乱之中，先找到那张矮桌", sum: "年底事杂，靠住一个可靠的人或一件固定的事。",
      body: [
        "十二月仍是[[59]]，动爻却从最外面的上九回到了里面的九二。上个月讲怎样离开，这个月讲离开以后靠在哪里。",
        "“涣奔其机，悔亡。”这里的“机”，是一张可以倚靠的矮桌。水流四散，它快步奔到桌旁坐定，懊悔也就没有了。九二在险水当中，自己有力气，难得的是肯找依靠。年底聚会多、结算多、人来人往，不妨先认定自己的那张“矮桌”：每天固定的一小时、一位能说实话的朋友，或者家里的一顿晚饭。",
        "高岛有位朋友因为押地的事与人起了纠纷，雇来讨债的人反过来威胁他。高岛据此爻劝他不要硬顶，先到外面避一避，自会有人出面处理。解决麻烦，有时第一步是先让自己安全。之卦[[20]]是静观。从一月的“节”走到岁末的“涣”，在六十四卦的次序里，涣本来排在节的前面，散完了又要重新立规矩。下一年的功课，可以从这里写起。",
      ],
      good: "定下每天不变的一件事，求助，做年终回顾。", care: "什么场合都到，却没有一处坐得下来。",
    },
    en: {
      title: "Find the table to lean on", sum: "Year-end is scattered. Hold on to one reliable person or habit.",
      body: [
        "December is [[59]] once more, but the moving line has gone from the outer edge to the inside. Last month was about how to leave. This month is about where to rest afterwards.",
        "As things disperse, the second line hurries to its support, and regret disappears. The word means a low table or armrest, something to lean on. This line sits in the middle of the dangerous water and has strength of its own, and it is still willing to look for a support. With parties, accounts and visitors all at once, decide early what your own table is: a fixed hour each day, a friend who tells you the truth, or supper at home.",
        "A friend of Takashima’s fell into a dispute over mortgaged land, and the toughs he had hired to press his claim turned on him. With this line, Takashima told him not to stand and fight but to go away for a while, since someone would come forward to settle it. The first step out of trouble is sometimes to get yourself safe. The changed hexagram is [[20]], quiet looking. The months began with limitation in January and end with dispersal. In the traditional order of the sixty-four, dispersal comes just before limitation: after things scatter, someone sets the measures again. That is a place to begin next year’s page.",
      ],
      good: "Keep one thing the same every day, ask for help, review the year.", care: "Turning up everywhere and never sitting down.",
    },
    ja: {
      title: "散らばる中で、寄りかかる机を見つける", sum: "慌ただしい年の瀬。頼れる人か習慣を一つ決めておく。",
      body: [
        "十二月もまた[[59]]ですが、動く爻は一番外の上九から内側の九二へ戻りました。先月の題が離れ方なら、今月の題は離れたあとの落ち着き先です。",
        "「渙のとき其の机に奔る、悔い亡ぶ」。机とは、寄りかかるための低い脇息のようなもの。水が四方へ流れる中、そこへ駆け寄って腰を据えると、悔いは消えます。九二は険しい水のただ中にいて自分の力もあるのに、支えを求めることをためらいません。集まりも精算も来客も重なる時期です。毎日決まった一時間、本当のことを言ってくれる友人、家での夕食。自分の「机」を先に決めておくとよいでしょう。",
        "高島の友人が、担保に入れた土地をめぐって争いになり、取り立てに雇った者たちから逆に脅されたことがありました。高島はこの爻によって、正面から構えずしばらく外へ避けよ、いずれ間に立つ人が現れると勧めています。厄介事を解く第一歩が、まず自分の身を安全にすることである場合もあるのです。之卦は[[20]]、静かに観ること。一月の節に始まった月の卦は、渙で終わります。六十四卦の並びでは、渙のすぐ次が節です。散ったあとに、また決まりを立てる。来年の一頁は、そこから書き始められます。",
      ],
      good: "毎日変えないことを一つ持つ。助けを求める。一年を振り返る。", care: "どこにでも顔を出し、どこにも腰を下ろさないこと。",
    },
  },
];

// The outlook: an overall tone and a tendency for work, money and relationships. Index 0 is the
// year, 1-12 the months. The tendencies follow Takashima’s topic readings of the same line
// (功名, 营商, 婚姻) or, where he has none, the line text. Money covers income and spending habits;
// nothing here recommends an investment, promises a result or touches on health.
export type Tone = "go" | "steady" | "hold";
type Three = [string, string][]; // work, money, love: [tendency, detail]
export type Outlook = { tone: Tone; zh: Three; en: Three; ja: Three };

export const OUTLOOK: Outlook[] = [
  { tone: "hold",
    zh: [["宜守不宜攻", "升职、跳槽的阻力偏大，适合练本事、攒作品。下半年比上半年容易施展，九月是一个出手的时机。"], ["先难后得", "钱来得慢，要靠熬。现金留宽一些，不为面子花钱。"], ["慢一点更稳", "有误会先放一放，不急着定终身。愿意陪你走过低谷的人，值得珍惜。"]],
    en: [["Hold rather than push", "Promotions and job moves meet resistance, so build skill and a body of work. The second half is easier than the first, with an opening in September."], ["Hard first, then gain", "Money comes slowly and by persistence. Keep more cash in hand and spend nothing on appearances."], ["Slower is safer", "Let misunderstandings cool and do not hurry a lifelong decision. Value whoever stays with you through the low stretch."]],
    ja: [["攻めより守り", "昇進や転職には抵抗が多め。腕を磨き、実績を積む年です。上半期より下半期が動きやすく、九月に出番があります。"], ["苦労のあとに得る", "お金はゆっくり、粘って入ります。手元の現金は厚めに、見栄の出費は控えて。"], ["急がないほうが固い", "誤解は少し寝かせ、一生の決断を急がないこと。低い時期に寄り添う人を大切に。"]] },
  { tone: "steady",
    zh: [["稳中有升", "把上司或客户交代的事做到位，容易被看见。升迁的消息未必在本月，但印象在本月留下。"], ["省得下来", "收入平稳，省下的比多赚的更可靠。初次尝试的生意，规模宜小。"], ["安稳", "有伴的人相处和睦，适合一起定家里的规矩。单身的人从日常往来里慢慢认识。"]],
    en: [["Steady, edging up", "Do well what a manager or client asks and you will be noticed. News of promotion may not come this month, but the impression is made now."], ["Savings hold", "Income is even, and what you save is more dependable than what you add. Keep a first venture small."], ["Settled", "Couples get on well, and it is a good time to agree on house rules. If you are single, let everyday contact do the work."]],
    ja: [["安定、やや上向き", "上司や顧客に頼まれたことを確かにこなせば目に留まります。昇進の知らせは先でも、印象は今月残ります。"], ["守れば残る", "収入は平穏。増やすより節約のほうが確かです。初めての商いは小さく。"], ["穏やか", "二人の仲は和やかで、家の決まりを話し合うのに向きます。独り身なら日々の付き合いからゆっくりと。"]] },
  { tone: "go",
    zh: [["接手旧事能出成绩", "别人不愿碰的老问题，正是你立名声的机会。找对帮手，动作要快。"], ["旧业翻新有利", "老客户、老项目、老手艺重新整理，比另起炉灶更容易见钱。拖欠的账适合本月去谈。"], ["得长辈助力", "经家人或熟人介绍的缘分较好。夫妻之间适合把旧心结说开，只说事，不翻账。"]],
    en: [["Old problems bring credit", "The mess nobody wants to touch is your chance to make a name. Find the right helper and move quickly."], ["Renewing beats starting over", "Old clients, old projects and old skills, put in order, pay sooner than something brand new. A good month to discuss overdue accounts."], ["Help from family", "Introductions through relatives or old friends are favoured. Couples can clear up an old grievance if they stay with the matter itself."]],
    ja: [["古い案件で名を上げる", "誰も触りたがらない問題こそ、評価を得る機会。よい助け手を見つけ、手早く動くこと。"], ["作り直しに利あり", "昔の顧客、古い企画、身についた技を整え直すほうが、新規より早く実ります。滞った支払いの相談にも。"], ["年長者の後押し", "家族や知人の紹介による縁がよい月。夫婦は古いわだかまりを解く時で、話すのは事柄だけに。"]] },
  { tone: "go",
    zh: [["等得到好消息", "面试、审批、合作的回音偏向正面。求人办事，当面见比发消息有用。"], ["进大于出", "收入有余，餐饮、粮食、款待一类的行当尤其合这一爻。赚到了，记得留一份。"], ["桃花在饭桌上", "适合约会、见家长、谈婚事。一起好好吃顿饭，胜过贵重的礼物。"]],
    en: [["Good news is on its way", "Replies about interviews, approvals and partnerships lean positive. If you need a favour, meet in person."], ["More in than out", "Income leaves something over, and food, drink and hospitality fit this line especially well. Put part of it aside."], ["Romance at the table", "A favourable month for dates, meeting parents and talking of marriage. A good meal together does more than an expensive gift."]],
    ja: [["よい返事が待てる", "面接、承認、協業の返答は前向きな傾き。頼みごとは文面より会って話すほうが通ります。"], ["入るほうが多い", "収入に余りが出ます。飲食や食品、もてなしの仕事はとくにこの爻に合います。得た分の一部は残して。"], ["縁は食卓に", "デート、両親への挨拶、結婚の話によい月。高価な贈り物より、一緒に囲む食事を。"]] },
  { tone: "hold",
    zh: [["不走偏门", "靠关系、走捷径容易落空，还会留下话柄。按流程做事，少许诺，少评论别人。"], ["偏紧，防耗损", "全年里要格外看紧钱包的一个月。大额支出和说不清来路的机会，都先缓一缓。"], ["关系容易失衡", "一方付出太多，另一方习以为常。把期待说清楚，暂时不谈钱、不谈条件。"]],
    en: [["No side doors", "Pulling strings and cutting corners tend to fail and give others something to say. Follow the process, promise little, and do not comment on colleagues."], ["Tight, with leaks", "One of the months to watch your wallet most closely. Put off large spending and any opportunity whose source is unclear."], ["Easily out of balance", "One side gives too much and the other gets used to it. Say plainly what you expect, and leave money and conditions for later."]],
    ja: [["脇道に入らない", "つてや近道は空振りしやすく、陰口の種にもなります。手順どおりに進め、約束と人の噂は少なめに。"], ["引き締め、目減りに注意", "一年のうちでも財布を固く守りたい月。大きな出費と出所の曖昧な話は、いったん見送って。"], ["釣り合いが崩れやすい", "片方が尽くしすぎ、もう片方が慣れてしまう傾き。望みをはっきり伝え、お金や条件の話は後回しに。"]] },
  { tone: "hold",
    zh: [["守住阵地", "不利于单干、裸辞和抢先表态。合规、安全、风控、运维一类的防守工作反而出彩。"], ["难有大进账", "以保本为先。查一查账户安全、合同条款和贵重物品，防丢防骗。"], ["防聚少离多", "出差、冷战容易让人疏远。来得太快的感情多看一阵，已有伴侣的多回家吃饭。"]],
    en: [["Hold your ground", "Not a month for going solo, quitting without a plan or speaking first. Defensive work such as compliance, security and maintenance shines."], ["No large gains", "Keep what you have. Check account security, contract terms and valuables, and guard against loss and scams."], ["Guard against distance", "Travel and silences pull people apart. Give a sudden passion time to prove itself, and if you have a partner, be home for dinner."]],
    ja: [["持ち場を守る", "独走、次を決めない退職、先走った発言には不向き。法務、安全、保守など守りの仕事が光ります。"], ["大きな入りは望みにくい", "減らさないことを第一に。口座の安全、契約の条項、貴重品を確かめ、紛失と詐欺に備えて。"], ["すれ違いに注意", "出張や沈黙で心が離れがち。急な恋は時間をかけて見極め、相手のいる人は家で夕食を。"]] },
  { tone: "steady",
    zh: [["低调做实事", "头衔和曝光不多，口碑在涨。亲自到现场、从小活做起的人更有优势。"], ["小利可得", "小本、零售、手工、跑腿类的收入平顺。不宜为了排场扩大开支。"], ["朴素见真心", "少一点包装，多一点陪伴。一起散步聊天，比精心安排的场面更能拉近距离。"]],
    en: [["Quiet, solid work", "Few titles and little exposure, but your reputation grows. Those who go to the site and start with small jobs come out ahead."], ["Small gains", "Small-scale, retail, handmade and errand income runs smoothly. Do not spend more just to look bigger."], ["Plain is sincere", "Less polish and more company. A walk and a talk bring you closer than a carefully staged evening."]],
    ja: [["目立たず実を取る", "肩書きや露出は少なくても評判は上がります。現場に足を運び、小さな仕事から始める人が得をします。"], ["小さな利あり", "小商い、小売、手仕事などの収入は順調。見栄えのために経費を広げないこと。"], ["素朴さが伝わる", "飾りを減らし、一緒にいる時間を増やして。凝った演出より、散歩しながらの会話が距離を縮めます。"]] },
  { tone: "steady",
    zh: [["先稳后动", "调岗、转行、改方案都有机会，但头一次提多半不成，第三次才成。月初准备，月末再推。"], ["先防亏，再图利", "先算清最坏的情形，再谈能赚多少。守信用的人，回头客会来。"], ["好事多磨", "关系要不要更进一步，至少认真谈过三次再定。有中间人帮着说话会更顺。"]],
    en: [["Steady first, then move", "Transfers, career changes and new plans have a chance, though the first attempt usually fails and the third succeeds. Prepare early in the month and push late."], ["Guard against loss first", "Work out the worst case before you talk of profit. Keep your word and customers return."], ["Good things take several tries", "Before taking a relationship further, have at least three serious talks. A go-between helps."]],
    ja: [["まず固め、それから動く", "異動、転職、案の見直しに機会あり。ただし一度目は通りにくく、三度目に実ります。月初に備え、月末に押して。"], ["損を防いでから利を", "最悪の場合を先に計算し、それから儲けの話を。信用を守れば客は戻ります。"], ["何度か話して実る", "関係を進める前に、少なくとも三度は真剣に話すこと。間に立つ人がいると滑らかです。"]] },
  { tone: "hold",
    zh: [["孤军难成", "团队里没有人牵头，项目容易不了了之。先确认谁拍板，再投入时间。"], ["合伙钱要谨慎", "与人合伙、垫款、担保都不顺。谈好的事落到纸上，别靠口头交情。"], ["来得晚，容易落空", "犹豫太久的一方会错过。在意谁就早点说，态度不明的关系不必再拖。"]],
    en: [["Hard to do alone", "With nobody leading, projects tend to fade out. Find out who decides before you put in the hours."], ["Careful with shared money", "Partnerships, advances and guarantees do not go smoothly. Put agreements on paper and do not lean on friendship."], ["Late means missed", "Whoever hesitates too long loses the chance. Tell the person you care about soon, and stop prolonging a tie that will not define itself."]],
    ja: [["一人では成りにくい", "先頭に立つ人がおらず、企画が立ち消えになりがち。誰が決めるのかを確かめてから時間を注いで。"], ["共同のお金は慎重に", "共同経営、立て替え、保証は滞りやすい月。口約束に頼らず書面に残すこと。"], ["遅いと逃す", "ためらいすぎた側が機会を失います。大切な人には早めに伝え、曖昧な関係を長引かせないで。"]] },
  { tone: "go",
    zh: [["看准一件就出手", "考试、竞聘、攻一个大客户，胜算比平时高。只选一个目标，拿下就收。"], ["有一笔较大的机会", "多半在原来不熟的地方或人群里。做成一单就停，连着追加容易吐回去。"], ["有望遇到合适的人", "主动一点有回应。已有伴侣的，适合一起办成一件拖了很久的大事。"]],
    en: [["Pick one thing and act", "Exams, internal contests and one big client go better than usual. Choose a single target and stop once you have it."], ["One larger opportunity", "It probably comes from an unfamiliar place or circle. Close one deal and stop, because repeating it tends to give the gain back."], ["A good match is possible", "A little initiative gets an answer. Couples can finish one large thing they have long put off."]],
    ja: [["一つに絞って出る", "試験、社内公募、大口の顧客にはふだんより勝ち目があります。的は一つ、取れたら引くこと。"], ["大きめの機会が一つ", "なじみのない土地や人の輪から来そうです。一件まとめたら止まること。続けて追うと利を戻しがちです。"], ["よい相手に会える見込み", "少し積極的になれば応えがあります。相手のいる人は、延び延びの大仕事を二人で片づけて。"]] },
  { tone: "steady",
    zh: [["细心的人领先", "事情多、压力大，出彩靠不出错。有同伴一起被提拔的机会，记得带上别人。"], ["稳妥能得利", "茶叶、棉布、日用这类轻软实在的买卖合这一爻。大额款项付出之前多检查一遍。"], ["温柔有用", "对方压力大时，少讲道理，多搭把手。新认识的人慢慢来，礼数周到会加分。"]],
    en: [["Careful people get ahead", "There is a lot to do and plenty of pressure, and the way to stand out is to make no mistakes. You may rise together with colleagues, so bring them along."], ["Prudence pays", "Light, soft, everyday goods such as tea, cotton and household items suit this line. Check large payments once more before they go out."], ["Gentleness works", "When the other person is under strain, argue less and lend a hand. With someone new, go slowly; good manners count."]],
    ja: [["細やかな人が先んじる", "仕事が多く重圧もある月。際立つ道はミスをしないことです。仲間とともに引き上げられる機会もあるので、周りも誘って。"], ["手堅さが利になる", "茶、綿、日用品のように軽く柔らかく実のある商いが合います。大きな支払いは送る前にもう一度確認を。"], ["優しさが効く", "相手が疲れているときは、理屈より手助けを。知り合ったばかりの人とはゆっくり、礼を尽くして。"]] },
  { tone: "go",
    zh: [["换个地方会更顺", "外派、远程、跨部门、转新赛道都有利。已经没有前途的项目，趁早退出。"], ["流动生财", "外地、海外、线上的生意通畅。积压的货和闲置的东西，折价转手也划算。"], ["放下旧人，迎来新人", "适合了结一段消耗人的关系。异地或外地的缘分有进展。"]],
    en: [["Better somewhere else", "Postings away, remote work, another department or a new field are favoured. Leave a project with no future sooner."], ["Money moves", "Trade with other regions, overseas or online flows well. Clearing old stock and idle things at a discount is worth it."], ["Let the old go", "A good time to end a relationship that wears you out. Long-distance ties, or someone from another place, make progress."]],
    ja: [["場所を変えると進む", "出向、遠隔勤務、部署替え、新しい分野が吉。先のない企画からは早めに降りて。"], ["動かして利を得る", "他県、海外、ネットの商いが通じます。滞留した在庫や使わない物は、値を下げても手放す価値あり。"], ["古い縁を手放し、新しい縁へ", "消耗する関係を終えるのによい月。遠距離や、よその土地の人との縁が進みます。"]] },
  { tone: "go",
    zh: [["有靠山，愿望能成", "找到肯支持你的前辈或平台，年底的收尾会顺。遇到冲突先避开，让有分量的人去谈。"], ["能如愿收回", "货款、尾款、奖金的回收偏顺。有固定渠道的生意好过四处撒网。"], ["有依靠", "关系趋向安定，适合见家人、定下来年的打算。年龄有差距的缘分也被看好。"]],
    en: [["Backing makes it work", "With a senior person or an organisation behind you, the year closes smoothly. Step away from conflict and let someone with standing do the talking."], ["Money due comes in", "Payments, balances and bonuses lean towards arriving. One steady channel does better than casting the net everywhere."], ["Someone to lean on", "Relationships settle, which suits meeting family and planning the year ahead. An age gap is no obstacle here."]],
    ja: [["後ろ盾があれば叶う", "支えてくれる先輩や組織を得れば、年末の締めは順調。争いは避け、重みのある人に話してもらって。"], ["入るべきものが入る", "代金、残金、賞与の回収は良好な傾き。手広くより、決まった販路が強い月です。"], ["頼れる縁", "関係が落ち着き、家族に会うことや来年の計画に向きます。年の差のある縁もよしとされます。"]] },
];
