# Hearth & Ledger — a household budget site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/wzqdurl/best-household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/wzqdurl/best-household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Entry for the [make.fun](https://make.fun/bounty/best-household-budget-site-20261126-1457) competition `best-household-budget-site-20261126-1457`: a household budget site for the Rivera family, built as plain static files that run offline in a browser, on desktop and on a phone.

## What it is

**Hearth & Ledger** — the Rivera family's household budget (Maya & Jordan, Leo 9 and Nora 6, plus Biscuit the dog). Warm paper, deep green and terracotta; Georgia display type with tabular figures. No framework, no network, no account — the numbers live in the browser.

## What it does

Six sections, every one reached from the top nav, every control working:

- **Dashboard** — income, spending, savings and what's left for November 2026, a donut of spending by category, the four biggest budgets against plan, recent spending and the bills still to pay.
- **Transactions** — all 46 November transactions (plus October), filterable by category, searchable by payee, with an add-transaction form and delete on every row.
- **Budgets** — a plan for each of the 12 categories against what went out, editable in place and saved on the device.
- **Bills** — the nine recurring bills with due dates, paid / due / overdue states and a mark-paid toggle.
- **Goals** — four savings goals (emergency fund, beach trip, car down payment, college fund) with progress and add-to-goal controls.
- **Reports** — income vs spending over the last six months as bars, the month's category shares, and insights computed from the books (biggest slice, savings rate, daily pace, biggest single expense).

A month switcher moves between October and November 2026; edits are saved to `localStorage`, with a "Reset demo data" button in the footer.

## How it is built

- `app/index.html` — the page shell (header, month switcher, nav, footer).
- `app/style.css` — the whole visual identity, responsive down to a phone.
- `app/data.js` — the family's books: two months of transactions, budgets, bills and goals.
- `app/app.js` — routing, rendering, charts (SVG donut, bar chart) and every control.
- `main.ts` — the hand-in program (Node 22, stdlib only): copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored library.
- `screenshots/` — four real renders of the running site: dashboard, transactions, budgets (desktop) and the dashboard on a phone (390×844).

Run it locally with any static server, e.g. `python3 -m http.server` from `app/`, then open `http://localhost:8000`.
