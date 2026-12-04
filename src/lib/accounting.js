// Pure accounting engine. AI extracts. Code books. No AI here.
// Rules:
//   Sale, paid       -> Debit Cash,            Credit Sales
//   Sale, credit     -> Debit Debtors[party],  Credit Sales
//   Purchase, paid   -> Debit Purchases,       Credit Cash
//   Purchase, credit -> Debit Purchases,       Credit Creditors[party]

export function transactionToJournalEntries(txn) {
  const { type, status, amount, currency, party } = txn;
  const entries = [];

  if (type === "sale") {
    const cashOrDebtor = status === "paid" ? `Cash ${currency}` : `Debtors - ${party || "Unknown"}`;
    entries.push({ account: cashOrDebtor, debit: amount, credit: 0 });
    entries.push({ account: `Sales ${currency}`, debit: 0, credit: amount });
  } else if (type === "purchase") {
    const cashOrCreditor = status === "paid" ? `Cash ${currency}` : `Creditors - ${party || "Unknown"}`;
    entries.push({ account: `Purchases ${currency}`, debit: amount, credit: 0 });
    entries.push({ account: cashOrCreditor, debit: 0, credit: amount });
  }

  return { date: txn.date, description: txn.item, raw: txn, entries };
}

export function buildJournal(transactions) {
  return transactions.map(transactionToJournalEntries);
}

export function buildTrialBalance(transactions) {
  const accounts = {};
  const journal = buildJournal(transactions);

  for (const je of journal) {
    for (const e of je.entries) {
      if (!accounts[e.account]) accounts[e.account] = { debit: 0, credit: 0 };
      accounts[e.account].debit += e.debit;
      accounts[e.account].credit += e.credit;
    }
  }

  const rows = Object.entries(accounts).map(([account, v]) => ({
    account,
    debit: v.debit,
    credit: v.credit,
    balance: v.debit - v.credit,
  }));

  const totalDebit = rows.reduce((s, r) => s + r.debit, 0);
  const totalCredit = rows.reduce((s, r) => s + r.credit, 0);

  return { rows, totalDebit, totalCredit, balanced: Math.abs(totalDebit - totalCredit) < 0.01 };
}