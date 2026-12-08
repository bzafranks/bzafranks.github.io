"""Decodability audit for the WS13 readers.
Usage: python3 -I decodable.py reader.txt [reader2.txt ...]
A word counts as decodable if every part matches a pattern taught by that
lesson in the WS13 scope (see SCOPE below), or it is on the irregular
high-frequency list taught so far. Prints a JSON report per reader."""
import re, sys, json

V = "aeiou"
CONS = "bcdfghjklmnpqrstvwxyz"
DIGRAPHS = ["sh", "ch", "th", "wh", "ck", "ng", "qu"]
# Patterns taught before the module (prerequisites) and in it.
PREREQ = "closed syllable (CVC, CCVC, CVCC) with short vowels; digraphs sh ch th wh ck ng qu; double ff ll ss zz; -s and -es endings"
IRREGULAR = {"the", "a", "to", "was", "said", "of", "i", "he", "she", "we", "me", "you", "are", "do", "go", "come", "one", "too", "they", "his", "is", "has", "as"}

def onset_ok(s):
    # consonants, digraphs and blends before a vowel
    s2 = s
    for d in DIGRAPHS: s2 = s2.replace(d, "1")
    return all(c in CONS + "1" for c in s2) and len(s2) <= 3

def coda_ok(s):
    s2 = s
    for d in DIGRAPHS + ["ff", "ll", "ss", "zz"]: s2 = s2.replace(d, "1")
    return all(c in CONS + "1" for c in s2) and len(s2) <= 2

def classify(w):
    w = w.lower()
    if w in IRREGULAR: return "irregular"
    base = w
    for suf in ("es", "s"):
        if base.endswith(suf) and len(base) > 3 and classify_base(base[:-len(suf)]): return classify_base(base[:-len(suf)]) + "+s"
    return classify_base(base)

def classify_base(w):
    m = re.fullmatch(rf"((?:qu|[{CONS}])*)([{V}])([{CONS}])e", w)
    if m and onset_ok(m.group(1)): return "silent-e " + m.group(2) + "_e"
    m = re.fullmatch(rf"((?:qu|[{CONS}])*)([{V}])([{CONS}]*)", w)
    if m and onset_ok(m.group(1)) and coda_ok(m.group(3)) and (m.group(3) or len(w) <= 2): return "closed"
    return None

def audit(path):
    lines = open(path).read().strip().split("\n")
    title, body = lines[0], " ".join(lines[1:])
    words = re.findall(r"[A-Za-z]+", body)
    report = {"title": title, "words": len(words), "counts": {}, "not_decodable": []}
    for w in words:
        c = classify(w)
        if c is None: report["not_decodable"].append(w); continue
        k = "silent-e" if c.startswith("silent-e") else c.replace("+s", "")
        report["counts"][k] = report["counts"].get(k, 0) + 1
    report["silent_e_words"] = sorted({w.lower() for w in words if (classify(w) or "").startswith("silent-e")})
    report["irregular_used"] = sorted({w.lower() for w in words if classify(w) == "irregular"})
    report["decodable_pct"] = round(100 * (len(words) - len(report["not_decodable"])) / len(words), 1)
    return report

if __name__ == "__main__":
    print(json.dumps([audit(p) for p in sys.argv[1:]], indent=1))
