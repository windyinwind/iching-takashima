#!/usr/bin/env python3
"""Build src/essays.json from content/essays/*.txt (the source to edit).

Format: "@<hexagram number or trigram slug>|<en|zh|ja>|<title>", then one paragraph per line. [[n]] links hexagram n.

    python3 service/scripts/gen_essays.py           # write
    python3 service/scripts/gen_essays.py --check   # fail if the JSON is stale
"""
import json
import re
import sys
from pathlib import Path

SERVICE = Path(__file__).resolve().parents[1]
OUT = SERVICE / "src/essays.json"



def curl(t, lang):
    """Typographic quotes, so the source files can be typed with plain ones."""
    if t.count('"') % 2:
        sys.exit(f"unbalanced quotes: {t[:60]}")
    open_ = [False]

    def flip(_):
        open_[0] = not open_[0]
        return "“" if open_[0] else "”"

    t = re.sub('"', flip, t)
    return t.replace("'", "’") if lang == "en" else t


essays, cur = {}, None
for f in sorted((SERVICE / "content/essays").glob("*.txt")):
    for i, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
        line = line.strip()
        if not line:
            continue
        m = re.fullmatch(r"@(\d+|[a-z]+)\|(en|zh|ja)\|(.+)", line)
        if m:
            n, lang, title = m.groups()
            slot = essays.setdefault(n, {})
            if lang in slot:
                sys.exit(f"{f.name}:{i}: duplicate essay {n} {lang}")
            cur = slot[lang] = {"title": curl(title, lang), "body": []}
        elif cur is None:
            sys.exit(f"{f.name}:{i}: text before the first heading")
        else:
            cur["body"].append(curl(line, lang))

TRIGRAMS = ["qian", "dui", "li", "zhen", "xun", "kan", "gen", "kun"]
if extra := set(essays) - {str(n) for n in range(1, 65)} - set(TRIGRAMS):
    sys.exit(f"unknown essay key: {sorted(extra)}")
for n in [*range(1, 65), *TRIGRAMS]:
    for lang in ("en", "zh", "ja"):
        if not essays.get(str(n), {}).get(lang, {}).get("body"):
            sys.exit(f"missing essay: {n} {lang}")

text = json.dumps(essays, ensure_ascii=False, indent=0) + "\n"
if "--check" in sys.argv:
    if not OUT.exists() or OUT.read_text(encoding="utf-8") != text:
        sys.exit("src/essays.json is stale: run python3 service/scripts/gen_essays.py")
else:
    OUT.write_text(text, encoding="utf-8")
    print(f"wrote {OUT.name}: {sum(len(v) for v in essays.values())} essays")
