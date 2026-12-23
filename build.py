"""REIT and alts research: a searchable fund database plus checked one-page summaries.

Run:  python3 build.py
Reads every file in funds/, checks it, and writes index.html and data.js.
The page itself is template.html (layout), style.css (look) and app.js (behavior).

Three rules, in order:
  1. Every fact must say which document and section it came from, and what kind
     of source that is (SEC filing, company release, news or other website).
     The number shown must also be the number used in the math, just rounded.
  2. The written text may not contain digits. It uses {name} and this script
     fills in the number, so the writer cannot make one up. That includes the
     explanations that open when a number is clicked.
  3. Numbers that should agree are checked. If any check fails, no page is made.
"""
import html, json, re, sys
from pathlib import Path
from urllib.parse import quote

HERE = Path(__file__).parent
ORDER = ["breit", "sreit", "jllipt", "areit", "bcred", "ocic", "cclfx", "arcc", "obdc", "pld", "o"]
KINDS = {"sec": "SEC filing", "company": "Company release", "news": "News", "site": "Other website"}
WORDS = {"million": 1e6, "billion": 1e9}
UNITS = {"thousands": 1e3, "millions": 1e6}   # how a filing's tables are stated
esc = html.escape

# How a calculated number is written out
FORMATS = {
    "pct_abs": lambda v: f"{abs(v):.1%}",
    "pct0": lambda v: f"{v:.0%}",
    "pct1": lambda v: f"{v:.1%}",
    "int_pct": lambda v: f"{v:.0f}%",
    "num_pct1": lambda v: f"{v:.1f}%",     # the number is already a percent, like 3.2
    "x2": lambda v: f"{v:.2f}x",
    "k_bn": lambda v: f"${v / 1e6:.1f} billion",   # filing is in thousands
    "m_bn": lambda v: f"${v / 1e3:.1f} billion",   # filing is in millions
}


def math(expr, facts):
    """Work out something like 'affo/affo_py-1' using the facts."""
    return eval(str(expr), {"__builtins__": {}}, {k: f["num"] for k, f in facts.items() if "num" in f})


def names(text):
    return re.findall(r"\{(\w+)\}", text)


def blank(x):
    return x is None or not str(x).strip()


def matches(f, doc):
    """Is the number on the page the one used in the math, just rounded?

    "$57.7 billion" is right for 57,742,125 when the document's tables are in thousands,
    and for 57.7 when the text itself says billions.
    """
    found = re.findall(r"-?\$?\d[\d,]*(?:\.\d+)?", f["show"])
    if not found:
        return f["num"] == 0          # a letter grade such as A- has no number to compare
    if len(found) > 1:
        return False
    digits = re.sub(r"[$,]", "", found[0])
    shown, room = float(digits), 0.5 * 10 ** -len(digits.partition(".")[2])   # room for rounding
    sizes = [1]                       # what one unit of the displayed number could be worth in the data
    word = next((w for w in WORDS if w in f["show"]), None)
    if word and "$" not in f["show"]:
        sizes.append(WORDS[word])     # counts, such as shares, are filed in full
    elif word and doc.get("units") in UNITS:
        sizes.append(WORDS[word] / UNITS[doc["units"]])
    elif "%" in f["show"]:
        sizes.append(0.01)            # 5% can be kept as 5 or as 0.05
    return any(abs(f["num"] / s - shown) <= room + 1e-9 for s in sizes)


def load(key):
    return check(json.loads((HERE / "funds" / f"{key}.json").read_text()))


def check(fund, quiet=False):
    """Apply the three rules to one fund. Returns the fund and a list of problems (empty means it passed)."""
    facts, problems = fund["facts"], []
    # Rule 1: every figure has a full source, and shows the number it holds
    for d, doc in fund["docs"].items():
        problems += [f"document {d}: missing {need}" for need in ("title", "url") if blank(doc.get(need))]
        if doc.get("kind") not in KINDS:
            problems.append(f"document {d}: kind must be one of {', '.join(KINDS)}")
        if doc.get("units", "thousands") not in UNITS:
            problems.append(f"document {d}: units must be one of {', '.join(UNITS)}")
    usable = True
    for k, f in facts.items():
        needs = ("label", "plain") if "calc" in f else ("label", "plain", "show", "num", "find", "doc", "where")
        missing = [need for need in needs if blank(f.get(need))]
        problems += [f"{k}: missing {need}" for need in missing]
        if "calc" in f:
            continue
        if "num" not in missing and type(f["num"]) not in (int, float):
            problems.append(f"{k}: num must be a plain number")
            missing.append("num")
        usable = usable and "num" not in missing
        if "|" in str(f.get("find")):
            problems.append(f"{k}: find must be text that appears in the document, not table cells joined with |")
        if f.get("doc") not in fund["docs"]:
            problems.append(f"{k}: unknown document")
        elif "num" not in missing and "show" not in missing and not matches(f, fund["docs"][f["doc"]]):
            problems.append(f"{k}: shows {f['show']} but the number used in the math is {f['num']}. "
                            "Fix whichever is wrong, or set the document's units if its tables are in thousands or millions")
    if not usable:
        return fund, problems         # the math below needs every number
    for f in facts.values():
        if "calc" in f:
            f["num"] = math(f["calc"], facts)
            f["show"] = FORMATS[f["fmt"]](f["num"])

    # Rule 2: no typed-in numbers in the writing
    row, wi = fund["row"], fund.get("whatif") or {}
    text = [fund["headline"], *fund["happened"], row["note"], *row["m"].values()]
    text += [part for group in (fund["panels"], fund["asks"]) for pair in group for part in pair]
    if wi.get("exit"):
        text.append(wi["exit"]["note"])
    text += fund.get("letter", []) + [part for pair in fund.get("talk", []) for part in pair]
    if row.get("req", {}).get("limtext"):
        text.append(row["req"]["limtext"])
    text += [f.get("plain") or "" for f in facts.values()]
    for t in text:
        if re.search(r"\d", re.sub(r"\{\w+\}", "", t).replace("10-Q", "")):   # the form's name is not a figure
            problems.append(f"typed-in number in: {t}")
        for name in names(t):
            if name not in facts:
                problems.append(f"unknown fact {{{name}}} in: {t}")
        for word, name in re.findall(r"\b(about|over|under) \{(\w+)\}", t, re.I):
            if name in facts and str(facts[name].get("show", "")).lower().startswith(("about", "over", "under")):
                problems.append(f"doubled word '{word}' before {{{name}}} in: {t}")

    # Rule 3: numbers that should agree
    fund["results"] = []
    for name, left, right, allowed in fund["checks"]:
        a, b = math(left, facts), math(right, facts)
        ok = abs(a - b) <= allowed + 1e-9
        fund["results"].append(name)
        if not quiet:
            print(f"  {'ok  ' if ok else 'FAIL'} {name}: {a:,.4g} vs {b:,.4g}")
        if not ok:
            problems.append(f"check failed: {name}")
    return fund, problems


def kind(fund, k):
    """What kind of source a fact rests on. A calculation takes the weakest of its inputs."""
    f = fund["facts"][k]
    if "doc" in f:
        return fund["docs"][f["doc"]]["kind"]
    used = [kind(fund, n) for n in re.findall(r"[a-z]\w*", f["calc"]) if n in fund["facts"]]
    order = list(KINDS)
    return max(used, key=order.index) if used else "sec"


def num(fund, k):
    f = fund["facts"][k]
    return f'<button class="n" data-f="{fund["key"]}.{k}">{esc(f["show"])}</button>'


def fill(fund, text):
    return re.sub(r"\{(\w+)\}", lambda m: num(fund, m[1]), esc(text))


def plain(fund, text):
    return re.sub(r"\{(\w+)\}", lambda m: fund["facts"][m[1]]["show"], text)


def exact(f):
    """Is the search phrase specific enough to jump to?

    A browser jumps to the first match, so "67" or "Other" would land somewhere random.
    "first": true in the fund file means someone looked, and the first match is the right one.
    """
    if "first" in f:
        return f["first"]
    t = f["find"]
    long_number = any(len(re.sub(r"\D", "", n)) >= 4 for n in re.findall(r"\d[\d,.]*", t))
    return long_number or bool(re.search(r"\d (million|billion)", t)) or len(re.findall(r"[A-Za-z]{2,}", t)) >= 3


def link(fund, f):
    """Link that opens the filing and, in most browsers, jumps to the figure."""
    if not exact(f):
        return fund["docs"][f["doc"]]["url"]     # better to open at the top than jump to the wrong place
    return fund["docs"][f["doc"]]["url"] + "#:~:text=" + quote(f["find"], safe="").replace("-", "%2D")


def source_of(fund, k):
    """The first filed fact behind k, for a link."""
    f = fund["facts"][k]
    if "doc" in f:
        return k
    for n in re.findall(r"[a-z]\w*", f["calc"]):
        if n in fund["facts"]:
            return source_of(fund, n)
    return k


def readable(fund, expr):
    return re.sub(r"[a-z]\w*", lambda m: fund["facts"][m[0]]["show"], expr).replace("*", " × ").replace("/", " ÷ ").replace("+", " + ").replace("-", " − ")


def badge(k):
    return f'<span class="src {k}">{KINDS[k]}</span>'


def bars(fund, rows):
    top = max(fund["facts"][k]["num"] for _, k in rows)
    return "".join(
        f'<div class="bar"><span>{esc(name)}</span><i><b style="width:{100 * fund["facts"][k]["num"] / top:.1f}%"></b></i>{num(fund, k)}</div>'
        for name, k in rows)


def nav_bars(fund):
    """Owned on top, then each claim taken away, ending with the investors' slice."""
    total, left, out = fund["facts"][fund["build"][0][1]]["num"], 0, ""
    for i, (name, k) in enumerate(fund["build"]):
        v = fund["facts"][k]["num"]
        width = 100 * v / total
        start = 0 if i in (0, 3) else left - width
        left = 100 if i == 0 else start
        cls = ["own", "owe", "owe", "nav"][i]
        out += f'<div class="bar {cls}"><span>{esc(name)}</span><i><b style="margin-left:{start:.1f}%;width:{width:.1f}%"></b></i>{num(fund, k)}</div>'
    return out


def slider(i, label, lo, hi, step, val):
    return (f'<label for="{i}">{esc(label)}<output id="{i}-o"></output></label>'
            f'<input type="range" id="{i}" min="{lo}" max="{hi}" step="{step}" value="{val}">')


def whatif(fund):
    """The sliders. The page does the sums; this writes the labels and limits."""
    k, w, F = fund["key"], fund.get("whatif"), fund["facts"]
    if not w:
        return ""
    blocks = ""
    if w.get("cap") or w.get("loss"):
        own = w.get("own")
        out = f'''<div class="res"><div><span>NAV per share</span><strong id="{k}-ps"></strong></div><div><span>Change for investors</span><strong id="{k}-ch"></strong></div><div><span>{"Change in property value" if w.get("cap") else "Loss on the portfolio"}</span><strong id="{k}-dv"></strong></div></div>'''
        if own:
            out += f'''<div class="stack2"><span>Today</span><i id="{k}-b0"></i><span>After</span><i id="{k}-b1"></i></div><p class="note">Light is what lenders and others are owed. Solid is what investors have left.</p>'''
        if w.get("cap"):
            c = round(F[w["cap"]["fact"]]["num"] * 100, 1)
            left = (f'<h3>What if buyers pay less for property?</h3>'
                    + slider(f"{k}-cap", "Cap rate", round(c - 1, 1), round(c + 2, 1), 0.1, c)
                    + f'<p>It starts at {num(fund, w["cap"]["fact"])}, the fund\'s own exit cap rate for {esc(w["cap"]["thing"])}. Slide right and the same rent is worth less.</p><button class="act" data-set="{k}-cap={round(c + .5, 1)}">Up half a point</button> <button class="act" data-set="{k}-cap={c}">Reset</button>'
                    f'<p class="note">Simplified: rent stays the same, every directly owned property moves by the same percentage, and debt and other claims do not change.</p>')
        else:
            na = w["loss"].get("na")
            scale = f' For scale, {num(fund, na)} of it at cost is on non-accrual now.' if na else ""
            left = ('<h3>What if more loans go bad?</h3>' + slider(f"{k}-bad", "Share of portfolio that defaults", 0, 15, 0.5, 5)
                    + slider(f"{k}-rec", "How much is recovered on those loans", 0, 100, 5, 50)
                    + f'<p>The portfolio is {num(fund, w["value"])}.{scale}</p><button class="act" data-set="{k}-bad=10,{k}-rec=40">Harsh case</button> <button class="act" data-set="{k}-bad=0,{k}-rec=50">Reset</button>'
                    '<p class="note">Simplified: losses land all at once, and the interest earned meanwhile is ignored.</p>')
        blocks += f'<div class="wi"><div>{left}</div><div>{out}</div></div>'
    if w.get("exit"):
        x = w["exit"]
        blocks += (f'<div class="exit"><div><h3>What if more investors want out?</h3>' + slider(f"{k}-out", x["label"], 0, x["max"], x["step"], x["start"])
                   + f'<p>{fill(fund, x["note"])}</p></div><div><p class="big" id="{k}-fill"></p><div class="meter"><b id="{k}-fb"></b></div><p id="{k}-ft"></p></div></div>')
    return f'<div class="part live" id="p-{k}-whatif"><h2>Change the assumptions</h2><p class="note">An illustration, not a forecast.</p>{blocks}</div>'


def letter(fund):
    """A draft quarterly letter to shareholders, written from the sourced figures only."""
    k = fund["key"]
    paras = "".join(f"<p>{fill(fund, t)}</p>" for t in fund["letter"])
    return f'''<div class="part live" id="p-{k}-letter"><h2>Draft quarterly letter</h2>
  <p class="note">Practice draft written by Claude for this student project, from the figures in the source log. Not written, reviewed or approved by {esc(fund["name"])}.</p>
  <article class="letter" id="{k}-lt"><header><strong>{esc(fund["name"])}</strong><span>Quarterly update, period ended {fund["asof"]}</span></header>
   <p>Dear shareholders,</p>{paras}
   <p>Every figure in this letter links to its source. Thank you for your continued investment.</p>
   <footer>Draft for practice only. Not investment advice.</footer></article>
  <button class="act ghost" data-copy="{k}-lt">Copy letter text</button> <span class="note" id="{k}-lt-m" aria-live="polite"></span></div>'''


def advisor(fund):
    """How a wholesaler would explain the fund to a financial advisor."""
    k = fund["key"]
    cards = "".join(f'<div><h3>{esc(h)}</h3><p>{fill(fund, t)}</p></div>' for h, t in fund["talk"])
    return f'''<div class="part live" id="p-{k}-advisor"><h2>Advisor talking points</h2>
  <p class="note">How someone in a wholesale or investor relations role might explain {esc(fund["short"])} to a financial advisor. Practice material, not a recommendation.</p>
  <div class="talk">{cards}</div></div>'''


def ask(fund):
    k = fund["key"]
    qs = "".join(f'<button class="q" data-q="{k}.{i}">{esc(q)}</button>' for i, (q, _) in enumerate(fund["asks"]))
    an = "".join(f'<template id="a-{k}-{i}">{fill(fund, a)}</template>' for i, (_, a) in enumerate(fund["asks"]))
    return f'''<div class="part live" id="p-{k}-ask"><h2>Ask about {esc(fund["short"])}</h2>
  <form data-k="{k}" hidden><label for="{k}-q">Your question</label><div><input id="{k}-q" maxlength="300" autocomplete="off" placeholder="Where does the payout come from?"><button class="act">Ask</button></div>
  <p class="note">Claude answers from this page's sourced figures only. An answer with a number that has no source is blocked.</p></form>
  <div class="qs">{qs}</div>{an}<div class="ans" id="{k}-ans" aria-live="polite"><p>Pick a question to see an answer. Click any number in it for the source.</p></div></div>'''


def tally(fund):
    filed = [kind(fund, k) for k, f in fund["facts"].items() if "doc" in f]
    return filed.count("sec"), len(filed)


def sheet(fund):
    F, docs, k = fund["facts"], fund["docs"], fund["key"]
    keys = "".join(f'<div><dt>{esc(F[n]["label"])}</dt><dd>{num(fund, n)}</dd></div>' for n in fund["keys"])
    log = ""
    for n, f in F.items():
        if "calc" in f:
            src = f'Calculated: {esc(readable(fund, f["calc"]))}'
        else:
            src = f'<a href="{esc(link(fund, f))}" target="_blank" rel="noopener">{esc(docs[f["doc"]]["title"])}</a>, {esc(f["where"])}'
        log += f'<tr><td>{esc(f["label"])}</td><td><strong>{esc(f["show"])}</strong></td><td>{badge(kind(fund, n))}</td><td>{src}</td></tr>'
    right = ""
    if fund.get("build"):
        right += f'<h3>From what it owns to what investors have</h3>{nav_bars(fund)}'
    if fund.get("mix"):
        right += f'<h3>{esc(fund["mix_title"])}</h3><p class="note">{esc(fund["mix_note"])}</p>{bars(fund, fund["mix"])}'
    if not right:
        right = f'<h3>In short</h3><p class="lede2">{esc(fund["row"]["note"])}</p>'
    sec, total = tally(fund)
    tabs = [("", "Summary"), ("-letter", "Letter"), ("-advisor", "Advisor")] + ([("-whatif", "What if")] if fund.get("whatif") else []) + [("-ask", "Ask"), ("-sources", "Sources")]
    checks = (f'{len(fund["results"])} cross-checks passed: {esc("; ".join(r[0].lower() + r[1:] for r in fund["results"]))}.'
              if fund["results"] else "This filing has too few overlapping numbers for a cross-check, so open the sources to confirm.")
    return f'''
<section class="view" id="v-{k}">
 <a class="back" href="#database">All funds</a><nav class="sub" aria-label="{esc(fund["short"])} sections">{"".join(f'<a href="#{k}{h}">{t}</a>' for h, t in tabs)}</nav>
 <article class="sheet part" id="p-{k}">
  <header><p>{esc(fund["name"])} <span class="tag {"bad" if fund["row"]["status"] in ("Capped", "Mostly closed") else ""}">{esc(fund["row"]["status"])}</span></p><h2>{esc(fund["headline"])}</h2>
   <small>{esc(fund["kind"])}. Figures as of {fund["asof"]} unless noted. {sec} of {total} figures from SEC filings.</small></header>
  <dl>{keys}</dl>
  <div class="two">
   <div><h3>What happened this quarter</h3><ul>{"".join(f"<li>{fill(fund, t)}</li>" for t in fund["happened"])}</ul></div>
   <div>{right}</div>
  </div>
  <div class="three">{"".join(f"<div><h3>{esc(h)}</h3><p>{fill(fund, t)}</p></div>" for h, t in fund["panels"])}</div>
  <div class="asks"><h3>Questions investors are likely to ask</h3><ul>{"".join(f'<li><button class="q" data-q="{k}.{i}">{esc(q)}</button></li>' for i, (q, _) in enumerate(fund["asks"]))}</ul></div>
  <footer>Independent student project by Sam Warren. Not affiliated with or approved by the fund, and not investment advice.</footer>
 </article>
 {letter(fund)}{advisor(fund)}{whatif(fund)}{ask(fund)}
 <section class="log part" id="p-{k}-sources"><h2>Source log</h2>
  <p>AI pulled these figures from the documents linked below, and each one is labeled by the kind of source behind it. Open a source to confirm any of them. {len(F)} figures, {sec} of {total} filed figures from SEC filings. {checks}</p>
  <table class="stack"><thead><tr><th>Figure</th><th>Value</th><th>Source type</th><th>Source</th></tr></thead><tbody>{log}</tbody></table></section>
</section>'''


def database(funds):
    """One short record per fund, all in the same shape, for the searchable table and the chart."""
    out = []
    for f in funds:
        r, F = f["row"], f["facts"]
        m = {}
        for field, t in r["m"].items():
            ns = names(t)
            first = source_of(f, ns[0] if ns else f["keys"][0])
            m[field] = [plain(f, t), link(f, F[first]), f'{f["key"]}.{ns[0] if ns else first}']
        sec, total = tally(f)
        rec = {"id": f["key"], "deep": True, "name": f["name"], "ticker": r["ticker"], "type": r["type"], "focus": r["focus"],
               "asof": f["asof"], "status": r["status"], "note": r["note"], "m": m, "sec": [sec, total],
               "sizeB": round(math(r["size"], F), 2) if r.get("size") else None,
               "payPct": round(math(r["pay"], F), 1) if r.get("pay") else None}
        if r.get("req"):
            q = r["req"]
            rec["req"] = {"v": math(q["v"], F), "lim": math(q["lim"], F) if q.get("lim") else None,
                          "f": f'{f["key"]}.{q["fact"]}', "show": F[q["fact"]]["show"],
                          "limtext": plain(f, q["limtext"]) if q.get("limtext") else None}
        out.append(rec)
    return out


def main():
    funds, problems = [], []
    for key in ORDER:
        print(key)
        fund, bad = load(key)
        funds.append(fund)
        problems += [f"{key}: {b}" for b in bad]
    if problems:
        sys.exit("Stopped, no page written:\n" + "\n".join(problems))
    panel = {}
    for f in funds:
        for k, x in f["facts"].items():
            p = {"l": x["label"], "v": x["show"], "p": plain(f, x["plain"]), "k": KINDS[kind(f, k)]}
            if "calc" in x:
                p["c"] = readable(f, x["calc"])
            else:
                p |= {"d": f["docs"][x["doc"]]["title"], "w": x["where"], "s": x["find"], "u": link(f, x)}
                if not exact(x):
                    p["top"] = True
            panel[f"{f['key']}.{k}"] = p
    models = {}
    for f in funds:
        w, n = f.get("whatif") or {}, (lambda k, f=f: f["facts"][k]["num"])
        mdl = {"name": f["name"], "first": f["keys"][0]}
        if w.get("cap") or w.get("loss"):
            u = w["unit"]
            mdl |= {"v": n(w["value"]) / u, "nav": n("nav") / u, "ps": n("navps"), "own": n(w["own"]) / u if w.get("own") else None,
                    "cap": n(w["cap"]["fact"]) * 100 if w.get("cap") else None, "loss": bool(w.get("loss"))}
        if w.get("exit"):
            mdl["exit"] = {k: w["exit"][k] for k in ("cap", "unit")}
        models[f["key"]] = mdl
    # index.html holds the page text; data.js holds the figures that app.js reads.
    page = (HERE / "template.html").read_text().replace("<!--VIEWS-->", "".join(sheet(f) for f in funds))
    (HERE / "index.html").write_text(page)
    data = {"facts": panel, "models": models, "funds": database(funds)}
    (HERE / "data.js").write_text("// Written by build.py. Do not edit by hand: change the files in funds/ and run python3 build.py.\n"
                                  "const DATA = " + json.dumps(data, ensure_ascii=False, indent=0).replace("<", "\\u003c") + ";\n")
    print(f"Wrote index.html with {len(funds)} funds and {len(panel)} figures")


if __name__ == "__main__":
    main()
