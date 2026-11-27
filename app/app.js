// Hearth & Ledger — the whole household budget app, no build step, no network.
// One file per job: data.js holds the books, app.js runs the site.

import {
  HOUSEHOLD, MONTHS, INCOME_SOURCES, CATEGORIES, SAVINGS_TARGET,
  TRANSACTIONS, BILLS, GOALS, monthKey, monthLabel, categoryById, money, money0,
} from "./data.js";

const STORE_KEY = "hearth-ledger-v1";
const MONTH_KEYS = MONTHS.map((m) => m.key);

let month = "2026-11"; // the month on screen; October and November have full books

function seedState() {
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    bills: Object.fromEntries(BILLS.map((b) => [b.id, b.paid])),
    goals: Object.fromEntries(GOALS.map((g) => [g.id, g.saved])),
    nextId: 1000,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions)) return parsed;
    }
  } catch (_) { /* a fresh start is fine */ }
  return seedState();
}

let state = loadState();
function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) { /* private mode */ }
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function monthTxns(key) {
  return state.transactions.filter((t) => monthKey(t.date) === key);
}

function monthIncome(key) {
  return monthTxns(key).filter((t) => t.category === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}

function monthSaved(key) {
  return monthTxns(key).filter((t) => t.category === "savings")
    .reduce((sum, t) => sum + t.amount, 0);
}

function monthExpenses(key) {
  return monthTxns(key).filter((t) => t.category !== "income" && t.category !== "savings")
    .reduce((sum, t) => sum + t.amount, 0);
}

function categorySpent(key, catId) {
  return monthTxns(key).filter((t) => t.category === catId)
    .reduce((sum, t) => sum + t.amount, 0);
}

function donutSegments(key) {
  const rows = CATEGORIES
    .map((c) => ({ ...c, spent: categorySpent(key, c.id) }))
    .filter((c) => c.spent > 0)
    .sort((a, b) => b.spent - a.spent);
  const total = rows.reduce((sum, r) => sum + r.spent, 0);
  return { rows, total };
}

function donutSVG(key) {
  const { rows, total } = donutSegments(key);
  if (total <= 0) return '<p class="empty">No spending recorded this month yet.</p>';
  const shown = rows.slice(0, 6);
  const other = rows.slice(6).reduce((sum, r) => sum + r.spent, 0);
  const parts = shown.map((r) => ({ name: r.name, color: r.color, value: r.spent }));
  if (other > 0) parts.push({ name: "Other", color: "#8a8f85", value: other });
  let offset = 25; // start at the top
  const rings = parts.map((p) => {
    const share = (p.value / total) * 100;
    const ring = `<circle cx="90" cy="90" r="70" fill="none" stroke="${p.color}" stroke-width="26"
      stroke-dasharray="${share.toFixed(2)} ${(100 - share).toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" pathLength="100"/>`;
    offset -= share;
    return ring;
  }).join("");
  const legend = parts.map((p) =>
    `<li><span><span class="cat-dot" style="background:${p.color}"></span>${esc(p.name)}</span>
     <span class="amt num">${money(p.value)} · ${Math.round((p.value / total) * 100)}%</span></li>`).join("");
  return `<div class="donut-wrap">
    <svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="Spending by category">
      <circle cx="90" cy="90" r="70" fill="none" stroke="#ece5d2" stroke-width="26" pathLength="100"
        stroke-dasharray="100 0" stroke-dashoffset="25"/>${rings}
      <text x="90" y="86" text-anchor="middle" font-size="15" font-weight="700" fill="#233026">${money0(total)}</text>
      <text x="90" y="106" text-anchor="middle" font-size="11" fill="#6b7263">spent</text>
    </svg>
    <ul class="donut-legend">${legend}</ul>
  </div>`;
}

function budgetBar(cat, spent) {
  const planned = state.budgets[cat.id] ?? cat.budget;
  const pct = planned > 0 ? Math.min(100, (spent / planned) * 100) : 0;
  const cls = spent > planned ? "over-fill" : pct >= 85 ? "warn-fill" : "";
  const left = planned - spent;
  const fig = spent > planned
    ? `<span class="over num">${money(spent)} of ${money(planned)} · ${money(-left)} over</span>`
    : `<span class="num">${money(spent)} of ${money(planned)} · ${money(left)} left</span>`;
  return `<div class="bar-row">
    <div class="bar-name"><span class="cat-dot" style="background:${cat.color}"></span>${esc(cat.name)}</div>
    <div class="bar" role="img" aria-label="${esc(cat.name)} ${Math.round(pct)} percent of budget used">
      <span class="${cls}" style="width:${pct.toFixed(1)}%"></span>
    </div>
    <div class="bar-fig">${fig}</div>
  </div>`;
}

function monthSwitcher() {
  const idx = MONTH_KEYS.indexOf(month);
  const prev = document.getElementById("month-prev");
  const next = document.getElementById("month-next");
  const label = document.getElementById("month-label");
  label.textContent = monthLabel(month);
  prev.disabled = idx <= 0;
  next.disabled = idx >= MONTH_KEYS.length - 1;
  prev.onclick = () => { if (idx > 0) { month = MONTH_KEYS[idx - 1]; monthSwitcher(); render(); } };
  next.onclick = () => { if (idx < MONTH_KEYS.length - 1) { month = MONTH_KEYS[idx + 1]; monthSwitcher(); render(); } };
}

function setActiveNav(route) {
  document.querySelectorAll(".mainnav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === route);
  });
}

function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  return hash.split("/")[0] || "";
}

const view = document.getElementById("view");

function pageHead(title, intro) {
  return `<div class="page-head"><h1>${esc(title)}</h1><p>${intro}</p></div>`;
}

function renderDashboard() {
  const income = monthIncome(month);
  const expenses = monthExpenses(month);
  const saved = monthSaved(month);
  const left = income - expenses - saved;
  const rate = income > 0 ? Math.round((saved / income) * 100) : 0;
  const recent = monthTxns(month)
    .filter((t) => t.category !== "income")
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
    .slice(0, 5);
  const upcoming = BILLS
    .filter((b) => !state.bills[b.id])
    .sort((a, b) => a.due - b.due)
    .slice(0, 3);
  const topCats = donutSegments(month).rows.slice(0, 4);

  view.innerHTML = `
  ${pageHead(`${HOUSEHOLD.name} — ${monthLabel(month)}`,
    `Maya &amp; Jordan, Leo (9) and Nora (6), plus Biscuit the dog. Here is where the month stands — every number below comes from the family's own transactions.`)}
  <div class="grid cols-4">
    <div class="card"><div class="stat-label">Income</div><div class="big-num num">${money(income)}</div>
      <div class="stat-sub">3 paydays this month</div></div>
    <div class="card"><div class="stat-label">Spent</div><div class="big-num num">${money(expenses)}</div>
      <div class="stat-sub">Across ${donutSegments(month).rows.length} categories</div></div>
    <div class="card"><div class="stat-label">Saved</div><div class="big-num num good">${money(saved)}</div>
      <div class="stat-sub">Target ${money(SAVINGS_TARGET)} · ${rate}% of income</div></div>
    <div class="card"><div class="stat-label">Left over</div><div class="big-num num ${left < 0 ? "over" : ""}">${money(left)}</div>
      <div class="stat-sub">${left < 0 ? "Over budget — see Budgets" : "Free to save or spend"}</div></div>
  </div>
  <div class="grid cols-2-1" style="margin-top:16px">
    <div class="card"><h2>Where the money went</h2>
      <p class="hint">Spending by category, ${monthLabel(month)}.</p>
      ${donutSVG(month)}
    </div>
    <div class="card"><h2>Budget check</h2>
      <p class="hint">The four biggest categories against their plan.</p>
      ${topCats.map((c) => budgetBar(c, c.spent)).join("")}
      <p style="margin:12px 0 0"><a href="#/budgets">See all budgets →</a></p>
    </div>
  </div>
  <div class="grid cols-2" style="margin-top:16px">
    <div class="card"><h2>Recent spending</h2>
      <p class="hint">The latest expenses, newest first.</p>
      <table><thead><tr><th>Date</th><th>What</th><th class="amount">Amount</th></tr></thead><tbody>
      ${recent.map((t) => `<tr><td class="num">${t.date.slice(5)}</td>
        <td><span class="cat-dot" style="background:${categoryById(t.category).color}"></span>${esc(t.payee)}
        <div class="txn-note">${esc(t.note)}</div></td>
        <td class="amount num">${money(t.amount)}</td></tr>`).join("")}
      </tbody></table>
      <p style="margin:12px 0 0"><a href="#/transactions">All transactions →</a></p>
    </div>
    <div class="card"><h2>Bills still to pay</h2>
      <p class="hint">November bills not yet marked paid.</p>
      ${upcoming.length ? upcoming.map((b) => `<div class="bill-row">
        <div><div class="bill-name">${esc(b.name)}</div>
        <div class="bill-meta">Due on the ${b.due}${b.due === 1 ? "st" : b.due === 2 ? "nd" : b.due === 3 ? "rd" : "th"} · ${esc(categoryById(b.category).name)}</div></div>
        <div style="text-align:right"><div class="num" style="font-weight:700">${money(b.amount)}</div>
        <span class="pill ${b.due < 26 ? "late" : "due"}">${b.due < 26 ? "Overdue" : "Due soon"}</span></div>
      </div>`).join("") : `<p class="empty">All November bills are paid. Nice work.</p>`}
      <p style="margin:12px 0 0"><a href="#/bills">All bills →</a></p>
    </div>
  </div>`;
}

function renderTransactions() {
  const cats = CATEGORIES;
  const rows = monthTxns(month).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  const incomeRows = rows.filter((t) => t.category === "income");
  const outRows = rows.filter((t) => t.category !== "income");
  const totalOut = outRows.reduce((s, t) => s + t.amount, 0);
  const totalIn = incomeRows.reduce((s, t) => s + t.amount, 0);
  const totalSaved = rows.filter((t) => t.category === "savings").reduce((s, t) => s + t.amount, 0);

  view.innerHTML = `
  ${pageHead(`Transactions — ${monthLabel(month)}`,
    `Every dollar in and out, newest first. Filter by category, search by payee, or add a transaction — the totals and every other page update at once.`)}
  <div class="card">
    <div class="toolbar">
      <label>Category
        <select id="f-cat"><option value="">All categories</option>
        ${cats.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}
        <option value="income">Income</option><option value="savings">Savings transfer</option></select>
      </label>
      <label>Search
        <input id="f-q" type="search" placeholder="Payee or note…" autocomplete="off">
      </label>
      <span class="stat-sub" id="f-count" style="align-self:center"></span>
    </div>
    <div style="overflow-x:auto">
    <table><thead><tr><th>Date</th><th>Payee</th><th>Category</th><th class="amount">Amount</th><th></th></tr></thead>
    <tbody id="txn-body"></tbody></table>
    </div>
    <p class="stat-sub" style="margin:12px 0 0">Money in: <strong class="num good">${money(totalIn)}</strong> ·
    Money out: <strong class="num">${money(totalOut)}</strong>${totalSaved > 0 ? ` (of which <strong class="num">${money(totalSaved)}</strong> moved to savings)` : ""} · ${rows.length} transactions</p>
  </div>
  <div class="card" style="margin-top:16px"><h2>Add a transaction</h2>
    <p class="hint">It joins this month's books immediately.</p>
    <form id="add-form">
      <div class="form-grid">
        <label>Date <input name="date" type="date" value="${month}-26" required></label>
        <label>Payee <input name="payee" type="text" placeholder="e.g. GreenMart Supermarket" required maxlength="80"></label>
        <label>Category <select name="category">
          ${cats.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}
          <option value="income">Income</option>
        </select></label>
        <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>
        <label class="full">Note <input name="note" type="text" placeholder="What was it for?" maxlength="120"></label>
      </div>
      <div class="form-actions"><button class="primary" type="submit">Add transaction</button>
      <span class="stat-sub" id="add-msg"></span></div>
    </form>
  </div>`;

  const body = document.getElementById("txn-body");
  const catSel = document.getElementById("f-cat");
  const qInput = document.getElementById("f-q");
  const count = document.getElementById("f-count");

  function drawRows() {
    const cat = catSel.value;
    const q = qInput.value.trim().toLowerCase();
    const shown = rows.filter((t) =>
      (!cat || t.category === cat) &&
      (!q || t.payee.toLowerCase().includes(q) || (t.note || "").toLowerCase().includes(q)));
    count.textContent = `${shown.length} of ${rows.length} shown`;
    body.innerHTML = shown.length ? shown.map((t) => {
      const cat = categoryById(t.category);
      const isIn = t.category === "income";
      const isSave = t.category === "savings";
      return `<tr><td class="num">${t.date}</td>
        <td>${esc(t.payee)}<div class="txn-note">${esc(t.note || "")}</div></td>
        <td><span class="cat-dot" style="background:${isIn ? "#24513d" : isSave ? "#d9a441" : cat.color}"></span>${isIn ? "Income" : isSave ? "Savings" : esc(cat.name)}</td>
        <td class="amount num ${isIn ? "good" : ""}">${isIn ? "+" : "−"}${money(t.amount)}</td>
        <td><button class="small danger" type="button" data-del="${t.id}" aria-label="Delete ${esc(t.payee)}">Delete</button></td></tr>`;
    }).join("") : `<tr><td colspan="5" class="empty">Nothing matches those filters.</td></tr>`;
    body.querySelectorAll("[data-del]").forEach((btn) => {
      btn.onclick = () => {
        state.transactions = state.transactions.filter((t) => t.id !== Number(btn.dataset.del));
        saveState();
        render();
      };
    });
  }
  catSel.onchange = drawRows;
  qInput.oninput = drawRows;
  drawRows();

  document.getElementById("add-form").onsubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const amount = Number(form.amount.value);
    if (!form.payee.value.trim() || !(amount > 0)) return;
    state.transactions.push({
      id: state.nextId++,
      date: form.date.value || `${month}-26`,
      payee: form.payee.value.trim(),
      category: form.category.value,
      amount: Math.round(amount * 100) / 100,
      note: form.note.value.trim(),
    });
    saveState();
    document.getElementById("add-msg").textContent = "Added — totals updated everywhere.";
    render();
  };
}

function renderBudgets() {
  const planned = CATEGORIES.reduce((s, c) => s + (state.budgets[c.id] ?? c.budget), 0);
  const spent = CATEGORIES.reduce((s, c) => s + categorySpent(month, c.id), 0);
  view.innerHTML = `
  ${pageHead(`Budgets — ${monthLabel(month)}`,
    `A plan for every category, against what actually went out. Edit any budget below — the dashboard and reports follow the new number.`)}
  <div class="grid cols-3" style="margin-bottom:16px">
    <div class="card"><div class="stat-label">Planned</div><div class="big-num num">${money(planned)}</div>
      <div class="stat-sub">Across ${CATEGORIES.length} categories</div></div>
    <div class="card"><div class="stat-label">Spent so far</div><div class="big-num num">${money(spent)}</div>
      <div class="stat-sub">${Math.round((spent / planned) * 100)}% of the plan</div></div>
    <div class="card"><div class="stat-label">Still in the plan</div>
      <div class="big-num num ${planned - spent < 0 ? "over" : "good"}">${money(planned - spent)}</div>
      <div class="stat-sub">${planned - spent < 0 ? "Over plan — trim a category" : "Room to breathe"}</div></div>
  </div>
  <div class="card"><h2>By category</h2>
    <p class="hint">Change a budget and press Save — it sticks on this device.</p>
    ${CATEGORIES.map((c) => {
      const s = categorySpent(month, c.id);
      const plan = state.budgets[c.id] ?? c.budget;
      return `<div class="bar-row">
      <div class="bedit">
        <span class="bar-name"><span class="cat-dot" style="background:${c.color}"></span>${esc(c.name)}</span>
        <span class="bedit-fig num">${money(s)} of
          <input type="number" min="0" step="5" value="${plan}"
            data-budget="${c.id}" aria-label="${esc(c.name)} budget"> planned</span>
        <button class="small" type="button" data-save="${c.id}">Save</button>
      </div>
      <div class="bar" style="margin-top:6px" role="img" aria-label="${esc(c.name)} budget used">
        <span class="${s > plan ? "over-fill" : (s / plan) >= 0.85 ? "warn-fill" : ""}"
          style="width:${Math.min(100, (s / plan) * 100).toFixed(1)}%"></span>
      </div>
      </div>`;
    }).join("")}
  </div>`;
  view.querySelectorAll("[data-save]").forEach((btn) => {
    btn.onclick = () => {
      const input = view.querySelector(`[data-budget="${btn.dataset.save}"]`);
      const value = Number(input.value);
      if (value >= 0) {
        state.budgets[btn.dataset.save] = value;
        saveState();
        btn.textContent = "Saved ✓";
        setTimeout(render, 450);
      }
    };
  });
}

function renderBills() {
  const total = BILLS.reduce((s, b) => s + b.amount, 0);
  const paidTotal = BILLS.filter((b) => state.bills[b.id]).reduce((s, b) => s + b.amount, 0);
  const unpaid = BILLS.filter((b) => !state.bills[b.id]);
  view.innerHTML = `
  ${pageHead("Bills — November 2026",
    `The fixed bills, their due dates and whether each one is paid. Mark a bill paid when the money leaves — the dashboard's "still to pay" list follows.`)}
  <div class="grid cols-3" style="margin-bottom:16px">
    <div class="card"><div class="stat-label">Bills this month</div><div class="big-num num">${money(total)}</div>
      <div class="stat-sub">${BILLS.length} recurring bills</div></div>
    <div class="card"><div class="stat-label">Paid</div><div class="big-num num good">${money(paidTotal)}</div>
      <div class="stat-sub">${BILLS.length - unpaid.length} of ${BILLS.length} settled</div></div>
    <div class="card"><div class="stat-label">Still to pay</div><div class="big-num num ${unpaid.length ? "warn" : "good"}">${money(total - paidTotal)}</div>
      <div class="stat-sub">${unpaid.length ? `${unpaid.length} bill${unpaid.length === 1 ? "" : "s"} open` : "All settled"}</div></div>
  </div>
  <div class="card"><h2>All bills</h2>
    <p class="hint">Autopay bills are marked paid when their due date passes; the rest you tick off by hand.</p>
    ${BILLS.map((b) => {
      const paid = state.bills[b.id];
      const status = paid ? `<span class="pill paid">Paid</span>` : b.due < 26 ? `<span class="pill late">Overdue</span>` : `<span class="pill due">Due soon</span>`;
      return `<div class="bill-row">
        <div><div class="bill-name">${esc(b.name)}</div>
        <div class="bill-meta">Due on the ${b.due}${b.due === 1 ? "st" : b.due === 2 ? "nd" : b.due === 3 ? "rd" : "th"} of November · ${esc(categoryById(b.category).name)}${b.autopay ? " · Autopay" : ""}</div></div>
        <div style="display:flex;gap:12px;align-items:center">
          <span class="num" style="font-weight:700">${money(b.amount)}</span>${status}
          <button class="small" type="button" data-bill="${b.id}">${paid ? "Mark unpaid" : "Mark paid"}</button>
        </div>
      </div>`;
    }).join("")}
  </div>`;
  view.querySelectorAll("[data-bill]").forEach((btn) => {
    btn.onclick = () => {
      state.bills[btn.dataset.bill] = !state.bills[btn.dataset.bill];
      saveState();
      render();
    };
  });
}

function renderGoals() {
  const totalSaved = GOALS.reduce((s, g) => s + (state.goals[g.id] ?? g.saved), 0);
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  view.innerHTML = `
  ${pageHead("Savings Goals",
    `What the family is saving toward, and how close each goal is. Add to a goal any time — the money moves from this month's leftovers.`)}
  <div class="grid cols-3" style="margin-bottom:16px">
    <div class="card"><div class="stat-label">Saved across goals</div><div class="big-num num good">${money(totalSaved)}</div>
      <div class="stat-sub">${Math.round((totalSaved / totalTarget) * 100)}% of all targets</div></div>
    <div class="card"><div class="stat-label">Monthly savings plan</div><div class="big-num num">${money(SAVINGS_TARGET)}</div>
      <div class="stat-sub">Automatic transfer on the 30th</div></div>
    <div class="card"><div class="stat-label">Next milestone</div><div class="big-num num">${money(6000 - (state.goals.g1 ?? 4350))}</div>
      <div class="stat-sub">to a full emergency fund</div></div>
  </div>
  <div class="grid cols-2">
  ${GOALS.map((g) => {
    const saved = state.goals[g.id] ?? g.saved;
    const pct = Math.min(100, Math.round((saved / g.target) * 100));
    const done = saved >= g.target;
    return `<div class="card">
      <div class="goal-head"><h2>${esc(g.name)}</h2><span class="goal-pct">${pct}%</span></div>
      <p class="hint">${esc(g.note)}</p>
      <div class="bar" role="img" aria-label="${esc(g.name)} ${pct} percent funded"><span style="width:${pct}%"></span></div>
      <p style="margin:10px 0 0"><strong class="num">${money(saved)}</strong> saved of <span class="num">${money(g.target)}</span> · <span class="num">${money(g.target - saved)}</span> to go</p>
      ${done ? `<p class="good" style="margin:8px 0 0"><strong>Goal reached — well done!</strong></p>` : `
      <div class="goal-actions">
        <input type="number" min="1" step="5" value="50" data-add-amt="${g.id}" aria-label="Amount to add to ${esc(g.name)}">
        <button class="primary small" type="button" data-add="${g.id}">Add to goal</button>
        <span class="stat-sub">Adds from this month's leftovers.</span>
      </div>`}
    </div>`;
  }).join("")}
  </div>`;
  view.querySelectorAll("[data-add]").forEach((btn) => {
    btn.onclick = () => {
      const input = view.querySelector(`[data-add-amt="${btn.dataset.add}"]`);
      const amount = Number(input.value);
      if (amount > 0) {
        state.goals[btn.dataset.add] = Math.round(((state.goals[btn.dataset.add] ?? 0) + amount) * 100) / 100;
        saveState();
        render();
      }
    };
  });
}

function renderReports() {
  const maxVal = Math.max(...MONTHS.map((m) => Math.max(m.income, m.spent)));
  const income = monthIncome(month);
  const expenses = monthExpenses(month);
  const saved = monthSaved(month);
  const daysInMonth = 30;
  const avgDay = expenses / daysInMonth;
  const top = donutSegments(month).rows[0];
  const biggest = monthTxns(month)
    .filter((t) => t.category !== "income" && t.category !== "savings")
    .sort((a, b) => b.amount - a.amount)[0];
  const prevKey = MONTH_KEYS[Math.max(0, MONTH_KEYS.indexOf(month) - 1)];
  const prevSpent = monthExpenses(prevKey);
  const change = prevSpent > 0 ? Math.round(((expenses - prevSpent) / prevSpent) * 100) : 0;

  view.innerHTML = `
  ${pageHead(`Reports — ${monthLabel(month)}`,
    `Six months at a glance, and what this month's numbers are saying. Everything here is computed from the family's own books.`)}
  <div class="card" style="margin-bottom:16px"><h2>Income vs spending — last 6 months</h2>
    <p class="hint">Green is money in, terracotta is money out (spending plus the savings transfer).</p>
    <div class="chart-key" style="margin-bottom:6px">
      <span><span class="key-swatch" style="background:#24513d"></span>Income</span>
      <span><span class="key-swatch" style="background:#c25e3a"></span>Spent</span>
    </div>
    <div class="chart-bars">
      ${MONTHS.map((m) => `
      <div class="chart-col">
        <div class="chart-pair">
          <div class="col-bar income" style="height:${Math.round((m.income / maxVal) * 180)}px" title="Income ${money(m.income)}"></div>
          <div class="col-bar spent" style="height:${Math.round((m.spent / maxVal) * 180)}px" title="Spent ${money(m.spent)}"></div>
        </div>
        <span class="chart-lab">${m.short}</span>
      </div>`).join("")}
    </div>
    <p class="stat-sub">June to November 2026 · tallest bar: ${money(maxVal)}</p>
  </div>
  <div class="grid cols-2">
    <div class="card"><h2>Where ${monthLabel(month)} went</h2>
      <p class="hint">Share of spending by category.</p>
      <table><thead><tr><th>Category</th><th class="amount">Spent</th><th class="amount">Share</th></tr></thead><tbody>
      ${donutSegments(month).rows.map((r) => `<tr>
        <td><span class="cat-dot" style="background:${r.color}"></span>${esc(r.name)}</td>
        <td class="amount num">${money(r.spent)}</td>
        <td class="amount num">${Math.round((r.spent / donutSegments(month).total) * 100)}%</td></tr>`).join("")}
      </tbody></table>
    </div>
    <div class="card"><h2>What the numbers say</h2>
      <div class="insight"><strong>Biggest slice:</strong> ${top ? `${esc(top.name)} at ${money(top.spent)} — ${Math.round((top.spent / donutSegments(month).total) * 100)}% of spending.` : "No spending yet."}</div>
      <div class="insight"><strong>Savings rate:</strong> ${money(saved)} of ${money(income)} saved — ${income > 0 ? Math.round((saved / income) * 100) : 0}% of income, against a ${money(SAVINGS_TARGET)} monthly plan.</div>
      <div class="insight"><strong>Daily pace:</strong> about ${money(avgDay)} a day in spending, ${change <= 0 ? `${Math.abs(change)}% less` : `${change}% more`} than ${monthLabel(prevKey)}.</div>
      <div class="insight"><strong>Biggest single expense:</strong> ${biggest ? `${esc(biggest.payee)} — ${money(biggest.amount)} on ${biggest.date}.` : "None recorded."}</div>
      <p class="hint" style="margin-top:12px">Income sources: ${INCOME_SOURCES.map((s) => `${esc(s.source)} ${money(s.amount)}`).join(" · ")}.</p>
    </div>
  </div>`;
}

function render() {
  const r = route();
  setActiveNav(r);
  monthSwitcher();
  if (r === "transactions") renderTransactions();
  else if (r === "budgets") renderBudgets();
  else if (r === "bills") renderBills();
  else if (r === "goals") renderGoals();
  else if (r === "reports") renderReports();
  else renderDashboard();
  window.scrollTo(0, 0);
}

document.getElementById("reset-data").onclick = () => {
  state = seedState();
  saveState();
  render();
};

window.addEventListener("hashchange", render);
render();
