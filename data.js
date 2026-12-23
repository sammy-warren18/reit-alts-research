// Written by build.py. Do not edit by hand: change the files in funds/ and run python3 build.py.
const DATA = {
"facts": {
"breit.nav": {
"l": "Net asset value",
"v": "$57.7 billion",
"p": "What the fund owns minus what it owes. This is the investors' slice.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Components of NAV table",
"s": "57,742,125",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=57%2C742%2C125"
},
"breit.navps": {
"l": "NAV per share, Class I",
"v": "$14.65",
"p": "NAV divided by shares. BREIT has no stock price, so this is the price investors buy and sell at.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "NAV per share by class table",
"s": "14.6488",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=14.6488"
},
"breit.ytd": {
"l": "Total return this year, Class I",
"v": "7.3%",
"p": "Change in NAV per share plus distributions paid, January through September, before any upfront sales commission.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Q3 2026 Highlights",
"s": "7.3%",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm",
"top": true
},
"breit.itd": {
"l": "Annualized return since inception, Class I",
"v": "9.3%",
"p": "The average yearly return since the fund began, before any upfront sales commission.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Q3 2026 Highlights",
"s": "9.3%",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm",
"top": true
},
"breit.rate": {
"l": "Average annualized distribution rate, Q3, Class I",
"v": "4.6%",
"p": "A year of payouts as a share of NAV. Think of it as the fund's yield.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Q3 2026 Highlights",
"s": "4.6%",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm",
"top": true
},
"breit.lev": {
"l": "Leverage ratio",
"v": "43%",
"p": "How much of the portfolio is paid for with borrowed money. Higher means gains and losses both hit investors harder.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Liquidity and Capital Resources",
"s": "moderately leveraged",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm",
"top": true
},
"breit.liq": {
"l": "Available liquidity, November 5, 2026",
"v": "$8.4 billion",
"p": "Cash plus credit lines the fund can draw right away. This is what pays investors who leave.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Liquidity and Capital Resources",
"s": "$8.4 billion",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=%248.4%20billion"
},
"breit.imp": {
"l": "Impairments in Q3",
"v": "$496.7 million",
"p": "An accounting write-down when a property is no longer expected to earn back its book value.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Statement of Operations",
"s": "496,681",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=496%2C681"
},
"breit.imp_cf": {
"l": "Impairments from lower cash flow assumptions",
"v": "$453.7 million",
"p": "The part written down because the fund changed its forecast of the cash these properties will produce.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Results of Operations, Impairment of Investments in Real Estate",
"s": "$453.7 million",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=%24453.7%20million"
},
"breit.imp_hfs": {
"l": "Impairments on properties held for sale",
"v": "$43.0 million",
"p": "The part written down because the expected sale price, after costs, was below book value.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Results of Operations, Impairment of Investments in Real Estate",
"s": "$43.0 million",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=%2443.0%20million"
},
"breit.loss": {
"l": "Net loss to stockholders, Q3",
"v": "$160.9 million",
"p": "The accounting loss after depreciation and write-downs. Real estate funds often show one even while collecting cash.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Statement of Operations",
"s": "160,890",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=160%2C890"
},
"breit.qts": {
"l": "Invested in QTS data center projects, Q3",
"v": "$3.4 billion",
"p": "New money, at BREIT's share, put into data centers being built by QTS. The filing says they are fully leased in advance.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Q3 2026 Highlights",
"s": "$3.4 billion",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=%243.4%20billion"
},
"breit.affo": {
"l": "AFFO, Q3 2026",
"v": "$232.5 million",
"p": "Adjusted funds from operations: a cash-style profit that removes depreciation, write-downs and other one-offs.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "FFO, AFFO and FAD reconciliation",
"s": "232,544",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=232%2C544"
},
"breit.affo_py": {
"l": "AFFO, Q3 2025",
"v": "$279.4 million",
"p": "The same cash-style profit a year earlier.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "FFO, AFFO and FAD reconciliation",
"s": "279,377",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=279%2C377"
},
"breit.affo_chg": {
"l": "Change in AFFO from a year ago",
"v": "16.8%",
"p": "How much cash-style profit fell compared with the same quarter last year.",
"k": "SEC filing",
"c": "$232.5 million ÷ $279.4 million − 1"
},
"breit.dist": {
"l": "Net distributions declared, Q3",
"v": "$609.4 million",
"p": "Payouts promised to investors for the quarter.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Q3 2026 Highlights",
"s": "$609.4 million",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=%24609.4%20million"
},
"breit.cover": {
"l": "Distributions funded by operating cash flow, nine months",
"v": "98%",
"p": "The share of payouts covered by cash the business produced, as opposed to borrowing or new investors' money.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Distributions table, sources",
"s": "1,767,167",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=1%2C767%2C167"
},
"breit.ocf": {
"l": "Operating cash flow used for distributions, nine months",
"v": "$1.77 billion",
"p": "Dollar amount behind the coverage percentage.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Distributions table, sources",
"s": "1,767,167",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=1%2C767%2C167"
},
"breit.dist9": {
"l": "Total distributions, nine months",
"v": "$1.80 billion",
"p": "All payouts for January through September, whether taken in cash or reinvested.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Distributions table",
"s": "1,797,976",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=1%2C797%2C976"
},
"breit.rep": {
"l": "Shares repurchased in Q3",
"v": "56.1 million",
"p": "Shares the fund bought back from investors who wanted out.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Share Repurchases table",
"s": "56,053,091",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=56%2C053%2C091"
},
"breit.rep_pct": {
"l": "Repurchases as a share of NAV, Q3",
"v": "1.6%",
"p": "How much of the fund left in the quarter. Compare it with the quarterly cap.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Share Repurchases table",
"s": "56,053,091",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=56%2C053%2C091"
},
"breit.rep_jul": {
"l": "Shares repurchased, July",
"v": "21.1 million",
"p": "One month of the quarterly total.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Share Repurchases table",
"s": "21,090,476",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=21%2C090%2C476"
},
"breit.rep_aug": {
"l": "Shares repurchased, August",
"v": "19.4 million",
"p": "One month of the quarterly total.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Share Repurchases table",
"s": "19,382,601",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=19%2C382%2C601"
},
"breit.rep_sep": {
"l": "Shares repurchased, September",
"v": "15.6 million",
"p": "One month of the quarterly total.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Share Repurchases table",
"s": "15,580,014",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=15%2C580%2C014"
},
"breit.cap_m": {
"l": "Monthly repurchase limit",
"v": "2% of NAV",
"p": "The most the fund has to buy back in one month.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Note 14, Share and Unit Repurchases",
"s": "2% of the Company",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=2%25%20of%20the%20Company"
},
"breit.cap_q": {
"l": "Quarterly repurchase limit",
"v": "5% of NAV",
"p": "The most the fund has to buy back in one quarter. Requests above it are filled only in part.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Note 14, Share and Unit Repurchases",
"s": "5% of the Company",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=5%25%20of%20the%20Company"
},
"breit.props": {
"l": "Properties",
"v": "4,493",
"p": "Number of properties in the portfolio, including ones owned with partners.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Q3 2026 Highlights, Current Portfolio",
"s": "4,493",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=4%2C493"
},
"breit.occ": {
"l": "Occupancy",
"v": "94%",
"p": "How full the buildings are.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Real Estate, property sector table, total row",
"s": "4,493",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=4%2C493"
},
"breit.m1": {
"l": "Rental housing share of portfolio",
"v": "39%",
"p": "Share of real estate fair value in apartments and other rental homes.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Q3 2026 Highlights, Current Portfolio",
"s": "39%",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm",
"top": true
},
"breit.m2": {
"l": "Data center share of portfolio",
"v": "30%",
"p": "Share of real estate fair value in data centers.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Q3 2026 Highlights, Current Portfolio",
"s": "30%",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm",
"top": true
},
"breit.m3": {
"l": "Industrial share of portfolio",
"v": "20%",
"p": "Share of real estate fair value in warehouses.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Q3 2026 Highlights, Current Portfolio",
"s": "20%",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm",
"top": true
},
"breit.m4": {
"l": "All other sectors",
"v": "11%",
"p": "Whatever is left after the three main sectors.",
"k": "SEC filing",
"c": "100 − 39% − 30% − 20%"
},
"breit.dr": {
"l": "Rental housing discount rate",
"v": "7.2%",
"p": "The yearly return a buyer would demand. A higher rate makes future rent worth less today.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "NAV valuation assumptions table",
"s": "7.2%",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm",
"top": true
},
"breit.cr": {
"l": "Rental housing exit cap rate",
"v": "5.4%",
"p": "Yearly property income divided by the assumed sale price at the end. A higher cap rate means a lower price.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "NAV valuation assumptions table",
"s": "5.4%",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm",
"top": true
},
"breit.a1": {
"l": "Real estate",
"v": "$88.6 billion",
"p": "Directly owned properties at fair value.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Components of NAV table",
"s": "88,636,059",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=88%2C636%2C059"
},
"breit.a2": {
"l": "Real estate debt",
"v": "$4.9 billion",
"p": "Loans and bonds backed by real estate.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Components of NAV table",
"s": "4,942,203",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=4%2C942%2C203"
},
"breit.a3": {
"l": "Partly owned companies, including data centers",
"v": "$23.2 billion",
"p": "Stakes in businesses BREIT does not fully control.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Components of NAV table, unconsolidated entities",
"s": "23,189,872",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=23%2C189%2C872"
},
"breit.a4": {
"l": "Cash",
"v": "$1.4 billion",
"p": "Cash on hand at quarter end.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Components of NAV table",
"s": "1,409,420",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=1%2C409%2C420"
},
"breit.a5": {
"l": "Restricted cash",
"v": "$0.8 billion",
"p": "Cash set aside for specific uses.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Components of NAV table",
"s": "785,758",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=785%2C758"
},
"breit.a6": {
"l": "Other assets",
"v": "$3.6 billion",
"p": "Everything else the fund owns.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Components of NAV table",
"s": "3,647,952",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=3%2C647%2C952"
},
"breit.d1": {
"l": "Mortgages, term loans and credit lines",
"v": "$52.8 billion",
"p": "Money borrowed against the properties.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Components of NAV table",
"s": "52,847,102",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=52%2C847%2C102"
},
"breit.d2": {
"l": "Borrowing against real estate debt",
"v": "$2.9 billion",
"p": "Money borrowed against the loan portfolio.",
"k": "SEC filing",
"d": "BREIT Form 10-Q, Q3 2026",
"w": "Components of NAV table",
"s": "2,855,117",
"u": "https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=2%2C855%2C117"
},
"breit.own": {
"l": "Everything the fund owns",
"v": "$122.6 billion",
"p": "All asset lines in the NAV table added together.",
"k": "SEC filing",
"c": "$88.6 billion + $4.9 billion + $23.2 billion + $1.4 billion + $0.8 billion + $3.6 billion"
},
"breit.owe": {
"l": "Borrowed money",
"v": "$55.7 billion",
"p": "The two borrowing lines in the NAV table added together.",
"k": "SEC filing",
"c": "$52.8 billion + $2.9 billion"
},
"breit.oth": {
"l": "Partners' stakes and other claims",
"v": "$9.2 billion",
"p": "Fees owed, other liabilities and the share of properties that belongs to outside partners.",
"k": "SEC filing",
"c": "$122.6 billion − $55.7 billion − $57.7 billion"
},
"sreit.nav": {
"l": "Net asset value",
"v": "$7.87 billion",
"p": "What the fund owns minus what it owes. This is the investors' slice.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Net Asset Value, Components of NAV table",
"s": "7,866,777",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=7%2C866%2C777"
},
"sreit.navps": {
"l": "NAV per share, Class I",
"v": "$19.16",
"p": "NAV divided by shares. There is no stock price, so this is the fund's own estimate of value.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Net Asset Value, NAV per share table",
"s": "19.16",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=19.16"
},
"sreit.nav_chg": {
"l": "Drop in NAV per share, Q3",
"v": "1.8%",
"p": "How much the value of one share fell in three months, before counting payouts.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Portfolio Update",
"s": "declined 1.8%",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"top": true
},
"sreit.ret": {
"l": "Total return this year, Class I",
"v": "-0.2%",
"p": "Change in NAV per share plus distributions, January through September. Payouts almost offset the fall in value.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Portfolio Update",
"s": "(0.2)%",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"top": true
},
"sreit.retq": {
"l": "Total return in Q3, Class I",
"v": "-0.6%",
"p": "Change in NAV per share plus distributions for the quarter.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Portfolio Update",
"s": "(0.6)%",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"top": true
},
"sreit.rate": {
"l": "Average annualized distribution rate, Q3, Class I",
"v": "4.8%",
"p": "A year of payouts as a share of NAV. Think of it as the fund's yield.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Q3 2026 Highlights",
"s": "4.8%",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"top": true
},
"sreit.lev": {
"l": "Leverage ratio",
"v": "54%",
"p": "How much of the portfolio is paid for with borrowed money.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Portfolio Update",
"s": "54%",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"top": true
},
"sreit.lev_q2": {
"l": "Leverage ratio, June 30",
"v": "58%",
"p": "Leverage one quarter earlier.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Portfolio Update",
"s": "58%",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"top": true
},
"sreit.liq": {
"l": "Available liquidity",
"v": "$1.04 billion",
"p": "Cash plus credit lines the fund can draw right away.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Liquidity and Capital Resources",
"s": "1,035,491",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=1%2C035%2C491"
},
"sreit.cash": {
"l": "Cash",
"v": "$193.5 million",
"p": "Cash on hand at quarter end.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Balance Sheet",
"s": "193,491",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=193%2C491"
},
"sreit.lines": {
"l": "Undrawn credit lines",
"v": "$842.0 million",
"p": "Borrowing capacity not yet used.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Liquidity and Capital Resources",
"s": "842,000",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=842%2C000"
},
"sreit.apollo": {
"l": "Apollo investment",
"v": "$1.02 billion",
"p": "Cash from selling a minority stake in a group of affordable housing properties.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Portfolio Update",
"s": "$1.02 billion",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=%241.02%20billion"
},
"sreit.apollo_pct": {
"l": "Apollo's stake in the venture",
"v": "41.5%",
"p": "Apollo's share of the housing venture. SREIT keeps the rest.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Portfolio Update",
"s": "41.5%",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"top": true
},
"sreit.affo": {
"l": "AFFO, Q3 2026",
"v": "$4.0 million",
"p": "Adjusted funds from operations: a cash-style profit that removes depreciation and one-offs.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Funds from Operations and Adjusted Funds from Operations",
"s": "3,987",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=3%2C987"
},
"sreit.affo_py": {
"l": "AFFO, Q3 2025",
"v": "$58.3 million",
"p": "The same cash-style profit a year earlier.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Funds from Operations and Adjusted Funds from Operations",
"s": "58,335",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=58%2C335"
},
"sreit.affo_chg": {
"l": "Change in AFFO from a year ago",
"v": "93.2%",
"p": "How much cash-style profit fell compared with the same quarter last year.",
"k": "SEC filing",
"c": "$4.0 million ÷ $58.3 million − 1"
},
"sreit.int": {
"l": "Interest expense, Q3 2026",
"v": "$184.8 million",
"p": "What the fund paid its lenders in the quarter.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Results of Operations",
"s": "184,804",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=184%2C804"
},
"sreit.int_py": {
"l": "Interest expense, Q3 2025",
"v": "$159.9 million",
"p": "Interest in the same quarter a year earlier.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Results of Operations",
"s": "159,915",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=159%2C915"
},
"sreit.int_chg": {
"l": "Rise in interest expense from a year ago",
"v": "15.6%",
"p": "How much more the fund now pays lenders.",
"k": "SEC filing",
"c": "$184.8 million ÷ $159.9 million − 1"
},
"sreit.dist": {
"l": "Net distributions declared, Q3",
"v": "$86.8 million",
"p": "Payouts promised to investors for the quarter.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Distributions",
"s": "$86.8 million",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=%2486.8%20million"
},
"sreit.dist9": {
"l": "Total distributions, nine months",
"v": "$292.5 million",
"p": "All payouts for January through September.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Distributions table",
"s": "292,505",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=292%2C505"
},
"sreit.ocf": {
"l": "Distributions from operating cash flow, nine months",
"v": "$224.7 million",
"p": "The part of payouts funded by cash the business produced.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Distributions table, sources",
"s": "224,728",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=224%2C728"
},
"sreit.inv": {
"l": "Distributions from investing activities, nine months",
"v": "$4.4 million",
"p": "The part of payouts funded by investment activity.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Distributions table, sources",
"s": "4,406",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=4%2C406"
},
"sreit.off": {
"l": "Distributions from offering proceeds, nine months",
"v": "$63.4 million",
"p": "The part of payouts funded by money raised from investors.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Distributions table, sources",
"s": "63,371",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=63%2C371"
},
"sreit.cover": {
"l": "Distributions funded by operating cash flow, nine months",
"v": "77%",
"p": "The share of payouts covered by cash the business produced.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Distributions table, sources",
"s": "224,728",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=224%2C728"
},
"sreit.off_pct": {
"l": "Distributions funded by offering proceeds, nine months",
"v": "21%",
"p": "The share of payouts that came from money investors put in. Investors often question this. The dollar amounts work out to 21.7%; the filing shows 21%, likely so its three shares add up to the whole.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Distributions table, sources",
"s": "63,371",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=63%2C371"
},
"sreit.off_calc": {
"l": "Offering proceeds share, worked out from the dollar amounts",
"v": "21.7%",
"p": "The same share worked out from the filing's own dollar amounts. It is slightly higher than the share the filing states.",
"k": "SEC filing",
"c": "$63.4 million ÷ $292.5 million"
},
"sreit.cap": {
"l": "Monthly repurchase limit for each open category",
"v": "$5.0 million",
"p": "Since late April, only two groups can cash out: holders who die or become disabled, and very small accounts. Each group has this monthly cap.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Unregistered Sales of Equity Securities, Share Repurchase Plan",
"s": "$5.0 million per month",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=%245.0%20million%20per%20month"
},
"sreit.small": {
"l": "Small account threshold",
"v": "$5,000",
"p": "Accounts below this balance can still ask to cash out.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Unregistered Sales of Equity Securities, Share Repurchase Plan",
"s": "$5,000",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=%245%2C000"
},
"sreit.occ": {
"l": "Occupancy",
"v": "93%",
"p": "How full the buildings are.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Portfolio Update",
"s": "93%",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"top": true
},
"sreit.props": {
"l": "Properties",
"v": "598",
"p": "Number of investment properties, including ones owned through joint ventures.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Property portfolio table",
"s": "598",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"top": true
},
"sreit.g1": {
"l": "Multifamily gross asset value",
"v": "$15.36 billion",
"p": "Value of apartments before subtracting debt.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Investments in Real Estate table",
"s": "Gross Asset Value",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=Gross%20Asset%20Value"
},
"sreit.g2": {
"l": "Industrial gross asset value",
"v": "$2.70 billion",
"p": "Value of warehouses before subtracting debt.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Investments in Real Estate table",
"s": "Gross Asset Value",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=Gross%20Asset%20Value"
},
"sreit.g3": {
"l": "Office gross asset value",
"v": "$1.53 billion",
"p": "Value of offices before subtracting debt.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Investments in Real Estate table",
"s": "Gross Asset Value",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=Gross%20Asset%20Value"
},
"sreit.g4": {
"l": "Other gross asset value",
"v": "$0.93 billion",
"p": "Value of everything else before subtracting debt.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Investments in Real Estate table",
"s": "Gross Asset Value",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=Gross%20Asset%20Value"
},
"sreit.m1": {
"l": "Multifamily share",
"v": "75%",
"p": "Apartments as a share of gross asset value.",
"k": "SEC filing",
"c": "100 × $15.36 billion ÷ ($15.36 billion + $2.70 billion + $1.53 billion + $0.93 billion)"
},
"sreit.m2": {
"l": "Industrial share",
"v": "13%",
"p": "Warehouses as a share of gross asset value.",
"k": "SEC filing",
"c": "100 × $2.70 billion ÷ ($15.36 billion + $2.70 billion + $1.53 billion + $0.93 billion)"
},
"sreit.m3": {
"l": "Office share",
"v": "7%",
"p": "Offices as a share of gross asset value.",
"k": "SEC filing",
"c": "100 × $1.53 billion ÷ ($15.36 billion + $2.70 billion + $1.53 billion + $0.93 billion)"
},
"sreit.m4": {
"l": "Other share",
"v": "5%",
"p": "Everything else as a share of gross asset value.",
"k": "SEC filing",
"c": "100 × $0.93 billion ÷ ($15.36 billion + $2.70 billion + $1.53 billion + $0.93 billion)"
},
"sreit.dr": {
"l": "Multifamily discount rate",
"v": "6.9%",
"p": "The yearly return a buyer would demand. A higher rate makes future rent worth less today.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Net Asset Value, valuation assumptions table",
"s": "6.9%",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"top": true
},
"sreit.cr": {
"l": "Multifamily exit cap rate",
"v": "5.5%",
"p": "Yearly property income divided by the assumed sale price at the end. A higher cap rate means a lower price.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Net Asset Value, valuation assumptions table",
"s": "5.5%",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"top": true
},
"sreit.own": {
"l": "Real estate",
"v": "$20.9 billion",
"p": "Properties at fair value.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Net Asset Value, Components of NAV table",
"s": "20,907,043",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=20%2C907%2C043"
},
"sreit.owe": {
"l": "Debt",
"v": "$11.8 billion",
"p": "Money borrowed against the properties.",
"k": "SEC filing",
"d": "SREIT Form 10-Q, Q3 2026",
"w": "Net Asset Value, Components of NAV table",
"s": "11,771,357",
"u": "https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=11%2C771%2C357"
},
"sreit.oth": {
"l": "Other claims, net of other assets",
"v": "$1.3 billion",
"p": "Other liabilities and partners' stakes, minus cash and other assets. Worked out as whatever is left over.",
"k": "SEC filing",
"c": "$20.9 billion − $11.8 billion − $7.87 billion"
},
"jllipt.nav": {
"l": "Net asset value",
"v": "$2.27 billion",
"p": "What the fund owns minus what it owes. This is the investors' slice.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "NAV reconciliation table",
"s": "2,273,217",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=2%2C273%2C217"
},
"jllipt.nav_ye": {
"l": "Net asset value, December 31, 2025",
"v": "$2.39 billion",
"p": "Total NAV at the end of last year.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "NAV reconciliation table",
"s": "2,387,828",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=2%2C387%2C828"
},
"jllipt.nav_chg": {
"l": "Drop in total NAV since year end",
"v": "4.8%",
"p": "How much the whole fund has shrunk this year. Withdrawals shrink it even when share prices hold.",
"k": "SEC filing",
"c": "1 − $2.27 billion ÷ $2.39 billion"
},
"jllipt.navps": {
"l": "NAV per share, Class A",
"v": "$11.27",
"p": "NAV divided by shares. There is no stock price, so this is the price investors buy and sell at.",
"k": "Other website",
"d": "Crowdfunded Wealth summary of the 10-Q",
"w": "NAV per share by class",
"s": "11.27",
"u": "https://www.crowdfundedwealth.com/articles/jll-income-property-trust-10-q-q3-2026-nav-repurchases#:~:text=11.27"
},
"jllipt.div": {
"l": "Monthly distribution per share, before class fees",
"v": "$0.0525",
"p": "Cash declared on each share every month. Some share classes pay a servicing fee out of it.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Distributions",
"s": "0.0525",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=0.0525"
},
"jllipt.div_a": {
"l": "Q3 distribution per share, Class A",
"v": "$0.13329",
"p": "Cash paid on each Class A share for the quarter, after the class servicing fee.",
"k": "Company release",
"d": "JLLIPT stockholder letter, Q3 2026",
"w": "Performance table, Class A row",
"s": "$0.13329",
"u": "https://s3.us-east-1.amazonaws.com/jllipt/uploads/literature/Stockholder-Communications/Stockholder-Letter-Q3-2026.pdf#:~:text=%240.13329"
},
"jllipt.navps_q2": {
"l": "NAV per share, Class A, June 30, 2026",
"v": "$11.26",
"p": "Value of one Class A share at the end of the prior quarter. The fund measures its distribution rate against this.",
"k": "Company release",
"d": "JLLIPT stockholder letter, Q3 2026",
"w": "Notes, NAV per share by class",
"s": "our NAV per share was $11.27, $11.27, $11.29, $11.26",
"u": "https://s3.us-east-1.amazonaws.com/jllipt/uploads/literature/Stockholder-Communications/Stockholder-Letter-Q3-2026.pdf#:~:text=our%20NAV%20per%20share%20was%20%2411.27%2C%20%2411.27%2C%20%2411.29%2C%20%2411.26"
},
"jllipt.rate": {
"l": "Annualized distribution rate, Class A",
"v": "4.74%",
"p": "A year of payouts as a share of NAV, after the class servicing fee. Think of it as the yield a Class A investor gets.",
"k": "Company release",
"d": "JLLIPT stockholder letter, Q3 2026",
"w": "Performance table, Class A row",
"s": "4.74%",
"u": "https://s3.us-east-1.amazonaws.com/jllipt/uploads/literature/Stockholder-Communications/Stockholder-Letter-Q3-2026.pdf",
"top": true
},
"jllipt.rate_mi": {
"l": "Annualized distribution rate, Class M-I",
"v": "5.60%",
"p": "The same yield for Class M-I shares, which pay no servicing fee.",
"k": "Company release",
"d": "JLLIPT stockholder letter, Q3 2026",
"w": "Performance table, Class M-I row",
"s": "5.60%",
"u": "https://s3.us-east-1.amazonaws.com/jllipt/uploads/literature/Stockholder-Communications/Stockholder-Letter-Q3-2026.pdf",
"top": true
},
"jllipt.lev": {
"l": "Leverage ratio",
"v": "32%",
"p": "How much of the portfolio is paid for with borrowed money. The fund's target range is thirty to fifty percent.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Liquidity and Capital Resources",
"s": "leverage ratio was 32%",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=leverage%20ratio%20was%2032%25"
},
"jllipt.occ": {
"l": "Stabilized occupancy",
"v": "96%",
"p": "How full the buildings are, leaving out new ones still filling up.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Properties",
"s": "96%",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.props": {
"l": "Properties",
"v": "132",
"p": "Number of properties the fund owns outright.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Properties table",
"s": "132",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.p_ind": {
"l": "Industrial properties",
"v": "67",
"p": "Warehouses and similar buildings.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Properties table, by sector",
"s": "67",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.p_res": {
"l": "Residential properties",
"v": "21",
"p": "Apartments and other rental homes.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Properties table, by sector",
"s": "21",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.p_hc": {
"l": "Healthcare properties",
"v": "27",
"p": "Medical office buildings and similar.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Properties table, by sector",
"s": "27",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.p_ret": {
"l": "Retail properties",
"v": "16",
"p": "Shopping centers and stores.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Properties table, by sector",
"s": "16",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.p_oth": {
"l": "Other properties",
"v": "1",
"p": "Everything else.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Properties table, by sector",
"s": "Other",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.s1": {
"l": "Industrial share of square feet",
"v": "59%",
"p": "Warehouses as a share of the fund's floor space.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Properties, sector allocation",
"s": "59%",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.s2": {
"l": "Residential share of square feet",
"v": "28%",
"p": "Rental homes as a share of the fund's floor space.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Properties, sector allocation",
"s": "28%",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.s3": {
"l": "Healthcare share of square feet",
"v": "6%",
"p": "Healthcare buildings as a share of the fund's floor space.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Properties, sector allocation",
"s": "6%",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.s4": {
"l": "Retail share of square feet",
"v": "7%",
"p": "Retail as a share of the fund's floor space.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Properties, sector allocation",
"s": "7%",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.rep": {
"l": "Withdrawal requests paid in Q3",
"v": "$75.0 million",
"p": "Money paid to investors who asked to leave. The fund paid every request.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Statements of Equity",
"s": "75,004",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=75%2C004"
},
"jllipt.lim": {
"l": "Q3 repurchase limit",
"v": "$115.5 million",
"p": "The most the fund would buy back in the quarter.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Share repurchases",
"s": "115,493",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=115%2C493"
},
"jllipt.lim4": {
"l": "Q4 repurchase limit",
"v": "$113.7 million",
"p": "Next quarter's limit, set at five percent of September NAV.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Share repurchases",
"s": "113,661",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=113%2C661"
},
"jllipt.cap_pct": {
"l": "Quarterly repurchase limit",
"v": "5% of NAV",
"p": "The most the fund buys back each quarter, measured against the prior quarter's NAV.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Share repurchases",
"s": "113,661",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=113%2C661"
},
"jllipt.used": {
"l": "Share of the quarterly limit used",
"v": "65%",
"p": "Requests divided by the limit. Below one hundred percent means everyone got paid in full.",
"k": "SEC filing",
"c": "$75.0 million ÷ $115.5 million"
},
"jllipt.req": {
"l": "Q3 requests as a share of NAV",
"v": "3.2%",
"p": "Requests as a share of the fund, worked out from the limit, which equals five percent of NAV.",
"k": "SEC filing",
"c": "5% of NAV × $75.0 million ÷ $115.5 million"
},
"jllipt.ret": {
"l": "Total return in Q3, Class M-I",
"v": "1.49%",
"p": "Income plus change in value for the quarter.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Performance",
"s": "1.49%",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"top": true
},
"jllipt.ret_inc": {
"l": "Income part of the Q3 return",
"v": "1.40%",
"p": "The part of the return paid out of rent.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Performance",
"s": "1.40% of income return",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=1.40%25%20of%20income%20return"
},
"jllipt.ret_app": {
"l": "Appreciation part of the Q3 return",
"v": "0.09%",
"p": "The part from higher property values.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "Performance",
"s": "0.09% related to appreciation",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=0.09%25%20related%20to%20appreciation"
},
"jllipt.ec": {
"l": "Exit cap rate",
"v": "5.7%",
"p": "Yearly property income divided by the assumed sale price. A higher cap rate means a lower value.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "NAV valuation assumptions",
"s": "Exit capitalization rate",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=Exit%20capitalization%20rate"
},
"jllipt.dr": {
"l": "Discount rate",
"v": "7.3%",
"p": "The yearly return a buyer would demand. A higher rate makes future rent worth less today.",
"k": "SEC filing",
"d": "JLLIPT Form 10-Q, Q3 2026",
"w": "NAV valuation assumptions",
"s": "Exit capitalization rate",
"u": "https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=Exit%20capitalization%20rate"
},
"areit.nav": {
"l": "Net asset value",
"v": "$3.95 billion",
"p": "What the fund owns minus what it owes. This is the investors' slice.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Net Asset Value",
"s": "Aggregate Fund NAV",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=Aggregate%20Fund%20NAV"
},
"areit.nav_ye": {
"l": "Net asset value, December 31, 2025",
"v": "$3.12 billion",
"p": "Total NAV at the end of last year.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Net Asset Value",
"s": "3,122,500",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=3%2C122%2C500"
},
"areit.nav_gr": {
"l": "Growth in total NAV since year end",
"v": "26.6%",
"p": "How much bigger the fund is this year, from new money, purchases and value changes.",
"k": "SEC filing",
"c": "$3.95 billion ÷ $3.12 billion − 1"
},
"areit.navps": {
"l": "NAV per share",
"v": "$8.28",
"p": "NAV divided by shares. There is no stock price, so this is the price investors buy and sell at.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Net Asset Value",
"s": "NAV Per Fund Interest",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=NAV%20Per%20Fund%20Interest"
},
"areit.navps_ye": {
"l": "NAV per share, December 31, 2025",
"v": "$8.04",
"p": "Value of one share at the end of last year.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Performance",
"s": "8.04",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm",
"top": true
},
"areit.qdist": {
"l": "Distributions declared per share, Q3",
"v": "$0.106",
"p": "Cash declared on each share for the quarter.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Distributions",
"s": "0.10616",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=0.10616"
},
"areit.rate": {
"l": "Yearly payout as a share of NAV",
"v": "5.1%",
"p": "Four quarters of payouts divided by NAV per share. Think of it as the fund's yield.",
"k": "SEC filing",
"c": "4 × $0.106 ÷ $8.28"
},
"areit.lev": {
"l": "Leverage ratio",
"v": "35%",
"p": "How much of the portfolio is paid for with borrowed money. The fund's target range starts at forty percent.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Liquidity and Capital Resources, Leverage",
"s": "We had leverage of 35%",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=We%20had%20leverage%20of%2035%25"
},
"areit.occ": {
"l": "Share of space leased",
"v": "95%",
"p": "How much of the space has a tenant.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Liquidity and Capital Resources",
"s": "consolidated portfolio was 95% leased",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=consolidated%20portfolio%20was%2095%25%20leased"
},
"areit.props": {
"l": "Properties",
"v": "170",
"p": "Number of properties the fund owns outright.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Business overview",
"s": "170",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm",
"top": true
},
"areit.acq": {
"l": "Property purchases this year",
"v": "$1.42 billion",
"p": "Money spent buying properties from January through September.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Note 2, Acquisitions",
"s": "Total 2026 acquisitions",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=Total%202026%20acquisitions"
},
"areit.red": {
"l": "Redemptions requested, July to September",
"v": "$27 million",
"p": "Money investors asked to take out, counting common stock and partnership units. Every request was paid in full.",
"k": "SEC filing",
"d": "AREIT Form 8-K, October 15, 2026",
"w": "Item 8.01, Update on Our Assets and Activities",
"s": "respectively, was $27 million",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026066024/are-20260930.htm#:~:text=respectively%2C%20was%20%2427%20million"
},
"areit.req": {
"l": "Q3 redemption requests as a share of NAV, approximate",
"v": "0.7%",
"p": "Requests divided by September NAV. Both count common stock and partnership units. Approximate, because NAV moved during the quarter.",
"k": "SEC filing",
"c": "100 × $27 million ÷ $3.95 billion"
},
"areit.lim_m": {
"l": "Monthly redemption limit",
"v": "2% of NAV",
"p": "The most the fund redeems in one month.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Share Redemption Program",
"s": "limited during each calendar month to 2%",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=limited%20during%20each%20calendar%20month%20to%202%25"
},
"areit.d9": {
"l": "Total distributions, nine months",
"v": "$137.1 million",
"p": "All payouts for January through September, cash or reinvested.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Distributions",
"s": "137,119",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=137%2C119"
},
"areit.ocf": {
"l": "Distributions from operating cash flow, nine months",
"v": "$22.4 million",
"p": "The part of payouts covered by cash the business produced.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Statements of Cash Flows, also in Distributions, sources",
"s": "22,444",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=22%2C444"
},
"areit.oth": {
"l": "Distributions from other sources, nine months",
"v": "$87.8 million",
"p": "The part of payouts funded some other way. The filing does not break this down.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Distributions, sources",
"s": "87,753",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=87%2C753"
},
"areit.drip": {
"l": "Distributions reinvested, nine months",
"v": "$26.9 million",
"p": "Payouts investors took as new shares instead of cash.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Distributions, sources",
"s": "26,922",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=26%2C922"
},
"areit.cover": {
"l": "Distributions funded by operating cash flow, nine months",
"v": "16%",
"p": "The share of payouts covered by cash the business produced.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Distributions, sources",
"s": "22,444",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=22%2C444"
},
"areit.other_pct": {
"l": "Distributions funded by other sources, nine months",
"v": "64%",
"p": "The share of payouts from sources other than operations or reinvestment.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Distributions, sources",
"s": "87,753",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=87%2C753"
},
"areit.ec": {
"l": "Average exit cap rate",
"v": "5.7%",
"p": "Yearly property income divided by the assumed sale price. A higher cap rate means a lower value.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "NAV valuation assumptions",
"s": "Exit capitalization rate",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=Exit%20capitalization%20rate"
},
"areit.dr": {
"l": "Average discount rate",
"v": "7.4%",
"p": "The yearly return a buyer would demand.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "NAV valuation assumptions",
"s": "Exit capitalization rate",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=Exit%20capitalization%20rate"
},
"areit.loss": {
"l": "Net loss, Q3",
"v": "$67.5 million",
"p": "The accounting loss after depreciation. Real estate funds often show one even while collecting rent.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Statements of Operations",
"s": "(67,480)",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=%2867%2C480%29"
},
"areit.rev": {
"l": "Total revenues, Q3",
"v": "$162.9 million",
"p": "Rent and other income for the quarter.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Statements of Operations",
"s": "162,910",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=162%2C910"
},
"areit.m1": {
"l": "Residential share of segment assets",
"v": "34.0%",
"p": "Apartments and rental homes.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Segment information",
"s": "Residential",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm",
"top": true
},
"areit.m2": {
"l": "Industrial share of segment assets",
"v": "33.3%",
"p": "Warehouses.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Segment information",
"s": "Industrial",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm",
"top": true
},
"areit.m3": {
"l": "Retail share of segment assets",
"v": "12.3%",
"p": "Shopping centers and stores.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Segment information",
"s": "Retail",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm",
"top": true
},
"areit.m4": {
"l": "Data center share of segment assets",
"v": "8.5%",
"p": "Data centers.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Segment information",
"s": "Data center",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm",
"top": true
},
"areit.m5": {
"l": "Debt and securities share of segment assets",
"v": "4.8%",
"p": "Real estate loans and securities.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Segment information",
"s": "Debt and securities",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=Debt%20and%20securities"
},
"areit.m6": {
"l": "Office share of segment assets",
"v": "4.0%",
"p": "Office buildings.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Segment information",
"s": "Office",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm",
"top": true
},
"areit.m7": {
"l": "Other share of segment assets",
"v": "3.1%",
"p": "Everything else.",
"k": "SEC filing",
"d": "AREIT Form 10-Q, Q3 2026",
"w": "Segment information",
"s": "Other",
"u": "https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm",
"top": true
},
"areit.m_rest": {
"l": "Debt, office and other",
"v": "11.9%",
"p": "The three smallest segments added together.",
"k": "SEC filing",
"c": "4.8% + 4.0% + 3.1%"
},
"bcred.nav": {
"l": "Net assets",
"v": "$41.1 billion",
"p": "What the fund owns minus what it owes. This is the investors' slice.",
"k": "SEC filing",
"d": "BCRED Form 10-Q, Q3 2026",
"w": "Balance sheet, total net assets",
"s": "41,130,440",
"u": "https://www.sec.gov/Archives/edgar/data/1803498/000180349826000063/R2.htm#:~:text=41%2C130%2C440"
},
"bcred.nav_ye": {
"l": "Net assets, December 31, 2025",
"v": "$47.6 billion",
"p": "Net assets at the end of last year.",
"k": "SEC filing",
"d": "BCRED Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "47,612,086",
"u": "https://www.sec.gov/Archives/edgar/data/1803498/000180349826000063/R2.htm#:~:text=47%2C612%2C086"
},
"bcred.nav_chg": {
"l": "Drop in net assets since year end",
"v": "13.6%",
"p": "How much the investors' slice has shrunk this year.",
"k": "SEC filing",
"c": "1 − $41.1 billion ÷ $47.6 billion"
},
"bcred.navps": {
"l": "NAV per share, Class I",
"v": "$23.51",
"p": "NAV divided by shares. There is no stock price, so this is the price investors buy and sell at.",
"k": "SEC filing",
"d": "BCRED Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "23.51",
"u": "https://www.sec.gov/Archives/edgar/data/1803498/000180349826000063/R2.htm#:~:text=23.51"
},
"bcred.navps_ye": {
"l": "NAV per share, December 31, 2025",
"v": "$24.79",
"p": "Value of one share at the end of last year.",
"k": "SEC filing",
"d": "BCRED Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "24.79",
"u": "https://www.sec.gov/Archives/edgar/data/1803498/000180349826000063/R2.htm#:~:text=24.79"
},
"bcred.ps_chg": {
"l": "Drop in NAV per share since year end",
"v": "5.2%",
"p": "How much one share's value has fallen this year, before payouts.",
"k": "SEC filing",
"c": "1 − $23.51 ÷ $24.79"
},
"bcred.sh": {
"l": "Shares outstanding",
"v": "1.75 billion",
"p": "Number of shares across all classes.",
"k": "SEC filing",
"d": "BCRED Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "1,749,148,293",
"u": "https://www.sec.gov/Archives/edgar/data/1803498/000180349826000063/R2.htm#:~:text=1%2C749%2C148%2C293"
},
"bcred.inv": {
"l": "Investments at fair value",
"v": "$75.6 billion",
"p": "Current estimated value of all loans and other investments.",
"k": "SEC filing",
"d": "BCRED Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "75,568,564",
"u": "https://www.sec.gov/Archives/edgar/data/1803498/000180349826000063/R2.htm#:~:text=75%2C568%2C564"
},
"bcred.assets": {
"l": "Total assets",
"v": "$79.1 billion",
"p": "Everything the fund owns.",
"k": "SEC filing",
"d": "BCRED Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "79,133,867",
"u": "https://www.sec.gov/Archives/edgar/data/1803498/000180349826000063/R2.htm#:~:text=79%2C133%2C867"
},
"bcred.debt": {
"l": "Debt",
"v": "$34.2 billion",
"p": "Money the fund has borrowed.",
"k": "SEC filing",
"d": "BCRED Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "34,158,983",
"u": "https://www.sec.gov/Archives/edgar/data/1803498/000180349826000063/R2.htm#:~:text=34%2C158%2C983"
},
"bcred.tl": {
"l": "Total liabilities",
"v": "$38.0 billion",
"p": "Everything the fund owes.",
"k": "SEC filing",
"d": "BCRED Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "38,003,427",
"u": "https://www.sec.gov/Archives/edgar/data/1803498/000180349826000063/R2.htm#:~:text=38%2C003%2C427"
},
"bcred.oth": {
"l": "Other liabilities",
"v": "$3.8 billion",
"p": "Bills, payables and other claims besides borrowing.",
"k": "SEC filing",
"c": "$38.0 billion − $34.2 billion"
},
"bcred.rate": {
"l": "Annualized distribution rate, Class I",
"v": "9.2%",
"p": "A year of payouts as a share of NAV. Think of it as the fund's yield.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Portfolio commentary",
"s": "currently delivering a 9.2% annualized distribution rate",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=currently%20delivering%20a%209.2%25%20annualized%20distribution%20rate"
},
"bcred.retq": {
"l": "Total return in Q3, Class I",
"v": "1.7%",
"p": "Income plus change in value for the quarter, after fees.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Portfolio commentary",
"s": "1.7% total net return (Class I)",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=1.7%25%20total%20net%20return%20%28Class%20I%29"
},
"bcred.lev": {
"l": "Debt to equity",
"v": "0.85x",
"p": "Dollars borrowed for each dollar of investor money, as the fund measures it.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Supplemental statistics",
"s": "conservative leverage of 0.85x",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=conservative%20leverage%20of%200.85x"
},
"bcred.na": {
"l": "Loans on non-accrual, at cost",
"v": "2.7%",
"p": "Loans where the fund has stopped counting interest because payment is doubtful.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Portfolio commentary",
"s": "non-accruals were 2.7% at cost",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=non%2Daccruals%20were%202.7%25%20at%20cost"
},
"bcred.na_fv": {
"l": "Loans on non-accrual, at fair value",
"v": "1.7%",
"p": "The same loans at today's estimated value, which is lower than what was lent.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Portfolio commentary",
"s": "and 1.7% at fair value",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=and%201.7%25%20at%20fair%20value"
},
"bcred.req_usd": {
"l": "Withdrawal requests in Q3",
"v": "$4.3 billion",
"p": "Money investors asked to take out in the quarter.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Liquidity, footnote",
"s": "$4.3 billion submitted",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=%244.3%20billion%20submitted"
},
"bcred.fill": {
"l": "Share of requested money paid within about ninety days",
"v": "about 75%",
"p": "The fund's own figure for investors who asked in the second or third quarter.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Liquidity",
"s": "fulfilling approximately 75% of requested capital",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=fulfilling%20approximately%2075%25%20of%20requested%20capital"
},
"bcred.cos": {
"l": "Portfolio companies",
"v": "629",
"p": "How many businesses it lends to. More names means one default hurts less.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Portfolio commentary",
"s": "broad exposure to 629 companies",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=broad%20exposure%20to%20629%20companies"
},
"bcred.ss": {
"l": "Senior secured share of debt investments",
"v": "97%",
"p": "Loans backed by the borrower's assets and repaid first.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Portfolio commentary",
"s": "represented 97% of debt investments",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=represented%2097%25%20of%20debt%20investments"
},
"bcred.ss_o": {
"l": "Other debt investments",
"v": "3%",
"p": "Everything that is not senior secured.",
"k": "SEC filing",
"c": "100 − 97%"
},
"bcred.fl": {
"l": "Floating rate share",
"v": "95%",
"p": "Loans whose interest resets with market rates. Income falls when rates fall.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Supplemental statistics",
"s": "Floating rate investments",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=Floating%20rate%20investments"
},
"bcred.liq": {
"l": "Available liquidity",
"v": "over $17 billion",
"p": "Cash and borrowing capacity the fund can use right away.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Liquidity",
"s": "over $17B of available liquidity",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=over%20%2417B%20of%20available%20liquidity"
},
"bcred.ltv": {
"l": "Average loan to value at underwriting",
"v": "41%",
"p": "Loan size compared with the borrower's value when the loan was made. Lower is safer.",
"k": "SEC filing",
"d": "BCRED Form 8-K portfolio commentary, November 3, 2026",
"w": "Portfolio commentary",
"s": "average loan-to-value of 41% at underwrite",
"u": "https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=average%20loan%2Dto%2Dvalue%20of%2041%25%20at%20underwrite"
},
"bcred.req_pct": {
"l": "Withdrawal requests as a share of shares, Q3",
"v": "about 10%",
"p": "How much of the fund investors asked to take out.",
"k": "News",
"d": "BNN Bloomberg, September 3, 2026",
"w": "News report",
"s": "about 10 per cent",
"u": "https://www.bnnbloomberg.ca/business/company-news/2026/09/03/blackstone-private-credit-fund-maintains-5-cap-as-redemption-requests-remain-high#:~:text=about%2010%20per%20cent"
},
"bcred.lim": {
"l": "Quarterly repurchase limit",
"v": "5%",
"p": "The customary most the fund buys back each quarter.",
"k": "News",
"d": "BNN Bloomberg, September 3, 2026",
"w": "News report",
"s": "repurchase 5 per cent",
"u": "https://www.bnnbloomberg.ca/business/company-news/2026/09/03/blackstone-private-credit-fund-maintains-5-cap-as-redemption-requests-remain-high#:~:text=repurchase%205%20per%20cent"
},
"ocic.nav": {
"l": "Net assets",
"v": "$18.0 billion",
"p": "What the fund owns minus what it owes. This is the investors' slice.",
"k": "SEC filing",
"d": "OCIC Form 10-Q, Q3 2026",
"w": "Balance sheet, total net assets",
"s": "17,979,173",
"u": "https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R2.htm#:~:text=17%2C979%2C173"
},
"ocic.nav_ye": {
"l": "Net assets, December 31, 2025",
"v": "$19.8 billion",
"p": "Net assets at the end of last year.",
"k": "SEC filing",
"d": "OCIC Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "19,760,273",
"u": "https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R2.htm#:~:text=19%2C760%2C273"
},
"ocic.nav_chg": {
"l": "Drop in net assets since year end",
"v": "9.0%",
"p": "How much the investors' slice has shrunk this year.",
"k": "SEC filing",
"c": "1 − $18.0 billion ÷ $19.8 billion"
},
"ocic.navps": {
"l": "NAV per share, Class I",
"v": "$9.17",
"p": "NAV divided by shares. There is no stock price, so this is the price investors buy and sell at.",
"k": "SEC filing",
"d": "OCIC Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "9.17",
"u": "https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R2.htm#:~:text=9.17"
},
"ocic.navps_ye": {
"l": "NAV per share, December 31, 2025",
"v": "$9.34",
"p": "Value of one share at the end of last year.",
"k": "SEC filing",
"d": "OCIC Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "9.34",
"u": "https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R2.htm#:~:text=9.34"
},
"ocic.inv": {
"l": "Investments at fair value",
"v": "$35.1 billion",
"p": "Current estimated value of all loans and other investments.",
"k": "SEC filing",
"d": "OCIC Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "35,114,107",
"u": "https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R2.htm#:~:text=35%2C114%2C107"
},
"ocic.assets": {
"l": "Total assets",
"v": "$36.4 billion",
"p": "Everything the fund owns.",
"k": "SEC filing",
"d": "OCIC Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "36,376,906",
"u": "https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R2.htm#:~:text=36%2C376%2C906"
},
"ocic.debt": {
"l": "Debt",
"v": "$16.8 billion",
"p": "Money the fund has borrowed.",
"k": "SEC filing",
"d": "OCIC Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "16,789,517",
"u": "https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R2.htm#:~:text=16%2C789%2C517"
},
"ocic.tl": {
"l": "Total liabilities",
"v": "$18.4 billion",
"p": "Everything the fund owes.",
"k": "SEC filing",
"d": "OCIC Form 10-Q, Q3 2026",
"w": "Balance sheet",
"s": "18,397,733",
"u": "https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R2.htm#:~:text=18%2C397%2C733"
},
"ocic.oth": {
"l": "Other liabilities",
"v": "$1.6 billion",
"p": "Bills, payables and other claims besides borrowing.",
"k": "SEC filing",
"c": "$18.4 billion − $16.8 billion"
},
"ocic.de": {
"l": "Debt to net assets",
"v": "0.93x",
"p": "Dollars borrowed for each dollar of investor money, from the balance sheet.",
"k": "SEC filing",
"c": "$16.8 billion ÷ $18.0 billion"
},
"ocic.nii": {
"l": "Net investment income, Q3",
"v": "$429.5 million",
"p": "Interest and fees earned, minus interest paid and other costs.",
"k": "SEC filing",
"d": "OCIC Form 10-Q, Q3 2026",
"w": "Statements of Operations",
"s": "429,547",
"u": "https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R4.htm#:~:text=429%2C547"
},
"ocic.nii_py": {
"l": "Net investment income, Q3 2025",
"v": "$421.3 million",
"p": "The same measure a year earlier.",
"k": "SEC filing",
"d": "OCIC Form 10-Q, Q3 2026",
"w": "Statements of Operations",
"s": "421,272",
"u": "https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R4.htm#:~:text=421%2C272"
},
"ocic.nii_chg": {
"l": "Change in net investment income from a year ago",
"v": "2.0%",
"p": "How much more the fund earned from lending than a year earlier.",
"k": "SEC filing",
"c": "$429.5 million ÷ $421.3 million − 1"
},
"ocic.req_usd": {
"l": "Withdrawal requests in Q3",
"v": "$3.1 billion",
"p": "Money investors asked to take out in the quarter's tender.",
"k": "SEC filing",
"d": "OCIC Form 8-K shareholder update, October 2026",
"w": "Shareholder update",
"s": "total repurchase request of $3.1 billion",
"u": "https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=total%20repurchase%20request%20of%20%243.1%20billion"
},
"ocic.req_pct": {
"l": "Withdrawal requests as a share of shares, Q3",
"v": "16.8%",
"p": "How much of the fund investors asked to take out.",
"k": "SEC filing",
"d": "OCIC Form 8-K shareholder update, October 2026",
"w": "Shareholder update",
"s": "16.8%",
"u": "https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=16.8%25"
},
"ocic.req_q2": {
"l": "Withdrawal requests, Q2",
"v": "18.8%",
"p": "Requests in the second quarter.",
"k": "SEC filing",
"d": "OCIC Form 8-K shareholder update, October 2026",
"w": "Shareholder update",
"s": "or 18.8%, in the prior quarter",
"u": "https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=or%2018.8%25%2C%20in%20the%20prior%20quarter"
},
"ocic.req_q1": {
"l": "Withdrawal requests, Q1",
"v": "21.9%",
"p": "Requests in the first quarter.",
"k": "SEC filing",
"d": "OCIC Form 8-K shareholder update, October 2026",
"w": "Shareholder update",
"s": "or 21.9%, in the first quarter",
"u": "https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=or%2021.9%25%2C%20in%20the%20first%20quarter"
},
"ocic.lim": {
"l": "Quarterly tender offer",
"v": "5%",
"p": "How much of the fund it offers to buy back each quarter.",
"k": "SEC filing",
"d": "OCIC Form 8-K shareholder update, October 2026",
"w": "Shareholder update",
"s": "fulfill its 5% tender offer",
"u": "https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=fulfill%20its%205%25%20tender%20offer"
},
"ocic.fillp": {
"l": "Share of each request paid",
"v": "about 30%",
"p": "Every investor who asked got the same share of their request.",
"k": "SEC filing",
"d": "OCIC Form 8-K shareholder update, October 2026",
"w": "Shareholder update",
"s": "approximately 30% of total shares tendered",
"u": "https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=approximately%2030%25%20of%20total%20shares%20tendered"
},
"ocic.liq": {
"l": "Available liquidity, August 31",
"v": "$11.2 billion",
"p": "Cash and borrowing capacity the fund can use right away.",
"k": "SEC filing",
"d": "OCIC Form 8-K shareholder update, October 2026",
"w": "Shareholder update",
"s": "$11.2B of available liquidity",
"u": "https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=%2411.2B%20of%20available%20liquidity"
},
"ocic.na": {
"l": "Loans on non-accrual, June 30",
"v": "0.2% of fair value",
"p": "Loans where the fund has stopped counting interest because payment is doubtful.",
"k": "SEC filing",
"d": "OCIC Form 8-K shareholder update, October 2026",
"w": "Shareholder update",
"s": "limited non-accruals at just 0.2% of fair",
"u": "https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=limited%20non%2Daccruals%20at%20just%200.2%25%20of%20fair"
},
"ocic.rate": {
"l": "Annualized distribution rate, Class I",
"v": "9.20%",
"p": "A year of payouts as a share of NAV. Think of it as the fund's yield.",
"k": "SEC filing",
"d": "OCIC Form 8-K shareholder update, October 2026",
"w": "Shareholder update",
"s": "Annualized distribution rate: Class I: 9.20%",
"u": "https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=Annualized%20distribution%20rate%3A%20Class%20I%3A%209.20%25"
},
"ocic.fl": {
"l": "Floating rate share of debt",
"v": "98%",
"p": "Loans whose interest resets with market rates. Income falls when rates fall.",
"k": "SEC filing",
"d": "OCIC Form 8-K shareholder update, October 2026",
"w": "Shareholder update",
"s": "With 98% of its debt portfolio",
"u": "https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=With%2098%25%20of%20its%20debt%20portfolio"
},
"cclfx.nav": {
"l": "Net assets",
"v": "$30.0 billion",
"p": "What the fund owns minus what it owes. This is the investors' slice.",
"k": "SEC filing",
"d": "CCLFX Form N-CSRS semi-annual report, period ended September 30, 2026",
"w": "Letter to Shareholders",
"s": "to $30.0 billion as of September 30, 2026",
"u": "https://www.sec.gov/Archives/edgar/data/0001735964/000121390026127219/ea0312501-01_ncsrs.htm#:~:text=to%20%2430.0%20billion%20as%20of%20September%2030%2C%202026"
},
"cclfx.nav_py": {
"l": "Net assets, September 30, 2025",
"v": "$31.5 billion",
"p": "Net assets a year earlier.",
"k": "SEC filing",
"d": "CCLFX Form N-CSRS semi-annual report, period ended September 30, 2026",
"w": "Letter to Shareholders",
"s": "decreased from $31.5 billion as of September 30, 2025",
"u": "https://www.sec.gov/Archives/edgar/data/0001735964/000121390026127219/ea0312501-01_ncsrs.htm#:~:text=decreased%20from%20%2431.5%20billion%20as%20of%20September%2030%2C%202025"
},
"cclfx.nav_chg": {
"l": "Drop in net assets over the year",
"v": "4.8%",
"p": "How much the investors' slice shrank in twelve months.",
"k": "SEC filing",
"c": "1 − $30.0 billion ÷ $31.5 billion"
},
"cclfx.navps": {
"l": "NAV per share, October 26, 2026",
"v": "$10.19",
"p": "Value of one share. Interval funds have no stock price, so this is the price for buying and selling.",
"k": "SEC filing",
"d": "CCLFX Form N-23C3A repurchase offer, October 29, 2026",
"w": "Repurchase offer, net asset value",
"s": "was $10.19 per share",
"u": "https://www.sec.gov/Archives/edgar/data/0001735964/000121390026113636/ea0309849-01_n23c3a.htm#:~:text=was%20%2410.19%20per%20share"
},
"cclfx.itd": {
"l": "Annualized return since inception",
"v": "9.17%",
"p": "The average yearly return since the fund began in June of its first year, after fees.",
"k": "SEC filing",
"d": "CCLFX Form N-CSRS semi-annual report, period ended September 30, 2026",
"w": "Letter to Shareholders",
"s": "net annualized return of 9.17%",
"u": "https://www.sec.gov/Archives/edgar/data/0001735964/000121390026127219/ea0312501-01_ncsrs.htm#:~:text=net%20annualized%20return%20of%209.17%25"
},
"cclfx.sd": {
"l": "Annualized volatility since inception",
"v": "1.66%",
"p": "How much returns swing around. Low means steady, partly because private loans are valued infrequently.",
"k": "SEC filing",
"d": "CCLFX Form N-CSRS semi-annual report, period ended September 30, 2026",
"w": "Letter to Shareholders",
"s": "annualized standard deviation of 1.66%",
"u": "https://www.sec.gov/Archives/edgar/data/0001735964/000121390026127219/ea0312501-01_ncsrs.htm#:~:text=annualized%20standard%20deviation%20of%201.66%25"
},
"cclfx.loss": {
"l": "Average yearly realized loss since inception",
"v": "0.08%",
"p": "Money actually lost on loans each year, as a share of the fund.",
"k": "SEC filing",
"d": "CCLFX Form N-CSRS semi-annual report, period ended September 30, 2026",
"w": "Letter to Shareholders",
"s": "low -0.08% annual realized loss rate",
"u": "https://www.sec.gov/Archives/edgar/data/0001735964/000121390026127219/ea0312501-01_ncsrs.htm#:~:text=low%20%2D0.08%25%20annual%20realized%20loss%20rate"
},
"cclfx.ss": {
"l": "Senior secured loans, share of net assets",
"v": "73.8%",
"p": "Loans backed by the borrower's assets and repaid first.",
"k": "SEC filing",
"d": "CCLFX Form N-CSRS semi-annual report, period ended September 30, 2026",
"w": "Schedule of Investments",
"s": "Senior Secured Loans — 73.8%",
"u": "https://www.sec.gov/Archives/edgar/data/0001735964/000121390026127219/ea0312501-01_ncsrs.htm#:~:text=Senior%20Secured%20Loans%20%E2%80%94%2073.8%25"
},
"cclfx.ss_o": {
"l": "Everything else, share of net assets",
"v": "26.2%",
"p": "Everything that is not a senior secured loan, including other credit funds and cash.",
"k": "SEC filing",
"c": "100 − 73.8%"
},
"cclfx.offer": {
"l": "Quarterly repurchase offer",
"v": "5%",
"p": "The fund must offer to buy back at least this much each quarter.",
"k": "SEC filing",
"d": "CCLFX Form N-23C3A repurchase offer, October 29, 2026",
"w": "Repurchase offer",
"s": "up to five percent (5%)",
"u": "https://www.sec.gov/Archives/edgar/data/0001735964/000121390026113636/ea0309849-01_n23c3a.htm#:~:text=up%20to%20five%20percent%20%285%25%29"
},
"cclfx.extra": {
"l": "Optional extra repurchase",
"v": "2%",
"p": "The fund may buy back this much more if requests run high, but doesn't have to.",
"k": "SEC filing",
"d": "CCLFX Form N-23C3A repurchase offer, October 29, 2026",
"w": "Repurchase offer",
"s": "additional two percent (2%)",
"u": "https://www.sec.gov/Archives/edgar/data/0001735964/000121390026113636/ea0309849-01_n23c3a.htm#:~:text=additional%20two%20percent%20%282%25%29"
},
"cclfx.small": {
"l": "Small holdings accepted in full",
"v": "under $2,500",
"p": "Investors with tiny holdings who tender everything may skip the proration.",
"k": "SEC filing",
"d": "CCLFX Form N-23C3A repurchase offer, October 29, 2026",
"w": "Repurchase offer",
"s": "own less than $2,500 worth of shares",
"u": "https://www.sec.gov/Archives/edgar/data/0001735964/000121390026113636/ea0309849-01_n23c3a.htm#:~:text=own%20less%20than%20%242%2C500%20worth%20of%20shares"
},
"cclfx.req": {
"l": "Withdrawal requests, Q4",
"v": "about 15%",
"p": "How much of the fund investors asked to take out in the fourth-quarter offer.",
"k": "News",
"d": "Stock Analysis, citing Bloomberg, December 2026",
"w": "News report citing Bloomberg",
"s": "withdrawal requests of roughly 15%",
"u": "https://stockanalysis.com/news/cliffwater-caps-fund-withdrawals-q4-2026/#:~:text=withdrawal%20requests%20of%20roughly%2015%25"
},
"cclfx.sp": {
"l": "S&P credit rating, after a cut",
"v": "A-",
"p": "S&P lowered the fund's rating one notch, citing higher leverage.",
"k": "News",
"d": "Stock Analysis, citing Bloomberg, December 2026",
"w": "News report citing Bloomberg",
"s": "credit rating one notch to A-",
"u": "https://stockanalysis.com/news/cliffwater-caps-fund-withdrawals-q4-2026/#:~:text=credit%20rating%20one%20notch%20to%20A%2D"
},
"cclfx.rate": {
"l": "Distribution rate, January 31, 2026",
"v": "9.5%",
"p": "A year of payouts as a share of NAV, as of the end of January.",
"k": "Company release",
"d": "Cliffwater fact sheet, February 2026",
"w": "Fund overview, with the date in footnote 4",
"s": "Distribution Rate",
"u": "https://missionwealth.com/wp-content/uploads/2026/03/CCLFX-Fact-Page-Feb-2026.pdf",
"top": true
},
"arcc.nav": {
"l": "Net asset value (stockholders' equity)",
"v": "$13.9 billion",
"p": "What the company owns minus what it owes. This is the investors' slice.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Balance Sheet, total stockholders' equity",
"s": "13,946.0",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R2.htm#:~:text=13%2C946.0"
},
"arcc.navps": {
"l": "NAV per share",
"v": "$19.31",
"p": "NAV divided by shares. ARCC also has a stock price, which can sit above or below this.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Balance Sheet",
"s": "19.31",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R2.htm#:~:text=19.31"
},
"arcc.navps_ye": {
"l": "NAV per share, December 31, 2025",
"v": "$19.94",
"p": "Value of one share at the end of last year.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Balance Sheet",
"s": "19.94",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R2.htm#:~:text=19.94"
},
"arcc.nav_chg": {
"l": "Drop in NAV per share this year",
"v": "3.2%",
"p": "How much the value of one share has fallen since year end, before counting dividends.",
"k": "SEC filing",
"c": "$19.31 ÷ $19.94 − 1"
},
"arcc.shares": {
"l": "Shares outstanding, millions",
"v": "722 million",
"p": "Number of shares at quarter end.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Balance Sheet",
"s": "Shares outstanding at end of period",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R2.htm#:~:text=Shares%20outstanding%20at%20end%20of%20period"
},
"arcc.core": {
"l": "Core EPS, Q3 2026",
"v": "$0.46",
"p": "Profit per share leaving out gains and losses on the value of loans. It shows what the lending itself earned.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Operating Results table",
"s": "Core EPS",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Core%20EPS"
},
"arcc.core_py": {
"l": "Core EPS, Q3 2025",
"v": "$0.50",
"p": "The same measure a year earlier.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Operating Results table",
"s": "Core EPS",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Core%20EPS"
},
"arcc.gaap": {
"l": "GAAP earnings per share, Q3 2026",
"v": "$0.44",
"p": "Official profit per share, including changes in the value of loans.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Income Statement",
"s": "Basic net income per common share",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R4.htm#:~:text=Basic%20net%20income%20per%20common%20share"
},
"arcc.div": {
"l": "Quarterly dividend per share",
"v": "$0.48",
"p": "Cash paid on each share for the quarter. The next dividend was declared at the same amount.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Operating Results table",
"s": "Dividends declared and payable",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Dividends%20declared%20and%20payable"
},
"arcc.cover": {
"l": "Core EPS as a share of the dividend",
"v": "96%",
"p": "Anything less than the full dividend means the quarter's lending profit did not cover it.",
"k": "SEC filing",
"c": "$0.46 ÷ $0.48"
},
"arcc.rate": {
"l": "Annualized dividend as a share of NAV",
"v": "9.9%",
"p": "Four quarterly dividends divided by NAV per share. The yield on the stock price will be different.",
"k": "SEC filing",
"c": "4 × $0.48 ÷ $19.31"
},
"arcc.nii": {
"l": "Net investment income, Q3 2026",
"v": "$328 million",
"p": "Interest and fees collected, minus interest paid, fees and other costs.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Income Statement",
"s": "328.0",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R4.htm#:~:text=328.0"
},
"arcc.wavg": {
"l": "Average shares in the quarter, millions",
"v": "720 million",
"p": "Used to turn total profit into profit per share.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Income Statement",
"s": "Basic weighted average shares of common stock outstanding",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R4.htm#:~:text=Basic%20weighted%20average%20shares%20of%20common%20stock%20outstanding"
},
"arcc.niips": {
"l": "Net investment income per share",
"v": "$0.46",
"p": "Net investment income divided by average shares.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Operating Results table",
"s": "Net investment income",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Net%20investment%20income"
},
"arcc.port": {
"l": "Investments at fair value",
"v": "$29.2 billion",
"p": "Current estimated value of all loans and stakes.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Balance Sheet",
"s": "29,212.6",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R2.htm#:~:text=29%2C212.6"
},
"arcc.cos": {
"l": "Portfolio companies",
"v": "636",
"p": "How many businesses it lends to or owns part of. More names means one default hurts less.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio Information table",
"s": "Number of portfolio company investments",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Number%20of%20portfolio%20company%20investments"
},
"arcc.na": {
"l": "Loans on non-accrual, at cost",
"v": "2.4%",
"p": "Loans where the lender has stopped counting interest because payment is doubtful. The private credit version of bad loans.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio quality discussion",
"s": "represented 2.4% of the total investments at amortized cost",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=represented%202.4%25%20of%20the%20total%20investments%20at%20amortized%20cost"
},
"arcc.na_ye": {
"l": "Loans on non-accrual at cost, December 31, 2025",
"v": "1.8%",
"p": "The same measure at the end of last year.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio quality discussion",
"s": "and 1.8% at amortized cost",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=and%201.8%25%20at%20amortized%20cost"
},
"arcc.grade": {
"l": "Average portfolio grade",
"v": "3.1",
"p": "Ares scores each investment on a four-step scale. The top step is least risky, and the third means performing as expected.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio quality discussion",
"s": "weighted average grade of the portfolio at fair value was 3.1",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=weighted%20average%20grade%20of%20the%20portfolio%20at%20fair%20value%20was%203.1"
},
"arcc.yld": {
"l": "Average yield on debt investments, at cost",
"v": "10.6%",
"p": "The average interest rate its borrowers pay.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio Information table",
"s": "At amortized cost",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=At%20amortized%20cost"
},
"arcc.float": {
"l": "Floating-rate share of portfolio",
"v": "70%",
"p": "Loans whose interest resets with market rates. When rates fall, income falls.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio Information table",
"s": "Percentage of floating rate securities",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Percentage%20of%20floating%20rate%20securities"
},
"arcc.new": {
"l": "New commitments, Q3",
"v": "$2.1 billion",
"p": "New lending agreed in the quarter.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio Activity table",
"s": "Gross commitments",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Gross%20commitments"
},
"arcc.exit": {
"l": "Commitments exited, Q3",
"v": "$2.5 billion",
"p": "Loans repaid or sold in the quarter.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio Activity table",
"s": "Exits of commitments",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Exits%20of%20commitments"
},
"arcc.lev": {
"l": "Debt to equity",
"v": "1.11x",
"p": "Dollars borrowed for each dollar of investor money. This is not the same formula as the leverage percentage used by the real estate funds.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Balance sheet table",
"s": "Debt/equity ratio",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Debt%2Fequity%20ratio"
},
"arcc.prin": {
"l": "Debt owed (principal)",
"v": "$15.5 billion",
"p": "The face amount the company has to repay. The balance sheet shows a slightly lower accounting value.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Liquidity and Capital Resources",
"s": "$15.5 billion in total aggregate principal amount",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=%2415.5%20billion%20in%20total%20aggregate%20principal%20amount"
},
"arcc.liq": {
"l": "Available borrowings",
"v": "$6.9 billion",
"p": "Credit it can still draw, subject to limits in its loan agreements.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Liquidity and Capital Resources",
"s": "approximately $6.9 billion available for additional borrowings",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=approximately%20%246.9%20billion%20available%20for%20additional%20borrowings"
},
"arcc.m1": {
"l": "First lien loans",
"v": "58%",
"p": "First in line to be repaid if a borrower fails. The safest type here.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Asset class table",
"s": "First lien senior secured loans",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=First%20lien%20senior%20secured%20loans"
},
"arcc.m2": {
"l": "Second lien loans",
"v": "4%",
"p": "Second in line to be repaid.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Asset class table",
"s": "Second lien senior secured loans",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Second%20lien%20senior%20secured%20loans"
},
"arcc.x1": {
"l": "Senior direct lending certificates",
"v": "4%",
"p": "A stake in a joint lending program.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Asset class table",
"s": "Subordinated certificates of the SDLP",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Subordinated%20certificates%20of%20the%20SDLP"
},
"arcc.x2": {
"l": "Senior subordinated loans",
"v": "7%",
"p": "Repaid after the lien loans, so they pay a higher rate.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Asset class table",
"s": "Senior subordinated loans",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Senior%20subordinated%20loans"
},
"arcc.x3": {
"l": "Preferred equity",
"v": "8%",
"p": "Sits between debt and ordinary ownership.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Asset class table",
"s": "Preferred equity",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Preferred%20equity"
},
"arcc.m3": {
"l": "Ivy Hill Asset Management",
"v": "10%",
"p": "A loan manager that Ares Capital owns.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Asset class table",
"s": "Ivy Hill Asset Management",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Ivy%20Hill%20Asset%20Management"
},
"arcc.x4": {
"l": "Other equity",
"v": "9%",
"p": "Ownership stakes in companies.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Asset class table",
"s": "Other equity",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Other%20equity"
},
"arcc.m4": {
"l": "Subordinated debt and certificates",
"v": "11%",
"p": "The two lower-ranked debt lines added together.",
"k": "SEC filing",
"c": "4% + 7%"
},
"arcc.m5": {
"l": "Preferred and other equity",
"v": "17%",
"p": "The two ownership lines added together.",
"k": "SEC filing",
"c": "8% + 9%"
},
"arcc.own": {
"l": "Total assets",
"v": "$30.6 billion",
"p": "Everything the company owns.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Balance Sheet",
"s": "30,596",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R2.htm#:~:text=30%2C596"
},
"arcc.owe": {
"l": "Debt on the balance sheet",
"v": "$15.1 billion",
"p": "Borrowed money at its accounting value.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Balance Sheet",
"s": "15,124",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R2.htm#:~:text=15%2C124"
},
"arcc.tl": {
"l": "Total liabilities",
"v": "$16.65 billion",
"p": "Everything the company owes.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Balance Sheet",
"s": "16,650",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R2.htm#:~:text=16%2C650"
},
"arcc.oth": {
"l": "Other liabilities",
"v": "$1.5 billion",
"p": "Fees, trades not yet settled and other bills.",
"k": "SEC filing",
"c": "$16.65 billion − $15.1 billion"
},
"arcc.rl_pr": {
"l": "Net realized losses in the earnings release",
"v": "$52 million",
"p": "Losses locked in by selling or restructuring, including early debt repayment.",
"k": "SEC filing",
"d": "ARCC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Operating Results table",
"s": "Net realized gains (losses)",
"u": "https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Net%20realized%20gains%20%28losses%29"
},
"arcc.rl_is": {
"l": "Net realized losses in the 10-Q",
"v": "$50 million",
"p": "Losses locked in by selling or restructuring investments.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Income Statement",
"s": "(50.0)",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R4.htm#:~:text=%2850.0%29"
},
"arcc.rl_ext": {
"l": "Loss on early debt repayment",
"v": "$2 million",
"p": "Cost of retiring its own debt early. The 10-Q lists it on a separate line.",
"k": "SEC filing",
"d": "ARCC Form 10-Q, Q3 2026",
"w": "Income Statement",
"s": "extinguishment of debt",
"u": "https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R4.htm#:~:text=extinguishment%20of%20debt"
},
"obdc.navps": {
"l": "NAV per share",
"v": "$14.32",
"p": "What one share would be worth if the company sold everything at today's values and paid its debts.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Select Financial Highlights",
"s": "Net asset value per share",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Net%20asset%20value%20per%20share"
},
"obdc.navps_q2": {
"l": "NAV per share, June 30",
"v": "$14.26",
"p": "The same figure a quarter earlier.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Select Financial Highlights",
"s": "Net asset value per share",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Net%20asset%20value%20per%20share"
},
"obdc.nav": {
"l": "Net assets",
"v": "$7.0 billion",
"p": "What the company owns minus what it owes.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Statements of Assets and Liabilities",
"s": "Total Net Assets",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Total%20Net%20Assets"
},
"obdc.inv": {
"l": "Investments at fair value",
"v": "$15.1 billion",
"p": "Current estimated value of all loans and stakes.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio composition",
"s": "Total investments at fair value",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Total%20investments%20at%20fair%20value"
},
"obdc.cos": {
"l": "Portfolio companies",
"v": "233",
"p": "How many businesses it lends to.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio composition",
"s": "investments in 233 portfolio companies",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=investments%20in%20233%20portfolio%20companies"
},
"obdc.anii": {
"l": "Adjusted net investment income per share",
"v": "$0.33",
"p": "Lending profit per share, leaving out some one-time items.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Non-GAAP reconciliation",
"s": "Adjusted net investment income per share",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Adjusted%20net%20investment%20income%20per%20share"
},
"obdc.div": {
"l": "Dividends declared per share, Q3",
"v": "$0.32",
"p": "Cash declared on each share for the quarter.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Highlights",
"s": "Dividends declared totaled $0.32 per share",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Dividends%20declared%20totaled%20%240.32%20per%20share"
},
"obdc.base": {
"l": "Base dividend per share",
"v": "$0.31",
"p": "The regular part of the dividend.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Highlights",
"s": "Base dividend declared per share",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Base%20dividend%20declared%20per%20share"
},
"obdc.sup": {
"l": "Supplemental dividend per share",
"v": "$0.01",
"p": "An extra payout on top of the base dividend.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Highlights",
"s": "supplemental dividend of $0.01 per share",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=supplemental%20dividend%20of%20%240.01%20per%20share"
},
"obdc.cover": {
"l": "Adjusted income as a share of the dividend",
"v": "103%",
"p": "Above one hundred percent means the quarter's lending profit covered the dividend.",
"k": "SEC filing",
"c": "$0.33 ÷ $0.32"
},
"obdc.rate": {
"l": "Annualized dividend as a share of NAV",
"v": "8.9%",
"p": "Four quarters of dividends divided by NAV per share. The yield on the stock price will differ.",
"k": "SEC filing",
"c": "4 × $0.32 ÷ $14.32"
},
"obdc.nde": {
"l": "Net debt to equity",
"v": "1.13x",
"p": "Borrowing minus cash, for each dollar of investor money.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Select Financial Highlights",
"s": "Net debt-to-equity",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Net%20debt%2Dto%2Dequity"
},
"obdc.na": {
"l": "Loans on non-accrual, at cost",
"v": "2.9%",
"p": "Loans where the company has stopped counting interest because payment is doubtful.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Highlights",
"s": "represented 2.9% and 0.8% of the portfolio",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=represented%202.9%25%20and%200.8%25%20of%20the%20portfolio"
},
"obdc.na_fv": {
"l": "Loans on non-accrual, at fair value",
"v": "0.8%",
"p": "The same loans at today's estimated value.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Highlights",
"s": "represented 2.9% and 0.8% of the portfolio",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=represented%202.9%25%20and%200.8%25%20of%20the%20portfolio"
},
"obdc.fl": {
"l": "First-lien loans at fair value",
"v": "$11.0 billion",
"p": "Loans repaid first if a borrower fails.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio composition",
"s": "First-lien senior secured debt",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=First%2Dlien%20senior%20secured%20debt"
},
"obdc.fl_pct": {
"l": "First-lien share of the portfolio",
"v": "73.1%",
"p": "First-lien loans as a share of all investments.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio composition",
"s": "First-lien senior secured debt",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=First%2Dlien%20senior%20secured%20debt"
},
"obdc.fl_o": {
"l": "Everything else",
"v": "26.9%",
"p": "Lower-ranked loans and equity stakes.",
"k": "SEC filing",
"c": "100 − 73.1%"
},
"obdc.yld": {
"l": "Average yield on accruing debt",
"v": "10.1%",
"p": "The average interest rate on loans that are paying.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio composition",
"s": "Weighted average total yield of accruing debt",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Weighted%20average%20total%20yield%20of%20accruing%20debt"
},
"obdc.new": {
"l": "New investment commitments, Q3",
"v": "$891.1 million",
"p": "New lending agreed in the quarter.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio and investment activity",
"s": "Total new investment commitments",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Total%20new%20investment%20commitments"
},
"obdc.rep": {
"l": "Investments sold or repaid, Q3",
"v": "$633.9 million",
"p": "Loans paid back or sold in the quarter.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Portfolio and investment activity",
"s": "Total principal amount of investments sold or repaid",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Total%20principal%20amount%20of%20investments%20sold%20or%20repaid"
},
"obdc.cash": {
"l": "Cash and restricted cash",
"v": "$373 million",
"p": "Cash on hand.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Liquidity and Capital Resources",
"s": "$373 million in cash and restricted cash",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=%24373%20million%20in%20cash%20and%20restricted%20cash"
},
"obdc.debtp": {
"l": "Debt outstanding (principal)",
"v": "$8.3 billion",
"p": "The face amount the company has to repay.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Liquidity and Capital Resources",
"s": "$8.3 billion in total principal value of debt outstanding",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=%248.3%20billion%20in%20total%20principal%20value%20of%20debt%20outstanding"
},
"obdc.undrawn": {
"l": "Undrawn borrowing capacity",
"v": "$3.2 billion",
"p": "Credit it can still draw.",
"k": "SEC filing",
"d": "OBDC Q3 2026 earnings release (Form 8-K exhibit)",
"w": "Liquidity and Capital Resources",
"s": "$3.2 billion of undrawn capacity",
"u": "https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=%243.2%20billion%20of%20undrawn%20capacity"
},
"pld.cffo": {
"l": "Core FFO per share, Q3",
"v": "$1.60",
"p": "Funds from operations, adjusted: the REIT version of profit per share, leaving out depreciation and one-offs.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Highlights",
"s": "per diluted share was $1.60",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=per%20diluted%20share%20was%20%241.60"
},
"pld.cffo_py": {
"l": "Core FFO per share, Q3 2025",
"v": "$1.49",
"p": "The same measure a year earlier.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Highlights",
"s": "compared with $1.49 for the same period",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=compared%20with%20%241.49%20for%20the%20same%20period"
},
"pld.growth": {
"l": "Core FFO growth from a year ago",
"v": "7.4%",
"p": "How much more Prologis earned per share than a year earlier.",
"k": "SEC filing",
"c": "$1.60 ÷ $1.49 − 1"
},
"pld.occ": {
"l": "Average occupancy",
"v": "95.1%",
"p": "How full the warehouses were, on average, during the quarter.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Operating performance",
"s": "Average Occupancy",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=Average%20Occupancy"
},
"pld.ssnoi": {
"l": "Cash same store NOI growth",
"v": "5.9%",
"p": "Growth in cash income from buildings owned a year ago and today.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Operating performance",
"s": "Cash Same Store NOI* Growth",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=Cash%20Same%20Store%20NOI%2A%20Growth"
},
"pld.rent": {
"l": "Net effective rent change",
"v": "38.0%",
"p": "How much higher rents on newly signed leases are than on the leases they replace.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Operating performance",
"s": "Net Effective Rent Change",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=Net%20Effective%20Rent%20Change"
},
"pld.dmc": {
"l": "Debt as a share of market value",
"v": "23.9%",
"p": "Debt compared with debt plus the value of all its stock.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Balance sheet strength and liquidity",
"s": "debt as a percentage of total market capitalization was 23.9%",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=debt%20as%20a%20percentage%20of%20total%20market%20capitalization%20was%2023.9%25"
},
"pld.debitda": {
"l": "Debt to adjusted EBITDA",
"v": "4.5x",
"p": "Years of operating earnings it would take to repay its debt. Lower is safer.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Balance sheet strength and liquidity",
"s": "Debt-to-Adjusted EBITDA* was 4.5x",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=Debt%2Dto%2DAdjusted%20EBITDA%2A%20was%204.5x"
},
"pld.liq": {
"l": "Available liquidity",
"v": "$8.8 billion",
"p": "Cash and borrowing capacity it can use right away.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Balance sheet strength and liquidity",
"s": "Total available liquidity was approximately $8.8 billion",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=Total%20available%20liquidity%20was%20approximately%20%248.8%20billion"
},
"pld.rint": {
"l": "Average interest rate on debt",
"v": "3.3%",
"p": "What it pays on its borrowing, on average.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Balance sheet strength and liquidity",
"s": "share of total debt was 3.3%",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=share%20of%20total%20debt%20was%203.3%25"
},
"pld.term": {
"l": "Average debt term",
"v": "7.6 years",
"p": "How long until its debt comes due, on average.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Balance sheet strength and liquidity",
"s": "weighted average term of 7.6 years",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=weighted%20average%20term%20of%207.6%20years"
},
"pld.g_lo": {
"l": "Full-year core FFO guidance, low end",
"v": "$6.25",
"p": "The bottom of management's forecast for the year.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Guidance",
"s": "Core FFO attributable to common stockholders/unitholders",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=Core%20FFO%20attributable%20to%20common%20stockholders%2Funitholders"
},
"pld.g_hi": {
"l": "Full-year core FFO guidance, high end",
"v": "$6.29",
"p": "The top of management's forecast for the year.",
"k": "SEC filing",
"d": "Prologis Q3 2026 press release (Form 8-K exhibit)",
"w": "Guidance",
"s": "Core FFO attributable to common stockholders/unitholders",
"u": "https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=Core%20FFO%20attributable%20to%20common%20stockholders%2Funitholders"
},
"pld.div": {
"l": "Dividends per share, Q3",
"v": "$1.07",
"p": "Cash paid on each share for the quarter.",
"k": "Company release",
"d": "Prologis Q3 2026 press release (PR Newswire copy on Morningstar)",
"w": "Financial results table",
"s": "Dividends and distributions per common share/unit",
"u": "https://www.morningstar.com/news/pr-newswire/20261015sf72669/prologis-reports-third-quarter-2026-results#:~:text=Dividends%20and%20distributions%20per%20common%20share%2Funit"
},
"pld.payout": {
"l": "Dividend as a share of core FFO",
"v": "67%",
"p": "Below one hundred percent means earnings cover the dividend with room to spare.",
"k": "Company release",
"c": "$1.07 ÷ $1.60"
},
"pld.eq": {
"l": "Total stockholders' equity",
"v": "$55.9 billion",
"p": "Book value of what shareholders own. The stock market values it differently.",
"k": "Company release",
"d": "Prologis Q3 2026 press release (PR Newswire copy on Morningstar)",
"w": "Balance sheet",
"s": "55,909,034",
"u": "https://www.morningstar.com/news/pr-newswire/20261015sf72669/prologis-reports-third-quarter-2026-results#:~:text=55%2C909%2C034"
},
"o.affo": {
"l": "AFFO per share, Q3",
"v": "$1.12",
"p": "Adjusted funds from operations: a cash-style profit per share that leaves out depreciation and write-downs.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Company highlights",
"s": "AFFO increased 3.7% to $1.12 per share",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=AFFO%20increased%203.7%25%20to%20%241.12%20per%20share"
},
"o.affo_py": {
"l": "AFFO per share, Q3 2025",
"v": "$1.08",
"p": "The same measure a year earlier.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Select financial results",
"s": "$1.08",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm",
"top": true
},
"o.g": {
"l": "AFFO growth from a year ago",
"v": "3.7%",
"p": "How much more cash profit per share than a year earlier.",
"k": "SEC filing",
"c": "$1.12 ÷ $1.08 − 1"
},
"o.g_st": {
"l": "Stated AFFO growth",
"v": "3.7%",
"p": "The growth rate as the company reported it.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Company highlights",
"s": "AFFO increased 3.7% to $1.12 per share",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=AFFO%20increased%203.7%25%20to%20%241.12%20per%20share"
},
"o.occ": {
"l": "Occupancy",
"v": "98.8%",
"p": "How much of its space has a tenant.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Real estate portfolio update",
"s": "portfolio occupancy was 98.8%",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=portfolio%20occupancy%20was%2098.8%25"
},
"o.props": {
"l": "Properties",
"v": "15,536",
"p": "Number of buildings it owns or has a stake in.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Real estate portfolio update",
"s": "owned or held interests in 15,536 properties",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=owned%20or%20held%20interests%20in%2015%2C536%20properties"
},
"o.clients": {
"l": "Tenants",
"v": "1,842",
"p": "Number of companies renting from it.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Real estate portfolio update",
"s": "leased to 1,842 clients",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=leased%20to%201%2C842%20clients"
},
"o.inds": {
"l": "Industries",
"v": "96",
"p": "Number of industries its tenants are in.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Real estate portfolio update",
"s": "doing business in 96 industries",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=doing%20business%20in%2096%20industries"
},
"o.adiv": {
"l": "Annualized dividend per share",
"v": "$3.258",
"p": "The current monthly dividend, times twelve.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Dividend increase",
"s": "was $3.258 per share",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=was%20%243.258%20per%20share"
},
"o.qdiv": {
"l": "Dividends paid per share, Q3",
"v": "$0.813",
"p": "Three monthly dividends paid in the quarter.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Dividend increase",
"s": "increased 0.7% to $0.813",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=increased%200.7%25%20to%20%240.813"
},
"o.payout": {
"l": "Dividends as a share of AFFO",
"v": "73%",
"p": "Below one hundred percent means cash profit covers the dividend with room to spare.",
"k": "SEC filing",
"c": "$0.813 ÷ $1.12"
},
"o.nde": {
"l": "Net debt to adjusted EBITDAre",
"v": "5.4x",
"p": "Years of operating earnings it would take to repay its debt. Lower is safer.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Adjusted EBITDAre table",
"s": "Net Debt/Annualized Pro Forma Adjusted EBITDAre",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=Net%20Debt%2FAnnualized%20Pro%20Forma%20Adjusted%20EBITDAre"
},
"o.liq": {
"l": "Available liquidity",
"v": "$5.4 billion",
"p": "Cash and borrowing capacity it can use right away.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Liquidity and capital markets",
"s": "$5.4 billion total available liquidity",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=%245.4%20billion%20total%20available%20liquidity"
},
"o.inv": {
"l": "Investments, Q3",
"v": "$2.6 billion",
"p": "Money put into new properties and loans in the quarter.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Investment summary",
"s": "Total investments",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=Total%20investments"
},
"o.yld": {
"l": "Initial cash yield on new investments",
"v": "6.8%",
"p": "First-year cash income divided by the price paid.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Company highlights",
"s": "Initial Weighted Average Cash Yield of 6.8%",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=Initial%20Weighted%20Average%20Cash%20Yield%20of%206.8%25"
},
"o.imp": {
"l": "Impairments, Q3",
"v": "$111.6 million",
"p": "Write-downs on properties no longer expected to earn back their book value.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Statements of income",
"s": "111,645",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=111%2C645"
},
"o.imp_py": {
"l": "Impairments, Q3 2025",
"v": "$75.4 million",
"p": "The same measure a year earlier.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Statements of income",
"s": "75,391",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=75%2C391"
},
"o.g_lo": {
"l": "Full-year AFFO guidance, low end",
"v": "$4.45",
"p": "The bottom of management's forecast for the year.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Company highlights, CEO comments",
"s": "raising our 2026 AFFO per share guidance",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=raising%20our%202026%20AFFO%20per%20share%20guidance"
},
"o.g_hi": {
"l": "Full-year AFFO guidance, high end",
"v": "$4.46",
"p": "The top of management's forecast for the year.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Company highlights, CEO comments",
"s": "raising our 2026 AFFO per share guidance",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=raising%20our%202026%20AFFO%20per%20share%20guidance"
},
"o.recap": {
"l": "Rent recapture rate",
"v": "103.5%",
"p": "New rent on re-leased space compared with the old rent.",
"k": "SEC filing",
"d": "Realty Income Q3 2026 press release (Form 8-K exhibit)",
"w": "Company highlights",
"s": "Rent Recapture Rate of 103.5%",
"u": "https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=Rent%20Recapture%20Rate%20of%20103.5%25"
}
},
"models": {
"breit": {
"name": "Blackstone Real Estate Income Trust",
"first": "nav",
"v": 88636.059,
"nav": 57742.125,
"ps": 14.6488,
"own": 122611.264,
"cap": 5.4,
"loss": false,
"exit": {
"cap": 5,
"unit": "%"
}
},
"sreit": {
"name": "Starwood Real Estate Income Trust",
"first": "nav",
"v": 20907.043,
"nav": 7866.777,
"ps": 19.16,
"own": 20907.043,
"cap": 5.5,
"loss": false,
"exit": {
"cap": 5,
"unit": " million"
}
},
"jllipt": {
"name": "JLL Income Property Trust",
"first": "nav",
"exit": {
"cap": 5,
"unit": "%"
}
},
"areit": {
"name": "Ares Real Estate Income Trust",
"first": "nav",
"exit": {
"cap": 2,
"unit": "%"
}
},
"bcred": {
"name": "Blackstone Private Credit Fund",
"first": "nav",
"v": 75568.564,
"nav": 41130.44,
"ps": 23.51,
"own": 79133.867,
"cap": null,
"loss": true,
"exit": {
"cap": 5,
"unit": "%"
}
},
"ocic": {
"name": "Blue Owl Credit Income Corp.",
"first": "nav",
"v": 35114.107,
"nav": 17979.173,
"ps": 9.17,
"own": 36376.906,
"cap": null,
"loss": true,
"exit": {
"cap": 5,
"unit": "%"
}
},
"cclfx": {
"name": "Cliffwater Corporate Lending Fund",
"first": "nav",
"exit": {
"cap": 5,
"unit": "%"
}
},
"arcc": {
"name": "Ares Capital Corporation",
"first": "nav",
"v": 29212.6,
"nav": 13946.0,
"ps": 19.31,
"own": 30596.0,
"cap": null,
"loss": true
},
"obdc": {
"name": "Blue Owl Capital Corporation",
"first": "navps",
"v": 15095.927,
"nav": 7014.902,
"ps": 14.32,
"own": null,
"cap": null,
"loss": true
},
"pld": {
"name": "Prologis",
"first": "cffo"
},
"o": {
"name": "Realty Income",
"first": "affo"
}
},
"funds": [
{
"id": "breit",
"deep": true,
"name": "Blackstone Real Estate Income Trust",
"ticker": "BREIT",
"type": "Private REIT",
"focus": "Rental housing, data centers and warehouses",
"asof": "September 30, 2026",
"status": "Open",
"note": "Every request was met, but some properties were written down and AFFO fell.",
"m": {
"size": [
"$57.7 billion NAV",
"https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=57%2C742%2C125",
"breit.nav"
],
"navps": [
"$14.65, Class I",
"https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=14.6488",
"breit.navps"
],
"pay": [
"4.6% of NAV",
"https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm",
"breit.rate"
],
"lev": [
"43% leverage ratio",
"https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm",
"breit.lev"
],
"exit": [
"All requests met, 1.6% of NAV, limit 5% of NAV",
"https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=56%2C053%2C091",
"breit.rep_pct"
],
"cover": [
"98% from operating cash flow, nine months",
"https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=1%2C767%2C167",
"breit.cover"
],
"risk": [
"$496.7 million of impairments this quarter",
"https://www.sec.gov/Archives/edgar/data/0001662972/000166297226000167/breit-20260930.htm#:~:text=496%2C681",
"breit.imp"
]
},
"sec": [
40,
40
],
"sizeB": 57.74,
"payPct": 4.6,
"req": {
"v": 1.6,
"lim": 5.0,
"f": "breit.rep_pct",
"show": "1.6%",
"limtext": null
}
},
{
"id": "sreit",
"deep": true,
"name": "Starwood Real Estate Income Trust",
"ticker": "SREIT",
"type": "Private REIT",
"focus": "Mostly apartments",
"asof": "September 30, 2026",
"status": "Mostly closed",
"note": "Only hardship and very small accounts can cash out, and AFFO has nearly vanished.",
"m": {
"size": [
"$7.87 billion NAV",
"https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=7%2C866%2C777",
"sreit.nav"
],
"navps": [
"$19.16, Class I",
"https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=19.16",
"sreit.navps"
],
"pay": [
"4.8% of NAV",
"https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"sreit.rate"
],
"lev": [
"54% leverage ratio",
"https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm",
"sreit.lev"
],
"exit": [
"Only death, disability and very small accounts, up to $5.0 million a month for each group",
"https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=%245.0%20million%20per%20month",
"sreit.cap"
],
"cover": [
"77% from operating cash flow, nine months",
"https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=224%2C728",
"sreit.cover"
],
"risk": [
"AFFO of $4.0 million, from $58.3 million a year ago",
"https://www.sec.gov/Archives/edgar/data/0001711929/000119312526457735/ck0001711929-20260930.htm#:~:text=3%2C987",
"sreit.affo"
]
},
"sec": [
36,
36
],
"sizeB": 7.87,
"payPct": 4.8
},
{
"id": "jllipt",
"deep": true,
"name": "JLL Income Property Trust",
"ticker": "JLLIPT",
"type": "Private REIT",
"focus": "Warehouses, apartments and healthcare",
"asof": "September 30, 2026",
"status": "Open",
"note": "Paid every request, but total NAV has slipped since year end.",
"m": {
"size": [
"$2.27 billion NAV",
"https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=2%2C273%2C217",
"jllipt.nav"
],
"navps": [
"$11.27, Class A",
"https://www.crowdfundedwealth.com/articles/jll-income-property-trust-10-q-q3-2026-nav-repurchases#:~:text=11.27",
"jllipt.navps"
],
"pay": [
"4.74% of NAV, Class A",
"https://s3.us-east-1.amazonaws.com/jllipt/uploads/literature/Stockholder-Communications/Stockholder-Letter-Q3-2026.pdf",
"jllipt.rate"
],
"lev": [
"32% leverage ratio",
"https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=leverage%20ratio%20was%2032%25",
"jllipt.lev"
],
"exit": [
"All requests met, 65% of the quarterly limit",
"https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=75%2C004",
"jllipt.used"
],
"cover": [
"Quarter's return of 1.49%, mostly income",
"https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm",
"jllipt.ret"
],
"risk": [
"Total NAV down 4.8% since year end",
"https://www.sec.gov/Archives/edgar/data/1314152/000131415226000226/jllipt-20260930.htm#:~:text=2%2C273%2C217",
"jllipt.nav_chg"
]
},
"sec": [
24,
29
],
"sizeB": 2.27,
"payPct": 4.7,
"req": {
"v": 3.2471232022719994,
"lim": 5,
"f": "jllipt.req",
"show": "3.2%",
"limtext": null
}
},
{
"id": "areit",
"deep": true,
"name": "Ares Real Estate Income Trust",
"ticker": "AREIT",
"type": "Private REIT",
"focus": "Apartments, warehouses and retail",
"asof": "September 30, 2026",
"status": "Open",
"note": "Paid every request and grew fast, but operations covered little of the payout.",
"m": {
"size": [
"$3.95 billion NAV",
"https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=Aggregate%20Fund%20NAV",
"areit.nav"
],
"navps": [
"$8.28",
"https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=NAV%20Per%20Fund%20Interest",
"areit.navps"
],
"pay": [
"About 5.1% of NAV",
"https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=0.10616",
"areit.rate"
],
"lev": [
"35% leverage ratio",
"https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=We%20had%20leverage%20of%2035%25",
"areit.lev"
],
"exit": [
"All requests met, about 0.7% of NAV",
"https://www.sec.gov/Archives/edgar/data/0001327978/000162828026066024/are-20260930.htm#:~:text=respectively%2C%20was%20%2427%20million",
"areit.req"
],
"cover": [
"16% from operating cash flow, nine months",
"https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=22%2C444",
"areit.cover"
],
"risk": [
"Net loss of $67.5 million in the quarter",
"https://www.sec.gov/Archives/edgar/data/0001327978/000162828026073505/are-20260930.htm#:~:text=%2867%2C480%29",
"areit.loss"
]
},
"sec": [
28,
28
],
"sizeB": 3.95,
"payPct": 5.1,
"req": {
"v": 0.6829516055433411,
"lim": null,
"f": "areit.req",
"show": "0.7%",
"limtext": "Monthly limit 2% of NAV"
}
},
{
"id": "bcred",
"deep": true,
"name": "Blackstone Private Credit Fund",
"ticker": "BCRED",
"type": "Private credit",
"focus": "Loans to large companies",
"asof": "September 30, 2026",
"status": "Capped",
"note": "Requests ran about twice the limit, and NAV per share fell this year.",
"m": {
"size": [
"$41.1 billion net assets",
"https://www.sec.gov/Archives/edgar/data/1803498/000180349826000063/R2.htm#:~:text=41%2C130%2C440",
"bcred.nav"
],
"navps": [
"$23.51, Class I",
"https://www.sec.gov/Archives/edgar/data/1803498/000180349826000063/R2.htm#:~:text=23.51",
"bcred.navps"
],
"pay": [
"9.2% of NAV, Class I",
"https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=currently%20delivering%20a%209.2%25%20annualized%20distribution%20rate",
"bcred.rate"
],
"lev": [
"0.85x debt to equity",
"https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=conservative%20leverage%20of%200.85x",
"bcred.lev"
],
"exit": [
"Requests about 10% of shares, limit 5%",
"https://www.bnnbloomberg.ca/business/company-news/2026/09/03/blackstone-private-credit-fund-maintains-5-cap-as-redemption-requests-remain-high#:~:text=about%2010%20per%20cent",
"bcred.req_pct"
],
"cover": [
"Class I returned 1.7% in the quarter",
"https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=1.7%25%20total%20net%20return%20%28Class%20I%29",
"bcred.retq"
],
"risk": [
"Non-accruals 2.7% at cost, 1.7% at fair value",
"https://www.sec.gov/Archives/edgar/data/0001803498/000180349826000059/bcred-20261103.htm#:~:text=non%2Daccruals%20were%202.7%25%20at%20cost",
"bcred.na"
]
},
"sec": [
21,
23
],
"sizeB": 41.13,
"payPct": 9.2,
"req": {
"v": 10,
"lim": 5,
"f": "bcred.req_pct",
"show": "about 10%",
"limtext": null
}
},
{
"id": "ocic",
"deep": true,
"name": "Blue Owl Credit Income Corp.",
"ticker": "OCIC",
"type": "Private credit",
"focus": "Loans to large companies",
"asof": "September 30, 2026",
"status": "Capped",
"note": "Requests were over three times the limit, though easing each quarter.",
"m": {
"size": [
"$18.0 billion net assets",
"https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R2.htm#:~:text=17%2C979%2C173",
"ocic.nav"
],
"navps": [
"$9.17, Class I",
"https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R2.htm#:~:text=9.17",
"ocic.navps"
],
"pay": [
"9.20% of NAV, Class I",
"https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=Annualized%20distribution%20rate%3A%20Class%20I%3A%209.20%25",
"ocic.rate"
],
"lev": [
"0.93x debt to net assets",
"https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R2.htm#:~:text=16%2C789%2C517",
"ocic.de"
],
"exit": [
"Requests 16.8% of shares, limit 5%",
"https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=16.8%25",
"ocic.req_pct"
],
"cover": [
"Net investment income of $429.5 million in the quarter",
"https://www.sec.gov/Archives/edgar/data/1812554/000181255426000060/R4.htm#:~:text=429%2C547",
"ocic.nii"
],
"risk": [
"Non-accruals 0.2% of fair value",
"https://www.sec.gov/Archives/edgar/data/0001812554/000119312526411315/d136475dex991.htm#:~:text=limited%20non%2Daccruals%20at%20just%200.2%25%20of%20fair",
"ocic.na"
]
},
"sec": [
20,
20
],
"sizeB": 17.98,
"payPct": 9.2,
"req": {
"v": 16.8,
"lim": 5,
"f": "ocic.req_pct",
"show": "16.8%",
"limtext": null
}
},
{
"id": "cclfx",
"deep": true,
"name": "Cliffwater Corporate Lending Fund",
"ticker": "CCLFX",
"type": "Interval fund",
"focus": "Corporate loans across many managers",
"asof": "September 30, 2026",
"status": "Capped",
"note": "Requests ran about three times the quarterly offer, and S&P cut its rating.",
"m": {
"size": [
"$30.0 billion net assets",
"https://www.sec.gov/Archives/edgar/data/0001735964/000121390026127219/ea0312501-01_ncsrs.htm#:~:text=to%20%2430.0%20billion%20as%20of%20September%2030%2C%202026",
"cclfx.nav"
],
"navps": [
"$10.19, October",
"https://www.sec.gov/Archives/edgar/data/0001735964/000121390026113636/ea0309849-01_n23c3a.htm#:~:text=was%20%2410.19%20per%20share",
"cclfx.navps"
],
"pay": [
"9.5% distribution rate, January",
"https://missionwealth.com/wp-content/uploads/2026/03/CCLFX-Fact-Page-Feb-2026.pdf",
"cclfx.rate"
],
"exit": [
"about 15% asked to leave, offer 5%",
"https://stockanalysis.com/news/cliffwater-caps-fund-withdrawals-q4-2026/#:~:text=withdrawal%20requests%20of%20roughly%2015%25",
"cclfx.req"
],
"cover": [
"Returned 9.17% a year since inception",
"https://www.sec.gov/Archives/edgar/data/0001735964/000121390026127219/ea0312501-01_ncsrs.htm#:~:text=net%20annualized%20return%20of%209.17%25",
"cclfx.itd"
],
"risk": [
"S&P rating cut to A-",
"https://stockanalysis.com/news/cliffwater-caps-fund-withdrawals-q4-2026/#:~:text=credit%20rating%20one%20notch%20to%20A%2D",
"cclfx.sp"
]
},
"sec": [
10,
13
],
"sizeB": 30.0,
"payPct": 9.5,
"req": {
"v": 15,
"lim": 5,
"f": "cclfx.req",
"show": "about 15%",
"limtext": null
}
},
{
"id": "arcc",
"deep": true,
"name": "Ares Capital Corporation",
"ticker": "ARCC",
"type": "Listed private credit",
"focus": "Loans to mid-size companies",
"asof": "September 30, 2026",
"status": "Listed",
"note": "Core earnings fell just short of the dividend and non-accruals rose.",
"m": {
"size": [
"$13.9 billion net assets",
"https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R2.htm#:~:text=13%2C946.0",
"arcc.nav"
],
"navps": [
"$19.31",
"https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R2.htm#:~:text=19.31",
"arcc.navps"
],
"pay": [
"9.9% of NAV",
"https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Dividends%20declared%20and%20payable",
"arcc.rate"
],
"lev": [
"1.11x debt to equity",
"https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Debt%2Fequity%20ratio",
"arcc.lev"
],
"exit": [
"Sell on Nasdaq at the market price",
"https://www.sec.gov/Archives/edgar/data/1287750/000162828026067383/R2.htm#:~:text=13%2C946.0",
"arcc.nav"
],
"cover": [
"Core EPS of $0.46 against a $0.48 dividend",
"https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=Core%20EPS",
"arcc.core"
],
"risk": [
"Non-accruals 2.4% at cost",
"https://www.sec.gov/Archives/edgar/data/0001287750/000162828026067382/arccq3-2026exhibit991.htm#:~:text=represented%202.4%25%20of%20the%20total%20investments%20at%20amortized%20cost",
"arcc.na"
]
},
"sec": [
36,
36
],
"sizeB": 13.95,
"payPct": 9.9
},
{
"id": "obdc",
"deep": true,
"name": "Blue Owl Capital Corporation",
"ticker": "OBDC",
"type": "Listed private credit",
"focus": "Loans to mid-size and large companies",
"asof": "September 30, 2026",
"status": "Listed",
"note": "Earnings covered the dividend, and NAV per share edged up.",
"m": {
"size": [
"$7.0 billion net assets",
"https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Total%20Net%20Assets",
"obdc.nav"
],
"navps": [
"$14.32",
"https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Net%20asset%20value%20per%20share",
"obdc.navps"
],
"pay": [
"8.9% of NAV",
"https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Dividends%20declared%20totaled%20%240.32%20per%20share",
"obdc.rate"
],
"lev": [
"1.13x net debt to equity",
"https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Net%20debt%2Dto%2Dequity",
"obdc.nde"
],
"exit": [
"Sell on the NYSE at the market price",
"https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Net%20asset%20value%20per%20share",
"obdc.navps"
],
"cover": [
"Adjusted income of $0.33 against a $0.32 dividend",
"https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=Adjusted%20net%20investment%20income%20per%20share",
"obdc.anii"
],
"risk": [
"Non-accruals 2.9% at cost, 0.8% at fair value",
"https://www.sec.gov/Archives/edgar/data/0001655888/000165588826000070/exhibit991pressrelease-ann.htm#:~:text=represented%202.9%25%20and%200.8%25%20of%20the%20portfolio",
"obdc.na"
]
},
"sec": [
20,
20
],
"sizeB": 7.01,
"payPct": 8.9
},
{
"id": "pld",
"deep": true,
"name": "Prologis",
"ticker": "PLD",
"type": "Listed REIT",
"focus": "Warehouses",
"asof": "September 30, 2026",
"status": "Listed",
"note": "Core FFO grew and occupancy stayed high, with modest debt.",
"m": {
"size": [
"$55.9 billion stockholders' equity",
"https://www.morningstar.com/news/pr-newswire/20261015sf72669/prologis-reports-third-quarter-2026-results#:~:text=55%2C909%2C034",
"pld.eq"
],
"pay": [
"$1.07 a share for the quarter",
"https://www.morningstar.com/news/pr-newswire/20261015sf72669/prologis-reports-third-quarter-2026-results#:~:text=Dividends%20and%20distributions%20per%20common%20share%2Funit",
"pld.div"
],
"lev": [
"4.5x debt to adjusted EBITDA",
"https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=Debt%2Dto%2DAdjusted%20EBITDA%2A%20was%204.5x",
"pld.debitda"
],
"exit": [
"Sell on the NYSE at the market price",
"https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=per%20diluted%20share%20was%20%241.60",
"pld.cffo"
],
"cover": [
"Core FFO of $1.60 against a $1.07 dividend",
"https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=per%20diluted%20share%20was%20%241.60",
"pld.cffo"
],
"risk": [
"95.1% average occupancy",
"https://www.sec.gov/Archives/edgar/data/1045609/000119312526422375/pld-ex99_2.htm#:~:text=Average%20Occupancy",
"pld.occ"
]
},
"sec": [
12,
14
],
"sizeB": 55.91,
"payPct": null
},
{
"id": "o",
"deep": true,
"name": "Realty Income",
"ticker": "O",
"type": "Listed REIT",
"focus": "Stores and other single-tenant buildings",
"asof": "September 30, 2026",
"status": "Listed",
"note": "AFFO kept growing and occupancy stayed near full, though impairments rose.",
"m": {
"size": [
"15,536 properties",
"https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=owned%20or%20held%20interests%20in%2015%2C536%20properties",
"o.props"
],
"pay": [
"$3.258 a share, annualized",
"https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=was%20%243.258%20per%20share",
"o.adiv"
],
"lev": [
"5.4x net debt to EBITDAre",
"https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=Net%20Debt%2FAnnualized%20Pro%20Forma%20Adjusted%20EBITDAre",
"o.nde"
],
"exit": [
"Sell on the NYSE at the market price",
"https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=AFFO%20increased%203.7%25%20to%20%241.12%20per%20share",
"o.affo"
],
"cover": [
"AFFO of $1.12 against $0.813 of dividends",
"https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=AFFO%20increased%203.7%25%20to%20%241.12%20per%20share",
"o.affo"
],
"risk": [
"98.8% occupancy, $111.6 million of impairments",
"https://www.sec.gov/Archives/edgar/data/726728/000072672826000056/o-991q32026.htm#:~:text=portfolio%20occupancy%20was%2098.8%25",
"o.occ"
]
},
"sec": [
18,
18
],
"sizeB": null,
"payPct": null
}
]
};
