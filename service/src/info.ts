// Site information pages: about, contact, privacy and terms, in three languages.
// Keep the privacy page true to what the site actually does; update it whenever the analytics or ads in use change.
import type { Lang } from "./pages.ts";
import { toHant } from "./engine/hant.ts";

export const INFO = ["about", "ai", "contact", "privacy", "terms"] as const;
export type InfoSlug = (typeof INFO)[number];
export const infoPath = (lang: Lang, slug: InfoSlug) => `/${lang}/${slug}`;

const REPO = "https://github.com/windyinwind/iching-takashima";
const ISSUES = `${REPO}/issues`;
const BOT = "https://x.ai/bot/1UcfT98mXBGBnDMaoGtG2";
const UPDATED = { en: "Last updated: 21 December 2026", zh: "最后更新：2026 年 12 月 21 日", hant: "最後更新：2026 年 12 月 21 日", ja: "最終更新：2026年12月21日" };

export const INFO_TITLES: Record<InfoSlug, Record<Lang, string>> = {
  about: { en: "About this site", zh: "关于本站", hant: "關於本站", ja: "このサイトについて" },
  ai: { en: "Use it with your AI assistant", zh: "在 AI 助手里使用", hant: "在 AI 助手裡使用", ja: "AI アシスタントで使う" },
  contact: { en: "Contact and support", zh: "联系与支持", hant: "聯繫與支持", ja: "お問い合わせ・サポート" },
  privacy: { en: "Privacy policy", zh: "隐私政策", hant: "隱私政策", ja: "プライバシーポリシー" },
  terms: { en: "Terms of use", zh: "使用条款", hant: "使用條款", ja: "利用規約" },
};

const DESCRIPTIONS: Record<InfoSlug, Record<Lang, string>> = {
  ai: {
    en: "Cast and read with Takashima's method inside Claude, ChatGPT, Grok, Cursor and other AI assistants: a free MCP server, a ready-made prompt and the open-source skill.",
    zh: "在 Claude、ChatGPT、Grok、Cursor 等 AI 助手里按高岛略筮法起卦读卦：免费 MCP 服务、现成提示词与开源技能包。",
    hant: "在 Claude、ChatGPT、Grok、Cursor 等 AI 助手裡按高島略筮法起卦讀卦：免費 MCP 服務、現成提示詞與開源技能包。",
    ja: "Claude・ChatGPT・Grok・Cursor などの AI アシスタントで高島流略筮法の起卦と読卦を：無料 MCP サーバー、そのまま使えるプロンプト、オープンソースのスキル。",
  },
  about: {
    en: "What this I Ching site is, where its texts come from, and how the Takashima method of casting works here.",
    zh: "本站是什么、经文与注释的出处，以及本站如何按高岛略筮法起卦。",
    hant: "本站是什麼、經文與注釋的出處，以及本站如何按高島略筮法起卦。",
    ja: "このサイトの目的、経文と解釈の出典、高島流略筮法による起卦の仕組み。",
  },
  contact: {
    en: "How to report a problem, suggest a correction to a text or translation, or ask a question about the site.",
    zh: "报告问题、指正经文或译文、咨询本站的方式。",
    hant: "報告問題、指正經文或譯文、諮詢本站的方式。",
    ja: "不具合の報告、経文・翻訳の誤りのご指摘、ご質問の方法。",
  },
  privacy: {
    en: "What data this site processes when you visit or cast a hexagram, what stays in your browser, and what is kept.",
    zh: "访问本站或起卦时处理哪些数据、哪些只留在你的浏览器、保存多久。",
    hant: "訪問本站或起卦時處理哪些數據、哪些只留在你的瀏覽器、保存多久。",
    ja: "サイト閲覧・起卦の際に扱うデータ、ブラウザ内にだけ残るもの、保存期間。",
  },
  terms: {
    en: "The terms for using this I Ching study site, its API and its MCP server.",
    zh: "使用本站及其 API、MCP 服务的条款。",
    hant: "使用本站及其 API、MCP 服務的條款。",
    ja: "本サイトと API・MCP サーバーの利用条件。",
  },
};

const a = (href: string, text: string) => `<a href="${href}"${href.startsWith("http") ? ' rel="noopener"' : ""}>${text}</a>`;

const aboutZh = (o: string, l: "zh" | "hant") => `
<p>本站是研读《周易》的工具。你可以按高岛呑象的略筮法亲手分筮起卦，每一步怎么分、怎么数都看得见，再读所得之卦的经文与高岛原注。</p>
<h2>做什么，不做什么</h2>
<p>本站展示方法与出处，不作预测，也不提供建议。卦对你的处境意味着什么，由你自己判断。</p>
<h2>出处</h2>
<ul>
<li>《周易》经文及《十翼》传文。</li>
<li>英文：James Legge 译 <em>The Yî King</em>（1882 年，《东方圣书》第 16 卷），已进入公有领域。</li>
<li>高岛呑象（1832–1914）《増補高島易断》汉文本。高岛注的英文、日文译文由机器辅助翻译，再逐条对照汉文核校；页面载高岛注汉文全文与分事占断、占例（涉及疾病、生育与战事的条目略去）；英、日译文暂为节录。</li>
<li>繁体中文转换字典改编自 OpenCC（Apache License 2.0），并经《周易》经文人工核校。</li>
</ul>
<p>如发现经文或译文有误，请${a(`/${l}/contact`, "告诉我们")}。</p>
<h2>其他用法</h2>
<ul>
<li>${a(BOT, "Grok Bot")}：在对话中陪你起卦、读卦。</li>
<li>免费的 MCP 服务（供 AI 助手使用）：<code>${o}/mcp</code>，以及 JSON API。</li>
<li>起卦引擎开源（MIT 许可），见 ${a(REPO, "GitHub")}。</li>
</ul>
<h2>为什么做这个网站</h2>
<p>我是一个对《周易》感兴趣、仍在学习中的个人开发者。读高岛呑象的《増補高島易断》时，我发现他的略筮法简洁、每一步都可以验证，而书中五百多则占例让经文变得具体可感。网上却很难找到一个能亲手起卦、又能对照原文与高岛注一起读的地方。</p>
<p>所以我做了这个网站：把起卦免费开放给所有感兴趣的人，并把经文、白话、高岛原注放在一起，方便和我一样想学《易》的人边起卦边读书。本站不收费、不设账号，也不保存你的起卦记录。网站本身也是我的学习笔记，会随着我读得更多而持续补充。</p>
<p>如果你也在学《易》，发现错误或有建议，欢迎${a(`/${l}/contact`, "告诉我")}。</p>`;

const contactZh = (l: "zh" | "hant") => `
<p>报告程序问题、经文错字、译文误读汉文，或询问本站相关事宜，请${a(ISSUES, "在 GitHub 提交 issue")}。需要一个免费的 GitHub 账号；issue 是公开的，请勿填写个人信息。</p>
<p>指正经文或译文时，请附上页面地址（或卦与爻），并说明你认为应当如何。</p>
<h2>关于具体卦的解读</h2>
<p>本站不为个人解卦。想把一卦细细谈开，可以用 ${a(BOT, "Grok Bot")}，或读${a(`/${l}/learn/reading-a-hexagram`, "入门")}各篇。</p>
<h2>隐私相关</h2>
<p>本站不设账号，也不保存起卦记录（见${a(`/${l}/privacy`, "隐私政策")}），通常并无关于你的数据。如有隐私方面的问题，请提交 issue，只需写明希望私下联系。</p>`;

const privacyZh = (l: "zh" | "hant") => `
<p class="muted">${UPDATED[l]}</p>
<p>简而言之：不设账号，不保存起卦结果，也从不索取或传送你心里所问之事。本站使用 Google Tag Manager 统计访问量，并投放由 Google AdSense 提供的广告，见下文。</p>
<h2>访问时</h2>
<p>本站运行在 Cloudflare 上。和所有网站一样，服务器会收到每次请求的 IP 地址、浏览器类型、页面地址和时间。Cloudflare 用这些来送达页面、防范滥用；本站的请求日志会保留几天，用于排查错误。这些信息不用于识别你或建立画像。详见 ${a("https://www.cloudflare.com/privacypolicy/", "Cloudflare 隐私政策")}。</p>
<h2>访问统计</h2>
<p>本站通过 ${a("https://marketingplatform.google.com/about/tag-manager/", "Google Tag Manager")}（容器 <code>GTM-PK39VX5W</code>）加载 ${a("https://policies.google.com/technologies/partner-sites", "Google Analytics")}。它记录你浏览的页面、页面地址、由 IP 推算的大致地区，以及浏览器与设备信息。它还记录页面内的互动——完成一次起卦、选择起卦方法、点击卦与卦之间的链接、复制卦的链接、使用画卦工具、页面的滚动深度——用于改进本站。Google 可能写入 <code>_ga</code> 等 Cookie 以区分访问。本站不将这些统计数据用于广告画像。详见 ${a("https://policies.google.com/privacy", "Google 隐私政策")}。</p>
<p>若不想被统计，可在浏览器设置中阻止或删除这些 Cookie、使用追踪拦截器，或安装 ${a("https://tools.google.com/dlpage/gaoptout", "Google Analytics 停用插件")}。</p>
<h2>广告</h2>
<p>本站投放由 ${a("https://support.google.com/adsense/answer/48182", "Google AdSense")} 提供的广告。Google 及第三方供应商会使用 Cookie，根据你此前对本站及其他网站的访问来投放广告；Google 使用广告 Cookie 后，它及其合作伙伴便可依据你的访问记录投放广告。详见 ${a("https://policies.google.com/technologies/ads", "Google 如何将数据用于广告")}。</p>
<p>你可以在 ${a("https://www.google.com/settings/ads", "Google 广告设置")} 中退出个性化广告，也可以在 ${a("https://www.aboutads.info", "aboutads.info")} 退出部分第三方供应商对 Cookie 的使用。</p>
<h2>起卦时</h2>
<p>你分筮得到的数字会发送到服务器，服务器算出卦象后返回。起卦结果不保存，只会作为页面地址的一部分出现在请求日志中，同样保留几天。</p>
<p>“分享”链接把卦象写在链接里，拿到链接的人都能看到这一卦。</p>
<h2>浏览器中</h2>
<p>本站在浏览器的本地存储中记住你选的语言，以及你主动存入“我的卦录”的起卦记录与个人随记；切换语言时，会在会话存储中暂存未完成的起卦。这些数据全部只留在你的设备上，随时可以删除或清空，绝不上传。本站自身不设置 Cookie；Google Analytics 与 AdSense 可能设置上文所述的 Cookie。</p>
<h2>API、MCP 服务与 Grok Bot</h2>
<p>对 API 与 MCP 服务的请求，处理方式与页面请求相同，不作保存。${a(BOT, "Grok Bot")} 运行在 xAI 的服务上，适用 ${a("https://x.ai/legal/privacy-policy", "xAI 隐私政策")}。</p>
<h2>未成年人</h2>
<p>本站不面向儿童，也不向任何人收集个人信息。</p>
<h2>变更</h2>
<p>本站于 2026 年 11 月 15 日加入访问统计，2026 年 11 月 18 日加入广告（Google AdSense），本页均已在上线前更新。若所用统计或广告方式改变，本页会在其上线前更新。</p>
<h2>联系</h2>
<p>见${a(`/${l}/contact`, "联系与支持")}。</p>`;

const termsZh = (l: "zh" | "hant") => `
<p class="muted">${UPDATED[l]}</p>
<h2>研读工具，而非建议</h2>
<p>本站呈现经典原文、注释与传统起卦方法，供研读与思考之用，不作预测。本站内容均不构成医疗、法律、财务或其他专业建议，你所作的决定由你自己负责。</p>
<h2>使用本站、API 与 MCP 服务</h2>
<p>本站、JSON API 与 MCP 服务可以免费自由使用，包括接入你自己的应用和 AI 助手。请勿过量请求；为保证大家都能使用，自动化流量可能被限速或阻止。</p>
<h2>内容</h2>
<ul>
<li>《周易》、Legge 1882 年英译与高岛原文均属公有领域。</li>
<li>起卦引擎以 ${a(`${REPO}/blob/main/LICENSE`, "MIT 许可")} 开源。</li>
<li>本站所作高岛注的英文、日文译文，以及本站撰写的说明文字，版权归本站所有。欢迎简短引用并附上链接。</li>
</ul>
<h2>免责</h2>
<p>本站按现状提供。我们尽力保证文本准确，但无法保证每个字、每处译文都没有错误，也无法保证服务始终可用。</p>
<h2>变更</h2>
<p>本条款可能更新，以上日期为最新版本。</p>`;

// 「在 AI 助手里使用」：把同一套起卦引擎交给各家 AI 助手。所有入口都指向同一个
// MCP 服务或开源仓库，起卦结果处处一致。提示词与 MCP 服务的 INSTRUCTIONS 同一套规则：
// 不问所占何事、不预测、引文标出处。
const MCP_JSON = (o: string) => `{
  "mcpServers": {
    "iching-takashima": { "url": "${o}/mcp" }
  }
}`;
const pre = (t: string) => `<pre class="copy"><code>${t.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</code></pre>`;

const promptZh = (o: string, l: "zh" | "hant") => `你是《周易》研读助手，按高岛呑象《増補高島易断》的略筮法带我起卦、读卦。请遵守：
1. 不要问我要问的是什么事。事情放在我心里；我若说出来，不复述，也不拿它当起卦输入。
2. 先讲起卦前的准备：一事一占、默念在心、去私心、静心收息、至诚之际报数。然后请我随口说一句当下浮现的话，作为起卦输入。
3. 起卦与经文以 ${o} 为准。你若能调用 MCP 工具（${o}/mcp），用 iching_guide、iching_cast、iching_takashima 起卦查卦，把起卦过程逐条照录；不能调用工具时，请我在 ${o}/${l}/ 起卦，把结果页的链接或内容贴给你，你据页面上的卦辞、爻辞与高岛原注讲解。
4. 引用高岛原文要说明出处；你自己的白话讲解，要说明是你的讲解。
5. 不做预测，不说能成不能成。给结构、经文与出处，结论留给我。`;

const aiZh = (o: string, l: "zh" | "hant") => `
<p>本站的起卦引擎可以接进你常用的 AI 助手：在对话里起卦，每一步都看得见，同一输入处处得出同一卦。下面几种方式都免费。</p>
<h2>直接用：Grok Bot</h2>
<p>不用任何设置，打开 ${a(BOT, "Grok Bot")} 就能在对话中起卦、读卦。</p>
<h2>接入 MCP 服务（Claude、ChatGPT、Cursor 等）</h2>
<p>支持 MCP 的 AI 助手，加上这个地址即可，无需账号或密钥：</p>
${pre(`${o}/mcp`)}
<ul>
<li><strong>Claude</strong>（网页版与桌面版）：设置 → 连接器（Connectors）→ 添加自定义连接器，填入上面的地址。</li>
<li><strong>ChatGPT</strong>：在设置中开启开发者模式后新建连接器，填入上面的地址，身份验证选“无”。需要支持自定义连接器的套餐。</li>
<li><strong>Claude Code</strong>：在终端运行</li>
</ul>
${pre(`claude mcp add --transport http iching-takashima ${o}/mcp`)}
<ul><li><strong>Cursor 等其他客户端</strong>：在 MCP 配置文件中加入下面一段（字段名各家略有不同，例如 Gemini CLI 用 <code>httpUrl</code>）：</li></ul>
${pre(MCP_JSON(o))}
<p>接好后对它说“帮我起一卦，要能看到起卦过程”即可。服务提供四个工具：起卦前的准备、起卦、查经文、查高岛原注。</p>
<h2>通用提示词</h2>
<p>不支持 MCP 的 AI 助手，可以把下面这段提示词复制进对话开头，或设为自定义指令：</p>
${pre(promptZh(o, l))}
<h2>开源技能包（GitHub）</h2>
<p>起卦引擎与数据开源（MIT 许可），见 ${a(REPO, "GitHub 仓库")}。其中 <code>skills/zhouyi-lookup</code> 是一个零依赖的 Agent Skill（Python 命令行工具，离线可用），可以装进支持技能的 AI 编程助手；仓库说明里也有 Grok Build 插件的安装命令。</p>
<h2>腾讯 WorkBuddy</h2>
<p>在 WorkBuddy 专家市场搜索“周易卦源”：免费版可起卦并查经文与高岛原注；专业版另附高岛原注的逐条白话与逐卦导读。</p>
<h2>边界</h2>
<p>无论在哪个助手里用，规则都一样：不问你要问的是什么事，不作预测，引文标明出处，结论由你自己下。MCP 服务的请求与网页请求一样处理，不作保存，详见${a(`/${l}/privacy`, "隐私政策")}。</p>`;

const promptEn = (o: string) => `You are an I Ching study companion. Guide me through Takashima Donshō's abbreviated yarrow-stalk method (略筮法, from Zōho Takashima Ekidan). Rules:
1. Never ask what my question is. It stays in my mind. If I type it, don't repeat it or use it as input.
2. First explain the preparation: one matter per cast, hold it in mind, set aside what you want the answer to be, settle your breath, and speak when your attention is fullest. Then ask me for a short phrase that comes to mind, as the casting input.
3. Use ${o} as the source for the cast and the texts. If you can call MCP tools (${o}/mcp), cast with iching_guide, iching_cast and iching_takashima and relay every step exactly as returned. If you can't, ask me to cast at ${o}/en/ and paste the result link or text, then explain from the judgment, line text and Takashima's commentary on that page.
4. Attribute every quotation from Takashima. When you translate or paraphrase, say it is yours.
5. Make no predictions and never say whether something will succeed. Give the structure, the text and the sources, and leave the conclusion to me.`;

const aiEn = (o: string) => `
<p>The casting engine behind this site can run inside the AI assistant you already use: you cast in the conversation, every step is shown, and the same input gives the same hexagram everywhere. All of the options below are free.</p>
<h2>Ready to use: Grok Bot</h2>
<p>No setup: open the ${a(BOT, "Grok Bot")} and cast and read in conversation.</p>
<h2>Connect the MCP server (Claude, ChatGPT, Cursor and others)</h2>
<p>Any assistant that supports MCP can use this address. No account or key is needed:</p>
${pre(`${o}/mcp`)}
<ul>
<li><strong>Claude</strong> (web and desktop): Settings → Connectors → Add custom connector, and paste the address.</li>
<li><strong>ChatGPT</strong>: turn on developer mode in Settings, create a connector with the address above and choose no authentication. Requires a plan that supports custom connectors.</li>
<li><strong>Claude Code</strong>: run</li>
</ul>
${pre(`claude mcp add --transport http iching-takashima ${o}/mcp`)}
<ul><li><strong>Cursor and other clients</strong>: add this to the MCP configuration (field names vary slightly; Gemini CLI, for example, uses <code>httpUrl</code>):</li></ul>
${pre(MCP_JSON(o))}
<p>Then say “Cast a hexagram for me and show the steps”. The server provides four tools: the preparation guide, the cast, the classic text and Takashima’s commentary.</p>
<h2>A prompt for any assistant</h2>
<p>For assistants without MCP, paste this at the start of a conversation or save it as custom instructions:</p>
${pre(promptEn(o))}
<h2>Open-source skill (GitHub)</h2>
<p>The engine and data are open source (MIT licence) in the ${a(REPO, "GitHub repository")}. Its <code>skills/zhouyi-lookup</code> folder is a zero-dependency Agent Skill (a Python command-line tool that works offline) for AI coding assistants that support skills; the README also has the install commands for the Grok Build plugin.</p>
<h2>Tencent WorkBuddy</h2>
<p>For Chinese-language users, search for “周易卦源” in the WorkBuddy expert marketplace: the free version casts and looks up the text and Takashima’s commentary; the Pro version adds a plain-Chinese rendering of the commentary, item by item, and a structural guide to each hexagram.</p>
<h2>Boundaries</h2>
<p>The rules are the same in every assistant: it never asks what your question is, makes no predictions, attributes its quotations, and leaves the conclusion to you. Requests to the MCP server are handled like page requests and are not stored; see the ${a("/en/privacy", "privacy policy")}.</p>`;

const promptJa = (o: string) => `あなたは易経の学習の相手です。高島呑象『増補高島易断』の略筮法で、私の起卦と読卦を手伝ってください。次を守ってください。
1. 何を占うのかを尋ねないこと。それは私の心の中にあります。私が書いてしまっても、繰り返したり起卦の入力に使ったりしないこと。
2. まず起卦の準備を説明すること：一事一占、心に念じる、私心を去る、呼吸を静める、至誠のときに数を告げる。そのうえで、いま浮かんだ短い言葉を起卦の入力として尋ねること。
3. 起卦と経文は ${o} を基準とすること。MCP ツール（${o}/mcp）を使えるなら iching_guide・iching_cast・iching_takashima で起卦・検索し、手順を返されたとおり一つずつ伝えること。使えない場合は ${o}/ja/ で起卦して結果のリンクか内容を貼るよう私に頼み、そのページの卦辞・爻辞・高島の解釈にもとづいて説明すること。
4. 高島の原文を引くときは出典を示すこと。あなた自身の訳や説明は、そうと明記すること。
5. 予測をせず、成否を言わないこと。構造・経文・出典を示し、結論は私に委ねること。`;

const aiJa = (o: string) => `
<p>本サイトの起卦エンジンは、普段お使いの AI アシスタントの中でも動かせます。会話の中で卦を立て、すべての手順が見え、同じ入力からはどこでも同じ卦が得られます。以下はすべて無料です。</p>
<h2>すぐ使える：Grok Bot</h2>
<p>設定は不要です。${a(BOT, "Grok Bot")} を開けば、会話で卦を立てて読めます。</p>
<h2>MCP サーバーに接続（Claude・ChatGPT・Cursor など）</h2>
<p>MCP に対応した AI アシスタントなら、このアドレスを追加するだけです。アカウントやキーは不要です。</p>
${pre(`${o}/mcp`)}
<ul>
<li><strong>Claude</strong>（ウェブ版・デスクトップ版）：設定 → コネクタ → カスタムコネクタを追加し、上のアドレスを入力。</li>
<li><strong>ChatGPT</strong>：設定で開発者モードをオンにしてコネクタを作成し、上のアドレスを入力、認証は「なし」を選択。カスタムコネクタに対応したプランが必要です。</li>
<li><strong>Claude Code</strong>：ターミナルで次を実行</li>
</ul>
${pre(`claude mcp add --transport http iching-takashima ${o}/mcp`)}
<ul><li><strong>Cursor などその他のクライアント</strong>：MCP の設定ファイルに次を追加（項目名はクライアントにより少し異なります。たとえば Gemini CLI は <code>httpUrl</code>）：</li></ul>
${pre(MCP_JSON(o))}
<p>接続したら「卦を立てて、手順も見せて」と話しかけてください。準備の案内・起卦・経文・高島の解釈の四つのツールがあります。</p>
<h2>どの AI でも使えるプロンプト</h2>
<p>MCP に対応していない AI アシスタントでは、次のプロンプトを会話の最初に貼るか、カスタム指示に保存してください。</p>
${pre(promptJa(o))}
<h2>オープンソースのスキル（GitHub）</h2>
<p>エンジンとデータはオープンソース（MIT ライセンス）で ${a(REPO, "GitHub リポジトリ")} にあります。<code>skills/zhouyi-lookup</code> は依存関係のない Agent Skill（オフラインで動く Python のコマンドラインツール）で、スキル対応の AI コーディングアシスタントに組み込めます。README には Grok Build プラグインのインストール方法もあります。</p>
<h2>境界</h2>
<p>どのアシスタントで使っても決まりは同じです。何を占うかは尋ねず、予測をせず、引用には出典を示し、結論はあなたが下します。MCP サーバーへのリクエストはページへのリクエストと同じく扱い、保存しません。詳しくは${a("/ja/privacy", "プライバシーポリシー")}をご覧ください。</p>`;

const BODY: Record<InfoSlug, Record<Lang, (origin: string) => string>> = {
  ai: {
    en: (o) => aiEn(o),
    zh: (o) => aiZh(o, "zh"),
    hant: (o) => toHant(aiZh(o, "hant")).replace(/无/g, "無"),
    ja: (o) => aiJa(o),
  },
  about: {
    en: (o) => `
<p>This site is a study tool for the <em>I Ching</em> (the <em>Book of Changes</em>, 周易). You can cast a hexagram by Takashima Donshō’s short method (略筮), splitting the stalks yourself and seeing every step, and then read the classic text and Takashima’s commentary for the result.</p>
<h2>What it does and doesn’t do</h2>
<p>It shows the method and the sources. It makes no predictions and gives no advice: what a reading means for your situation is your own judgment.</p>
<h2>Sources</h2>
<ul>
<li>The classic text of the <em>Zhouyi</em>, with the commentaries of the Ten Wings.</li>
<li>English: James Legge, <em>The Yî King</em> (Sacred Books of the East, vol. 16, 1882), in the public domain.</li>
<li>Takashima Donshō 高島呑象 (1832–1914), <em>Zōho Takashima Ekidan</em> 増補高島易断, from its Chinese text. The English and Japanese renderings of Takashima’s commentary were made with machine assistance, then checked against the Chinese item by item. Pages carry Takashima’s full Chinese commentary, topic readings and recorded cases (entries on illness, childbirth and war are left out); the English and Japanese translations are excerpts for now.</li>
<li>Traditional Chinese conversion tables adapted from OpenCC (Apache License 2.0) and checked against the classic text.</li>
</ul>
<p>If you find a mistake in a text or a translation, please ${a("/en/contact", "tell us")}.</p>
<h2>Other ways to use it</h2>
<ul>
<li>A ${a(BOT, "Grok Bot")} that casts and reads with you in conversation.</li>
<li>A free MCP server for AI assistants at <code>${o}/mcp</code>, and a JSON API.</li>
<li>The casting engine is open source (MIT licence) on ${a(REPO, "GitHub")}.</li>
</ul>
<h2>Why this site exists</h2>
<p>I’m an independent developer with a long-standing interest in the I Ching, and still a student of it. Reading Takashima Donshō’s <em>Zōho Takashima Ekidan</em>, I was drawn to his short method — simple, and every step can be checked — and to the more than five hundred recorded cases that make the old text concrete. What I couldn’t find was one place to cast a hexagram by hand and then read the classic text and Takashima’s commentary side by side.</p>
<p>So I built it, and made casting free for anyone who is curious. The site puts the text, a plain-language retelling and Takashima’s commentary together, so that people learning the Changes the way I am can cast and read in one place. There is no charge, no account, and no record of your casts is kept. The site is also my own study notebook, and it grows as I read further.</p>
<p>If you are learning too and spot a mistake or have a suggestion, please <a href="/en/contact">let me know</a>.</p>`,
    zh: (o) => aboutZh(o, "zh"),
    hant: (o) => toHant(aboutZh(o, "hant")),
    ja: (o) => `
<p>このサイトは『易経』（周易）を学ぶための道具です。高島呑象の略筮法で、筮竹を自分で分けて卦を立て、数え方から卦の成り立ちまでを一歩ずつ確かめたうえで、得た卦の経文と高島の解釈を読むことができます。</p>
<h2>できること・しないこと</h2>
<p>手順と出典を示します。予言や助言はしません。卦がご自身の状況に何を意味するかは、ご自身で判断してください。</p>
<h2>出典</h2>
<ul>
<li>『周易』の経文と十翼の伝。</li>
<li>英訳：James Legge, <em>The Yî King</em>（1882年、『東方聖典』第16巻）。パブリックドメイン。</li>
<li>高島呑象（1832–1914）『増補高島易断』の漢文テキスト。高島の解釈の英訳・和訳は機械の補助で作成し、漢文と一項ずつ照合しています。各ページには高島の解釈の漢文全文と事項別占断・占例を載せ（病気・出産・戦争に関わる項目は除く）、英訳・和訳は現在抄録です。</li>
<li>繁体字中国語への変換辞書は OpenCC（Apache License 2.0）を基に『周易』経文と照合しています。</li>
</ul>
<p>経文や翻訳の誤りにお気づきの際は${a("/ja/contact", "お知らせください")}。</p>
<h2>ほかの使い方</h2>
<ul>
<li>会話で卦を立てて読む ${a(BOT, "Grok Bot")}。</li>
<li>AI アシスタント向けの無料 MCP サーバー <code>${o}/mcp</code> と JSON API。</li>
<li>起卦エンジンはオープンソース（MIT ライセンス）で ${a(REPO, "GitHub")} にあります。</li>
</ul>
<h2>このサイトをつくった理由</h2>
<p>私は易経に関心を持ち、いまも学び続けている個人の開発者です。高島呑象の『増補高島易断』を読み、どの手順も確かめられる簡潔な略筮法と、経文を具体的にしてくれる五百を超える占例に惹かれました。けれども、自分の手で卦を立て、原文と高島の解釈を並べて読める場所はなかなか見つかりませんでした。</p>
<p>そこでこのサイトをつくり、関心のある方なら誰でも無料で卦を立てられるようにしました。経文・やさしい解説・高島の解釈を一か所にまとめ、私と同じように易を学ぶ人が、卦を立てながら読み進められるようにしています。料金もアカウントもなく、起卦の記録も残しません。このサイトは私自身の学習ノートでもあり、読み進めるにつれて少しずつ充実させていきます。</p>
<p>同じく易を学んでいて、誤りやご提案があれば<a href="/ja/contact">お知らせください</a>。</p>`,
  },
  contact: {
    en: () => `
<p>For a bug, a wrong character in a text, a translation that misreads the Chinese, or a question about the site, ${a(ISSUES, "open an issue on GitHub")}. You need a free GitHub account, and issues are public, so please don’t include personal details.</p>
<p>When you report a text or translation problem, include the page address (or the hexagram and line) and what you think it should say.</p>
<h2>Questions about a reading</h2>
<p>This site doesn’t interpret readings for individuals. To talk a reading through, try the ${a(BOT, "Grok Bot")}, or the ${a("/en/learn/reading-a-hexagram", "Learn")} pages.</p>
<h2>Privacy requests</h2>
<p>The site keeps no accounts and stores no casts (see the ${a("/en/privacy", "privacy policy")}), so there is usually nothing held about you. If you have a privacy question, open an issue and say only that you would like to be contacted privately.</p>`,
    zh: () => contactZh("zh"),
    hant: () => toHant(contactZh("hant")),
    ja: () => `
<p>不具合、経文の誤字、漢文を読み誤った翻訳、サイトについてのご質問は、${a(ISSUES, "GitHub の issue")} でお寄せください。無料の GitHub アカウントが必要です。issue は公開されるため、個人情報は書かないでください。</p>
<p>経文や翻訳のご指摘には、ページのアドレス（または卦と爻）と、正しいと思われる内容を添えてください。</p>
<h2>個別の卦の読み方について</h2>
<p>このサイトでは個人の占断はしていません。卦について対話しながら考えたいときは ${a(BOT, "Grok Bot")} を、または${a("/ja/learn/reading-a-hexagram", "入門")}のページをご覧ください。</p>
<h2>プライバシーに関するご依頼</h2>
<p>本サイトにはアカウントがなく、起卦の記録も保存しません（${a("/ja/privacy", "プライバシーポリシー")}参照）。そのため通常、お客様について保有している情報はありません。ご質問がある場合は、非公開での連絡を希望する旨だけを issue に書いてください。</p>`,
  },
  privacy: {
    en: () => `
<p class="muted">${UPDATED.en}</p>
<p>In short: no accounts, no stored casts, and the question on your mind is never asked for or sent. The site uses Google Tag Manager to measure visits and shows advertising served by Google AdSense; see below.</p>
<h2>When you visit</h2>
<p>The site runs on Cloudflare. Like any web server, it receives your IP address, browser type, the page address and the time of each request. Cloudflare uses these to deliver the page and protect against abuse, and the site’s request logs keep them for a few days for fixing errors. They are not used to identify you or build a profile. See ${a("https://www.cloudflare.com/privacypolicy/", "Cloudflare’s privacy policy")}.</p>
<h2>Analytics</h2>
<p>The site loads ${a("https://marketingplatform.google.com/about/tag-manager/", "Google Tag Manager")} (container <code>GTM-PK39VX5W</code>) to load ${a("https://policies.google.com/technologies/partner-sites", "Google Analytics")}. It records the pages you view, the page address, an approximate location derived from your IP address, and browser and device information. It also records interactions on the page — completing a cast, choosing a casting method, following links between hexagrams, sharing a reading, using the hexagram builder and how far a page is scrolled — so the site can be improved. Google may set cookies such as <code>_ga</code> to tell visits apart. The site does not use this analytics data to build advertising profiles. See ${a("https://policies.google.com/privacy", "Google’s privacy policy")}.</p>
<p>To opt out, block or delete these cookies in your browser settings, use a tracker blocker, or install ${a("https://tools.google.com/dlpage/gaoptout", "Google’s Analytics opt-out add-on")}.</p>
<h2>Advertising</h2>
<p>The site shows advertising served by ${a("https://support.google.com/adsense/answer/48182", "Google AdSense")}. Google and third-party vendors use cookies to serve ads based on your prior visits to this and other websites; Google’s use of advertising cookies enables it and its partners to serve ads based on those visits. See ${a("https://policies.google.com/technologies/ads", "how Google uses data in advertising")}.</p>
<p>You can opt out of personalised advertising in ${a("https://www.google.com/settings/ads", "Google Ads Settings")}, and opt out of some third-party vendors’ use of cookies at ${a("https://www.aboutads.info", "aboutads.info")}.</p>
<h2>When you cast a hexagram</h2>
<p>The numbers from your stalk-splitting are sent to the server, which works out the hexagram and sends it back. The cast is not saved. It appears in the request logs only as part of the page address, for the same few days.</p>
<p>A “share” link carries the cast in the link itself. Anyone you give the link to can see that cast.</p>
<h2>In your browser</h2>
<p>The site remembers your language choice, along with any readings and private notes you save to your reading journal, in your browser’s local storage; it also briefly keeps an unfinished cast in session storage while you switch language. None of this leaves your device, and you can delete individual entries or clear everything at any time in your browser settings. The site itself sets no cookies; Google Analytics and AdSense may set the cookies described above.</p>
<h2>API, MCP server and Grok Bot</h2>
<p>Requests to the API and the MCP server are handled in the same way as page requests and are not stored. The ${a(BOT, "Grok Bot")} runs on xAI’s service, under ${a("https://x.ai/legal/privacy-policy", "xAI’s privacy policy")}.</p>
<h2>Children</h2>
<p>The site is not aimed at children and collects no personal information from anyone.</p>
<h2>Changes</h2>
<p>Visit analytics was added on 15 November 2026, and advertising (Google AdSense) on 18 November 2026; this page was updated before each went live. If the analytics or advertising in use changes, this page will be updated before that goes live.</p>
<h2>Contact</h2>
<p>See ${a("/en/contact", "Contact and support")}.</p>`,
    zh: () => privacyZh("zh"),
    hant: () => toHant(privacyZh("hant")),
    ja: () => `
<p class="muted">${UPDATED.ja}</p>
<p>要点：アカウントなし、起卦の結果は保存しません。心の中で思っている問いは一切尋ねず、送信もしません。本サイトはアクセス解析に Google Tag Manager を使用し、Google AdSense の広告を表示しています（下記）。</p>
<h2>閲覧時</h2>
<p>本サイトは Cloudflare 上で動いています。一般的なウェブサーバーと同じく、リクエストごとに IP アドレス、ブラウザの種類、ページのアドレス、時刻を受け取ります。Cloudflare はこれをページの配信と不正利用の防止に使い、本サイトのリクエストログはエラー対応のため数日間保持します。個人の特定やプロファイル作成には使いません。詳しくは ${a("https://www.cloudflare.com/privacypolicy/", "Cloudflare のプライバシーポリシー")} をご覧ください。</p>
<h2>アクセス解析</h2>
<p>本サイトは ${a("https://marketingplatform.google.com/about/tag-manager/", "Google Tag Manager")}（コンテナ <code>GTM-PK39VX5W</code>）で ${a("https://policies.google.com/technologies/partner-sites", "Google Analytics")} を読み込みます。閲覧したページ、ページのアドレス、IP アドレスから推定されるおおよその地域、ブラウザ・端末の情報が記録されます。また、起卦の完了、起卦方法の選択、卦同士のリンクのクリック、卦のリンクのコピー、卦ビルダーの利用、ページのスクロール深度といったページ内の操作も、サイト改善のために記録されます。Google は訪問を区別するため <code>_ga</code> などの Cookie を設定する場合があります。本サイトはこの解析データを広告目的のプロファイル作成には利用しません。詳しくは ${a("https://policies.google.com/privacy", "Google のプライバシーポリシー")} をご覧ください。</p>
<p>解析を拒否するには、ブラウザの設定でこれらの Cookie をブロック・削除する、トラッキング防止機能を使う、または ${a("https://tools.google.com/dlpage/gaoptout", "Google Analytics オプトアウト アドオン")} をインストールしてください。</p>
<h2>広告</h2>
<p>本サイトは ${a("https://support.google.com/adsense/answer/48182", "Google AdSense")} の広告を表示します。Google を含む第三者配信事業者は Cookie を使用して、本サイトや他のサイトへの過去のアクセス情報に基づいて広告を配信します。Google が広告 Cookie を使用することにより、Google とそのパートナーはあなたのアクセス情報に基づく広告を配信できます。詳しくは ${a("https://policies.google.com/technologies/ads", "広告における Google のデータ使用")} をご覧ください。</p>
<p>パーソナライズ広告は ${a("https://www.google.com/settings/ads", "Google 広告設定")} で無効にできます。一部の第三者配信事業者による Cookie の使用は ${a("https://www.aboutads.info", "aboutads.info")} でオプトアウトできます。</p>
<h2>起卦時</h2>
<p>筮竹を分けて得た数はサーバーに送られ、サーバーが卦を算出して返します。起卦の結果は保存しません。ページのアドレスの一部としてリクエストログに残るだけで、保持期間は同じく数日です。</p>
<p>「共有」リンクには卦がリンク自体に含まれます。リンクを受け取った人は誰でもその卦を見られます。</p>
<h2>ブラウザ内</h2>
<p>選んだ言語や、記録機能に保存した卦と個人のメモはブラウザのローカルストレージに保存されます。また、言語を切り替える間だけ途中の起卦をセッションストレージに一時保存します。いずれも端末の外には出ず、いつでも個別に削除したりブラウザの設定で消去したりできます。本サイト自体は Cookie を使いませんが、Google Analytics と AdSense が上記の Cookie を設定する場合があります。</p>
<h2>API・MCP サーバー・Grok Bot</h2>
<p>API と MCP サーバーへのリクエストはページと同じ扱いで、保存しません。${a(BOT, "Grok Bot")} は xAI のサービス上で動き、${a("https://x.ai/legal/privacy-policy", "xAI のプライバシーポリシー")}が適用されます。</p>
<h2>お子さまについて</h2>
<p>本サイトは子ども向けではなく、どなたからも個人情報を収集しません。</p>
<h2>変更</h2>
<p>2026 年 11 月 15 日にアクセス解析を、2026 年 11 月 18 日に広告（Google AdSense）を導入し、いずれも公開前に本ページを更新しました。利用する解析や広告に変更がある場合は、その前に本ページを更新します。</p>
<h2>お問い合わせ</h2>
<p>${a("/ja/contact", "お問い合わせ・サポート")}をご覧ください。</p>`,
  },
  terms: {
    en: () => `
<p class="muted">${UPDATED.en}</p>
<h2>A study tool, not advice</h2>
<p>This site presents a classic text, its commentaries and a traditional casting method for study and reflection. It makes no predictions. Nothing here is medical, legal, financial or other professional advice, and decisions you make are your own responsibility.</p>
<h2>Using the site, API and MCP server</h2>
<p>You may use the site, the JSON API and the MCP server freely and at no cost, including from your own apps and AI assistants. Please don’t overload them: automated traffic may be rate-limited or blocked to keep the service available for everyone.</p>
<h2>Content</h2>
<ul>
<li>The <em>Zhouyi</em>, Legge’s 1882 translation and Takashima’s original text are in the public domain.</li>
<li>The casting engine is open source under the ${a(`${REPO}/blob/main/LICENSE`, "MIT licence")}.</li>
<li>The site’s own English and Japanese renderings of Takashima’s commentary, and its written explanations, belong to the site. Short quotations with a link back are welcome.</li>
</ul>
<h2>No warranty</h2>
<p>The site is provided as it is. We work to keep the texts accurate but can’t guarantee that every character or translation is free of error, or that the service will always be available.</p>
<h2>Changes</h2>
<p>These terms may be updated; the date above shows the latest version.</p>`,
    zh: () => termsZh("zh"),
    hant: () => toHant(termsZh("hant")),
    ja: () => `
<p class="muted">${UPDATED.ja}</p>
<h2>学習の道具であり、助言ではありません</h2>
<p>本サイトは古典の経文・注釈と伝統的な起卦法を、学習と思索のために紹介するものです。予言はしません。医療・法律・金融その他の専門的な助言ではなく、ご自身の判断の責任はご自身にあります。</p>
<h2>サイト・API・MCP サーバーの利用</h2>
<p>本サイト、JSON API、MCP サーバーは、ご自身のアプリや AI アシスタントからの利用も含め、無料で自由にお使いいただけます。過度な負荷はおやめください。サービスを皆さまが使えるよう、自動アクセスは制限・遮断する場合があります。</p>
<h2>コンテンツ</h2>
<ul>
<li>『周易』、Legge の1882年英訳、高島の原文はパブリックドメインです。</li>
<li>起卦エンジンは ${a(`${REPO}/blob/main/LICENSE`, "MIT ライセンス")} のオープンソースです。</li>
<li>本サイトが作成した高島の解釈の英訳・和訳と解説文の権利は本サイトに帰属します。リンクを添えた短い引用は歓迎します。</li>
</ul>
<h2>免責</h2>
<p>本サイトは現状のまま提供されます。文字や翻訳の正確さに努めていますが、誤りがないこと、サービスが常に利用できることは保証できません。</p>
<h2>変更</h2>
<p>本規約は更新されることがあります。上記の日付が最新版です。</p>`,
  },
};

export function infoPage(lang: Lang, slug: string, origin: string) {
  if (!(INFO as readonly string[]).includes(slug)) return null;
  const s = slug as InfoSlug;
  const bodyHtml = `<h1>${INFO_TITLES[s][lang]}</h1>${BODY[s][lang](origin)}`;
  return { title: INFO_TITLES[s][lang], description: DESCRIPTIONS[s][lang], body: lang === "hant" ? toHant(bodyHtml) : bodyHtml };
}

/** Footer links to the information pages, shared by the casting app and the server-rendered pages. */
export const infoLinks = (lang: Lang) => INFO.map((s) => `<a href="${infoPath(lang, s)}">${INFO_TITLES[s][lang]}</a>`).join(" · ");
