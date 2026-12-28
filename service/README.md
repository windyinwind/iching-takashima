# Service: website, API and MCP server

The I Ching · Takashima Method as a Cloudflare Worker (free plan): a step-by-step casting website, a JSON API, and a remote MCP server for AI assistants. It uses the plugin's own data files, and its engine is a TypeScript port of `skills/zhouyi-lookup/scripts/zhouyi/` that must match the Python CLI exactly.

| Path | What |
|---|---|
| `/` | website: prepare, split the stalks, every step, the text, afterwards (en / 中文 / 日本語) |
| `/api/guide`, `/api/chain`, `/api/read`, `/api/takashima`, `/api/list`, `/api/sources` | JSON, GET only, query parameters as in `zy.py` (`lang`, `seed`, `piles=21,22,16`, `numbers=7,13`, `at`, `n`, `pos`, `all=1`) |
| `/mcp` | MCP server (Streamable HTTP, stateless): `iching_guide`, `iching_cast`, `iching_read`, `iching_takashima` |

No accounts, no credentials, no stored casts. The question a user has in mind is never asked for or sent. Pages load Google Analytics (`G-J1JRVQT2LY`) for visit analytics; see the privacy page for what it collects and how to opt out.

## Develop

Requires Node 23.6+ (runs TypeScript directly) and Wrangler. No npm dependencies.

```bash
npm test          # TS engine vs the Python CLI on ~2,600 cases, plus tables.json freshness
npm run tables    # regenerate src/engine/tables.json after changing the Python engine's static text
npm run dev       # http://localhost:8787
npm run deploy    # wrangler deploy
```

Static text (guides, names, sources, the lunar table) is exported from the Python modules into `src/engine/tables.json`; only logic and sentence templates are ported by hand, and `tests/parity.test.ts` runs `zy.py` as the reference.

## Hexagram essays

Hexagram and line pages use a single column without sidebars (`reader` in `shell()`): the plain-language answer and links to the six lines come first, the classical text and Takashima's commentary after. Each hexagram and trigram page carries an original essay in English, Chinese and Japanese (Traditional Chinese is converted). Edit `content/essays/*.txt`, then run `python3 scripts/gen_essays.py` to rebuild `src/essays.json`; `npm test` fails if it is stale. Of the 384 line pages per language, only the Japanese ones are indexed and in the sitemap (`INDEXED_LINE_LANGS` in `src/pages.ts`); the rest are `noindex`.

### Learn articles

Nine of the twelve Learn articles live in `src/learn_articles.ts`, in Chinese, English and Japanese; Traditional Chinese is converted from the Chinese. The markup is described at the top of the file. Counts shown in tables are computed from the line texts, and `tests/learn-articles.test.ts` checks the ones quoted in the prose. After editing the Chinese, look over the `/hant/` page: words such as 占得 or 刻钟 convert wrongly and need rephrasing.

## Home page

`/{lang}/` shows the year's hexagram, the current month's outlook, a hexagram of the day, a hexagram and line finder, and a few articles (`src/home.ts`, `public/home.js`). The hexagram of the day is the phrase cast with the Beijing date as the phrase, so `/{lang}/?seed=2027-01-01` shows how it was made. The casting app is on the same URL at `#cast`.

## Yearly almanac

`/{lang}/2027` gives one hexagram for the year and one for each month, with a page per month (`/{lang}/2027/01` to `/12`). The hexagrams come from the time cast at the winter solstice of 2026 and at each month's solar term (Beijing time); the notes are in `src/almanac_2027.ts`. The current month is worked out per request, so the home page and the overview move on without a deploy, and the home page drops the year and month sections once the year is over. `tests/almanac.test.ts` checks that every note matches the hexagram the engine casts. For a new year, look up the solar terms, cast them and write new notes; do not reuse the old ones. The URL year is fixed in `route()` in `src/pages.ts`, so keep the old year's pages when adding one.

Each entry also has an outlook (`OUTLOOK` in the same file): an overall tone and a tendency for work, money and love, based on Takashima's topic readings of that line. Keep it to tendencies: no promises of accuracy, no health claims, no investment advice. The website presents these as traditional readings for reference; the plugin, the MCP server and the expert packages still make no predictions of their own.
