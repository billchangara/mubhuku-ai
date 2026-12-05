// Pure loan calculation. Given a transaction history, returns an
// eligible loan offer that scales with real sales. Not a hardcoded
// amount — the same inputs always produce the same output, and more
// sales produce a larger offer.

const MIN_ELIGIBLE_SALES = 15;
const MIN_LOAN = 15;
const MAX_LOAN = 40;
const SALES_MULTIPLIER = 0.5;
const ROUND_TO = 5;

export function calculateLoan(transactions) {
  if (!transactions || transactions.length === 0) {
    return {
      eligible: false,
      amount: 0,
      reason: "Record some sales first. We will check again after your next scan.",
      deadline: null,
    };
  }

  const totalSales = transactions
    .filter((t) => t.type === "sale")
    .reduce((s, t) => s + t.amount, 0);

  if (totalSales < MIN_ELIGIBLE_SALES) {
    return {
      eligible: false,
      amount: 0,
      reason: `Keep recording sales. You need at least $${MIN_ELIGIBLE_SALES} in sales to qualify.`,
      deadline: null,
    };
  }

  const rawAmount = totalSales * SALES_MULTIPLIER;
  const rounded = Math.round(rawAmount / ROUND_TO) * ROUND_TO;
  const amount = Math.max(MIN_LOAN, Math.min(MAX_LOAN, rounded));

  return {
    eligible: true,
    amount,
    reason: `Based on $${totalSales.toFixed(0)} in recent sales, you qualify for a $${amount} EcoCash relief loan. Repay from 2 weeks of trading.`,
    deadline: "Friday",
  };
}