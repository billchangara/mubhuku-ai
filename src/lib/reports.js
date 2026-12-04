import { buildTrialBalance } from "./accounting.js";

function accountBalance(tb, name) {
  const row = tb.rows.find((r) => r.account === name);
  return row ? row.balance : 0;
}

export function getCashBalance(transactions) {
  const tb = buildTrialBalance(transactions);
  return {
    usd: accountBalance(tb, "Cash USD"),
    zig: accountBalance(tb, "Cash ZiG"),
  };
}

export function getProfitAndLoss(transactions) {
  const tb = buildTrialBalance(transactions);
  const usdSales = -accountBalance(tb, "Sales USD");
  const zigSales = -accountBalance(tb, "Sales ZiG");
  const usdPurchases = accountBalance(tb, "Purchases USD");
  const zigPurchases = accountBalance(tb, "Purchases ZiG");
  return {
    usd: { sales: usdSales, purchases: usdPurchases, profit: usdSales - usdPurchases },
    zig: { sales: zigSales, purchases: zigPurchases, profit: zigSales - zigPurchases },
  };
}

export function getDebtors(transactions) {
  const map = {};
  for (const t of transactions) {
    if (t.type === "sale" && t.status === "credit" && t.party) {
      if (!map[t.party]) map[t.party] = { party: t.party, currency: t.currency, amount: 0 };
      map[t.party].amount += t.amount;
    }
  }
  return Object.values(map);
}

export function getCreditors(transactions) {
  const map = {};
  for (const t of transactions) {
    if (t.type === "purchase" && t.status === "credit" && t.party) {
      if (!map[t.party]) map[t.party] = { party: t.party, currency: t.currency, amount: 0 };
      map[t.party].amount += t.amount;
    }
  }
  return Object.values(map);
}

export function getBalanceSheet(transactions) {
  const tb = buildTrialBalance(transactions);
  const cash = accountBalance(tb, "Cash USD");
  const debtors = tb.rows
    .filter((r) => r.account.startsWith("Debtors"))
    .reduce((s, r) => s + r.balance, 0);
  const creditors = tb.rows
    .filter((r) => r.account.startsWith("Creditors"))
    .reduce((s, r) => s + Math.abs(r.balance), 0);
  return { cash, debtors, creditors, equity: cash + debtors - creditors };
}

// All-time totals (safe default for demo display)
export function getTotalProfit(transactions) {
  return getProfitAndLoss(transactions);
}

export function getTotalOwedToMe(transactions) {
  return getDebtors(transactions).reduce((s, d) => s + d.amount, 0);
}

// Weekly slice — filters last 7 days from today. With fixed Feb-2026 demo
// dates this returns $0 profit; Stage 4 will decide which card to display.
export function getWeeklyProfit(transactions) {
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const iso = weekAgo.toISOString().slice(0, 10);
  const recent = transactions.filter((t) => t.date && t.date >= iso);
  return getProfitAndLoss(recent);
}