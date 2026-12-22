# REIT and Alts Research

An interactive research database of REITs and alternative investment funds (private real estate, private credit and interval funds). It compares each fund's size, payout, debt and whether investors can get their money out, and **every number links back to the document it came from**.

Built by Sam Warren, a finance student at Michigan State University, with Claude (AI) writing the code. I designed what the tool does, chose the funds and measures, set the rules for how numbers are checked, and tested the results.

**Live version:** add the share link here

## What it does

- **Database:** search, filter and sort 11 funds. A summary at the top shows which funds are open for withdrawals, which are capping them, which are mostly closed and which trade on an exchange.
- **Fund summaries:** BREIT, SREIT and Ares Capital each get a one-page summary covering what happened this quarter, where the money is invested, how NAV is built up, and the questions investors are likely to ask. Each summary prints as a one-page PDF followed by its source log.
- **Click any number:** a panel explains what it means in plain English and links to the filing or page it came from.
- **What if:** sliders show how a change in cap rates, a wave of withdrawal requests or a jump in loan defaults would affect investors.
- **Compare:** up to four funds side by side.
- **AI features (on the live page only):** ask questions across all the funds, research and add a new fund from the web, and pull recent news for a fund.

## How the numbers are kept honest

The three detailed summaries are built by a script, `build.py`, that follows three rules:

1. **Every figure needs a source.** Each one records the document, the section and a phrase to search for. Figures without them are rejected.
2. **No typed-in numbers in the writing.** Sentences use placeholders like `{nav}`, and the script fills in the value. Any sentence with a number typed directly into it is rejected, so the text can't contain a figure that isn't sourced.
3. **Numbers that should agree are checked.** For example, monthly share buybacks have to add up to the quarterly total, and assets minus liabilities have to equal equity. If any check fails, the script stops and no page is made.

During testing, a check stopped the build on SREIT. The filing said 21% of payouts came from money raised from investors, but its own dollar figures work out to 21.7%. It was most likely rounding so the three shares total 100%, so the check now allows one point of difference and the page notes the gap.

In the live tool, AI answers follow the same idea: Claude has to refer to figures by name instead of typing numbers, and an answer containing a number with no source is blocked. Funds that Claude researches from the web keep only the figures it can tie to a page it actually read.

## Files

| File | What it is |
|---|---|
| `funds/breit.json`, `funds/sreit.json`, `funds/arcc.json` | Sourced figures and the writing for the three detailed summaries |
| `funds/database.json` | Shorter records for the other eight funds, each figure with a source link |
| `build.py` | Checks everything and builds the page |
| `template.html` | Page layout, styling and interactive features |
| `index.html` | The finished page. Open it in any web browser |

## Run it yourself

You need Python 3, with no extra packages. From inside the folder, run:

```
python3 build.py
```

This rebuilds `index.html`. Open it in a browser to use the database, filters, compare tool, source links and sliders. The AI features need the live page on Claude.

## Limits

- Figures are as of September 30, 2026 unless noted, so they need updating when new quarterly reports come out.
- BREIT and SREIT come from their SEC 10-Q filings. Ares Capital and the other eight funds also rely on earnings releases, fact sheets, news articles or other websites, and each figure's link shows which.
- Funds report some measures differently. Real estate funds usually state debt as a share of property value, while lenders state it against equity, so read comparisons with care.

## Disclaimer

An independent student project. It is not affiliated with or approved by any fund, and it is not investment advice.
