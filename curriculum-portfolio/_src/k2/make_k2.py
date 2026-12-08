"""Render the WS13 readers and their decodability audit to partials.
Usage (from the repo root): python3 -I curriculum-portfolio/_src/k2/make_k2.py"""
import html, os, sys
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, here)
from decodable import audit
parts = os.path.join(here, "..", "partials")
rows = []
for name, lesson in (("kite", "Lesson 3: a_e and i_e"), ("mole", "Lesson 5: all four patterns")):
    path = os.path.join(here, f"reader-{name}.txt")
    lines = open(path).read().strip().split("\n")
    title, paras = lines[0], [l for l in lines[1:] if l.strip()]
    r = audit(path)
    out = f'<div class="c-passage c-reader"><h3>{html.escape(title)}</h3><p class="byline">Original decodable text by Barbara Zá Franks, Ed.D. · {r["words"]} words · for {html.escape(lesson)}</p>'
    out += "".join(f"<p>{html.escape(p)}</p>" for p in paras) + "</div>"
    open(os.path.join(parts, f"reader-{name}.html"), "w").write(out)
    c = r["counts"]
    rows.append(f'<tr><th scope="row">{html.escape(title)}</th><td>{r["words"]}</td><td>{c.get("silent-e",0)}: {", ".join(r["silent_e_words"])}</td><td>{c.get("closed",0)}</td><td>{c.get("irregular",0)}: {", ".join(r["irregular_used"])}</td><td>{r["decodable_pct"]}%' + (f' (not decodable: {", ".join(r["not_decodable"])})' if r["not_decodable"] else "") + "</td></tr>")
    print(name, r["words"], r["decodable_pct"], r["not_decodable"])
tbl = ('<div class="table-scroll"><table class="c-table"><thead><tr><th scope="col">Reader</th><th scope="col">Words</th><th scope="col">Silent-e words (tokens: types)</th><th scope="col">Short-vowel closed words</th><th scope="col">Taught high-frequency words (tokens: types)</th><th scope="col">Decodable at this point</th></tr></thead><tbody>'
       + "".join(rows) + "</tbody></table></div>")
open(os.path.join(parts, "audit-k2.html"), "w").write(tbl)
