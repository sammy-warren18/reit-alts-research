# REIT and Alts Research

An interactive research database of REITs and alternative investment funds (private real estate, private credit and interval funds). It compares each fund's size, payout, debt and whether investors can get their money out, and **every number links back to the document it came from**.

Built by Sam Warren, a finance student at Michigan State University, with Claude (AI) writing the code. I designed what the tool does, chose the funds and measures, set the rules for how numbers are checked, and tested the results.

**Live demo:** https://sammy-warren18.github.io/reit-alts-research/ (the AI features need the Claude version, so they are hidden here)

## What it does

- **Withdrawal chart:** the first screen shows how much of each private fund investors asked to withdraw last quarter, against the fund's limit.
- **Database:** search, filter and sort 11 funds: private REITs (BREIT, SREIT, JLLIPT, AREIT), private credit funds (BCRED, OCIC, Cliffwater's CCLFX), listed lenders (Ares Capital, Blue Owl Capital) and listed REITs (Prologis, Realty Income).
- **Fund summaries:** every fund gets a one-page summary covering what happened this quarter, where the money is invested, whether investors can get out, whether the payout is covered, and the questions investors are likely to ask. Each summary prints as a one-page PDF followed by its source log.
- **Click any number:** a panel explains what it means in plain English, labels the kind of source (SEC filing, company release, news or other website), and links to the exact document. When the search phrase is specific enough, the link jumps to the figure. When it is too short to be reliable, the panel names the section to look in instead.
- **Draft investor letter:** each fund has a one-page draft quarterly letter to shareholders, the kind an investor relations team writes. It follows the same rules as everything else: no typed-in numbers, every figure linked to its source.
- **Advisor talking points:** how someone in a wholesale or investor relations role might explain each fund to a financial advisor, including the risk to mention every time and how to answer "can my client get out?"
- **What if:** sliders show how a change in cap rates, a wave of withdrawal requests or a jump in loan defaults would affect investors.
- **Compare:** up to four funds side by side.
- **AI features and private notes (Claude version only):** ask questions across all the funds, research and add a new fund from the web, pull recent news for a fund, and save notes only you can see.

## How the numbers are kept honest

Every summary is built by a script, `build.py`, that follows three rules:

1. **Every figure needs a source.** Each one records the document, the section, a phrase to search for, and the kind of source. Figures without them, or with any of them left blank, are rejected. The number shown must also be the number used in the math, just rounded, so a typo in either one stops the build. Most figures come straight from SEC filings, and each fund page says how many.
2. **No typed-in numbers in the writing.** Sentences use placeholders like `{nav}`, and the script fills in the value. Any sentence with a number typed directly into it is rejected, so the text can't contain a figure that isn't sourced. This includes the explanation that opens when you click a number.
3. **Numbers that should agree are checked.** For example, monthly share buybacks have to add up to the quarterly total, and assets minus liabilities have to equal equity. If any check fails, the script stops and no page is made.

During testing, a check stopped the build on SREIT. The filing said 21% of payouts came from money raised from investors, but its own dollar figures work out to 21.7%. It was most likely rounding so the three shares total 100%, so the check now allows one point of difference and the page notes the gap.

In the Claude version, AI answers follow the same idea: Claude has to refer to figures by name instead of typing numbers, and an answer containing a number with no source is blocked. Funds that Claude researches from the web keep only the figures it can tie to a page it actually read.

## Files

| File | What it is |
|---|---|
| `funds/*.json` | One file per fund: its sourced figures, cross-checks, and the writing for its summary |
| `build.py` | Checks every fund against the three rules and builds the page. Stops if anything fails |
| `template.html` | Page layout |
| `style.css` | Page look, in light and dark mode |
| `app.js` | Page behavior: source panel, chart, filters, compare, sliders and the AI features |
| `data.js` | The figures the page reads. Written by `build.py`, never edited by hand |
| `index.html` | The finished page. Open it in any web browser |
| `tests/test_build.py` | Automatic tests that prove the rules catch mistakes |

## Run it yourself

You need Python 3, with no extra packages. From inside the folder:

```
python3 build.py          # check every fund and rebuild the page
python3 -m unittest       # run the automatic tests
```

Then open `index.html` in a browser to use the database, chart, filters, compare tool, source links and sliders. The AI features and saved notes need the Claude version, so they stay hidden here.

The tests don't just confirm that today's data passes. They deliberately break things, typing a number into a sentence, deleting a source, changing a displayed figure, making monthly figures stop adding up, and confirm the build catches each one.

## Limits

- Figures are as of September 30, 2026 unless noted, so they need updating when new quarterly reports come out.
- Most figures come from SEC filings (10-Qs, 8-Ks and fund reports). A few come from company releases, news reports or other websites when no filing had them, such as BCRED's and Cliffwater's withdrawal requests, and each one is labeled.
- Funds report some measures differently. Real estate funds usually state debt as a share of property value, while lenders state it against equity, so read comparisons with care.

## Disclaimer

An independent student project. It is not affiliated with or approved by any fund, and it is not investment advice.
