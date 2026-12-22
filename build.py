"""REIT and alts research: a searchable fund database plus checked one-page summaries.

Run:  python3 build.py
Reads every file in funds/, checks it, and writes index.html.

Three rules, in order:
  1. Every fact must say which document and section it came from.
  2. The written text may not contain digits. It uses {name} and this script
     fills in the number, so the writer cannot make one up.
  3. Numbers that should agree are checked. If any check fails, no page is made.
"""
import html, json, re, sys
from pathlib import Path
from urllib.parse import quote

HERE = Path(__file__).parent
ORDER = ["breit", "sreit", "arcc"]
esc = html.escape

# How a calculated number is written out
FORMATS = {
    "pct_abs": lambda v: f"{abs(v):.1%}",
    "pct0": lambda v: f"{v:.0%}",
    "pct1": lambda v: f"{v:.1%}",
    "int_pct": lambda v: f"{v:.0f}%",
    "k_bn": lambda v: f"${v / 1e6:.1f} billion",   # filing is in thousands
    "m_bn": lambda v: f"${v / 1e3:.1f} billion",   # filing is in millions
}


def math(expr, facts):
    """Work out something like 'affo/affo_py-1' using the facts."""
    return eval(expr, {"__builtins__": {}}, {k: f["num"] for k, f in facts.items() if "num" in f})


def load(key):
    fund = json.loads((HERE / "funds" / f"{key}.json").read_text())
    facts, problems = fund["facts"], []
    for k, f in facts.items():
        if "calc" in f:
            f["num"] = math(f["calc"], facts)
            f["show"] = FORMATS[f["fmt"]](f["num"])
        else:
            for need in ("show", "num", "find", "doc", "where"):
                if need not in f:
                    problems.append(f"{k}: missing {need}")
            if f.get("doc") not in fund["docs"]:
                problems.append(f"{k}: unknown document")

    # Rule 2: no typed-in numbers in the writing
    text = [fund["headline"], *fund["happened"], *fund["compare"].values()]
    text += [part for group in (fund["panels"], fund["asks"]) for pair in group for part in pair]
    for t in text:
        if re.search(r"\d", re.sub(r"\{\w+\}", "", t)):
            problems.append(f"typed-in number in: {t}")
        for name in re.findall(r"\{(\w+)\}", t):
            if name not in facts:
                problems.append(f"unknown fact {{{name}}} in: {t}")

    # Rule 3: numbers that should agree
    fund["results"] = []
    for name, left, right, allowed in fund["checks"]:
        a, b = math(left, facts), math(right, facts)
        ok = abs(a - b) <= allowed + 1e-9
        fund["results"].append(name)
        print(f"  {'ok  ' if ok else 'FAIL'} {name}: {a:,.4g} vs {b:,.4g}")
        if not ok:
            problems.append(f"check failed: {name}")
    return fund, problems


def num(fund, k):
    f = fund["facts"][k]
    return f'<button class="n" data-f="{fund["key"]}.{k}">{esc(f["show"])}</button>'


def fill(fund, text):
    return re.sub(r"\{(\w+)\}", lambda m: num(fund, m[1]), esc(text))


def link(fund, f):
    """Link that opens the filing and, in most browsers, jumps to the figure."""
    return fund["docs"][f["doc"]]["url"] + "#:~:text=" + quote(f["find"], safe="").replace("-", "%2D")


def readable(fund, expr):
    return re.sub(r"[a-z]\w*", lambda m: fund["facts"][m[0]]["show"], expr).replace("*", " × ").replace("/", " ÷ ").replace("+", " + ").replace("-", " − ")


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
        kind = ["own", "owe", "owe", "nav"][i]
        out += f'<div class="bar {kind}"><span>{esc(name)}</span><i><b style="margin-left:{start:.1f}%;width:{width:.1f}%"></b></i>{num(fund, k)}</div>'
    return out


def slider(i, label, lo, hi, step, val):
    return (f'<label for="{i}">{esc(label)}<output id="{i}-o"></output></label>'
            f'<input type="range" id="{i}" min="{lo}" max="{hi}" step="{step}" value="{val}">')


def whatif(fund):
    """The sliders. The page does the sums; this writes the labels and limits."""
    k, w, F = fund["key"], fund["whatif"], fund["facts"]
    out = f'''<div class="res"><div><span>NAV per share</span><strong id="{k}-ps"></strong></div><div><span>Change for investors</span><strong id="{k}-ch"></strong></div><div><span>{"Change in property value" if w["kind"] == "cap" else "Loss on the portfolio"}</span><strong id="{k}-dv"></strong></div></div>
  <div class="stack2"><span>Today</span><i id="{k}-b0"></i><span>After</span><i id="{k}-b1"></i></div><p class="note">Light is what lenders and others are owed. Solid is what investors have left.</p>'''
    if w["kind"] == "cap":
        c = round(F[w["cap"]]["num"] * 100, 1)
        left = (f'<h3>What if buyers pay less for property?</h3>'
                + slider(f"{k}-cap", "Cap rate", round(c - 1, 1), round(c + 2, 1), 0.1, c)
                + f'<p>It starts at {num(fund, w["cap"])}, the fund\'s own exit cap rate for {w["thing"]}. Slide right and the same rent is worth less.</p><button class="act" data-set="{k}-cap={round(c + .5, 1)}">Up half a point</button> <button class="act" data-set="{k}-cap={c}">Reset</button>'
                f'<p class="note">Simplified: rent stays the same, every directly owned property moves by the same percentage, and debt and other claims do not change.</p>')
        x = w["exit"]
        more = (f'<div class="exit"><div><h3>What if everyone wants out?</h3>' + slider(f"{k}-out", x["label"], 0, x["max"], x["step"], x["start"])
                + f'<p>{fill(fund, x["note"])}</p></div><div><p class="big" id="{k}-fill"></p><div class="meter"><b id="{k}-fb"></b></div><p id="{k}-ft"></p></div></div>')
    else:
        left = ('<h3>What if more loans go bad?</h3>' + slider(f"{k}-bad", "Share of portfolio that defaults", 0, 15, 0.5, 5)
                + slider(f"{k}-rec", "How much is recovered on those loans", 0, 100, 5, 50)
                + f'<p>The portfolio is {num(fund, w["value"])}. For scale, {num(fund, "na")} of it at cost is on non-accrual now.</p><button class="act" data-set="{k}-bad=10,{k}-rec=40">Harsh case</button> <button class="act" data-set="{k}-bad=0,{k}-rec=50">Reset</button>'
                '<p class="note">Simplified: losses land all at once, and the interest earned meanwhile is ignored.</p>')
        more = ""
    return f'<div class="part live" id="p-{k}-whatif"><h2>Change the assumptions</h2><p class="note">An illustration, not a forecast.</p><div class="wi"><div>{left}</div><div>{out}</div></div>{more}</div>'


def ask(fund):
    k = fund["key"]
    qs = "".join(f'<button class="q" data-q="{k}.{i}">{esc(q)}</button>' for i, (q, _) in enumerate(fund["asks"]))
    an = "".join(f'<template id="a-{k}-{i}">{fill(fund, a)}</template>' for i, (_, a) in enumerate(fund["asks"]))
    return f'''<div class="part live" id="p-{k}-ask"><h2>Ask about {esc(fund["short"])}</h2>
  <form data-k="{k}" hidden><label for="{k}-q">Your question</label><div><input id="{k}-q" maxlength="300" autocomplete="off" placeholder="Where does the payout come from?"><button class="act">Ask</button></div>
  <p class="note">Claude answers from this page's sourced figures only. An answer with a number that has no source is blocked.</p></form>
  <div class="qs">{qs}</div>{an}<div class="ans" id="{k}-ans" aria-live="polite"><p>Pick a question to see an answer. Click any number in it for the source.</p></div></div>'''


def sheet(fund):
    F, docs = fund["facts"], fund["docs"]
    keys = "".join(f'<div><dt>{esc(F[k]["label"])}</dt><dd>{num(fund, k)}</dd></div>' for k in fund["keys"])
    log = ""
    for k, f in F.items():
        if "calc" in f:
            src = f'Calculated: {esc(readable(fund, f["calc"]))}'
        else:
            src = f'<a href="{esc(link(fund, f))}" target="_blank" rel="noopener">{esc(docs[f["doc"]]["title"])}</a>, {esc(f["where"])}'
        log += f'<tr><td>{esc(f["label"])}</td><td><strong>{esc(f["show"])}</strong></td><td>{src}</td></tr>'
    return f'''
<section class="view" id="v-{fund["key"]}">
 <a class="back" href="#database">All funds</a><nav class="sub" aria-label="{esc(fund["short"])} sections">{"".join(f'<a href="#{fund["key"]}{h}">{t}</a>' for h, t in (("", "Summary"), ("-whatif", "What if"), ("-ask", "Ask"), ("-sources", "Sources")))}</nav>
 <article class="sheet part" id="p-{fund["key"]}">
  <header><p>{esc(fund["name"])}</p><h2>{esc(fund["headline"])}</h2>
   <small>{esc(fund["kind"])}. Figures as of {fund["asof"]} unless noted. Report filed {fund["filed"]}.</small></header>
  <dl>{keys}</dl>
  <div class="two">
   <div><h3>What happened this quarter</h3><ul>{"".join(f"<li>{fill(fund, t)}</li>" for t in fund["happened"])}</ul></div>
   <div><h3>From what it owns to what investors have</h3>{nav_bars(fund)}
    <h3>{esc(fund["mix_title"])}</h3><p class="note">{esc(fund["mix_note"])}</p>{bars(fund, fund["mix"])}</div>
  </div>
  <div class="three">{"".join(f"<div><h3>{esc(h)}</h3><p>{fill(fund, t)}</p></div>" for h, t in fund["panels"])}</div>
  <div class="asks"><h3>Questions investors are likely to ask</h3><ul>{"".join(f'<li><button class="q" data-q="{fund["key"]}.{i}">{esc(q)}</button></li>' for i, (q, _) in enumerate(fund["asks"]))}</ul></div>
  <footer>Independent student project by Sam Warren. Not affiliated with or approved by the fund, and not investment advice.</footer>
 </article>
 {whatif(fund)}{ask(fund)}
 <section class="log part" id="p-{fund["key"]}-sources"><h2>Source log</h2>
  <p>AI pulled these figures from the documents linked below. Open a source to confirm any of them. {len(F)} figures. {len(fund["results"])} cross-checks passed: {esc("; ".join(r[0].lower() + r[1:] for r in fund["results"]))}.</p>
  <table class="stack"><thead><tr><th>Figure</th><th>Value</th><th>Source</th></tr></thead><tbody>{log}</tbody></table></section>
</section>'''


TYPES = {"breit": ("Private REIT", "Diversified property", "Open", "Every request was met, but some properties were written down and AFFO fell."),
         "sreit": ("Private REIT", "Mostly apartments", "Mostly closed", "Only hardship and very small accounts can cash out, and AFFO has nearly vanished."),
         "arcc": ("Listed private credit", "Loans to mid-size companies", "Listed", "Core earnings fell just short of the dividend and non-accruals rose.")}


def database(funds):
    """One short record per fund, all in the same shape, for the searchable table."""
    out = []
    for f in funds:
        F, (typ, focus, status, note) = f["facts"], TYPES[f["key"]]
        g = lambda *ks, t="{}": [t.format(*(F[k]["show"] for k in ks)), link(f, F[ks[0]]) if "doc" in F[ks[0]] else link(f, F["nav"])]
        reit = f["key"] != "arcc"
        m = {"size": g("nav", t="{} NAV"), "navps": g("navps", t="{}, Class I" if reit else "{}"), "pay": g("rate", t="{} of NAV")}
        if reit:
            m |= {"lev": g("lev", t="{} leverage ratio"), "cover": g("cover", t="{} from operating cash flow, nine months")}
        else:
            m |= {"lev": g("lev", t="{} debt to equity"), "cover": g("core", "div", t="Core EPS of {} against a {} dividend"), "risk": g("na", t="Non-accruals {} at cost")}
        if f["key"] == "breit":
            m |= {"exit": g("rep_pct", "cap_q", t="All Q3 requests met, {} of NAV. Quarterly limit is {}"), "risk": g("imp", t="{} of impairments in Q3")}
        elif f["key"] == "sreit":
            m |= {"exit": g("cap", t="Only death, disability and very small accounts, up to {} a month for each group"), "risk": g("affo", "affo_py", t="AFFO of {}, from {} a year ago")}
        else:
            m["exit"] = ["Sell on Nasdaq at the market price", link(f, F["div"])]
        out.append({"id": f["key"], "deep": True, "name": f["name"], "ticker": f["short"] if reit else "ARCC", "type": typ, "focus": focus, "asof": f["asof"],
                    "status": status, "sizeB": F["nav"]["num"] / (1e6 if reit else 1e3), "payPct": round(F["rate"]["num"] * 100, 1), "note": note, "m": m})
    return out + json.loads((HERE / "funds" / "database.json").read_text())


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
            p = {"l": x["label"], "v": x["show"], "p": x["plain"]}
            if "calc" in x:
                p["c"] = readable(f, x["calc"])
            else:
                p |= {"d": f["docs"][x["doc"]]["title"], "w": x["where"], "s": x["find"], "u": link(f, x)}
            panel[f"{f['key']}.{k}"] = p
    page = (HERE / "template.html").read_text()
    page = page.replace("<!--VIEWS-->", "".join(sheet(f) for f in funds))
    page = page.replace("/*FACTS*/", json.dumps(panel, ensure_ascii=False).replace("<", "\\u003c"))
    models = {}
    for f in funds:
        n, w = (lambda k, f=f: f["facts"][k]["num"]), f["whatif"]
        unit = 1 if w["kind"] == "loss" else 1e3          # put everything in millions
        models[f["key"]] = {"name": f["name"], "kind": w["kind"], "v": n(w["value"]) / unit, "own": n("own") / unit,
                            "nav": n("nav") / unit, "ps": n("navps"), "cap": w.get("cap") and n(w["cap"]) * 100, "exit": w.get("exit")}
    page = page.replace("/*MODELS*/", json.dumps(models))
    page = page.replace("/*DB*/", json.dumps(database(funds), ensure_ascii=False).replace("<", "\\u003c"))
    (HERE / "index.html").write_text(page)
    print(f"Wrote index.html with {len(panel)} figures")


if __name__ == "__main__":
    main()
