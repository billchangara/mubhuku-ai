import { buildTrialBalance } from "../src/lib/accounting.js";
import {
  getCashBalance,
  getProfitAndLoss,
  getDebtors,
  getCreditors,
  getBalanceSheet,
} from "../src/lib/reports.js";
import {
  DEMO_BOOK_TRANSACTIONS,
  DEMO_VOICE_TRANSACTIONS,
} from "../src/services/mockData.js";

let pass = 0;
let fail = 0;

function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) { pass++; console.log(`  PASS  ${name}`); }
  else {
    fail++;
    console.log(`  FAIL  ${name}`);
    console.log(`        expected: ${JSON.stringify(expected)}`);
    console.log(`        actual:   ${JSON.stringify(actual)}`);
  }
}

function checkClose(name, actual, expected, tol = 0.001) {
  const ok = Math.abs(actual - expected) < tol;
  if (ok) { pass++; console.log(`  PASS  ${name} = ${actual}`); }
  else {
    fail++;
    console.log(`  FAIL  ${name} expected ${expected}, got ${actual}`);
  }
}

console.log("\n=== ACCOUNTING ENGINE VERIFICATION ===\n");
console.log("Demo book transactions loaded:", DEMO_BOOK_TRANSACTIONS.length);

const tb = buildTrialBalance(DEMO_BOOK_TRANSACTIONS);
console.log("\n--- Trial Balance (book) ---");
checkClose("Total debits", tb.totalDebit, 72);
checkClose("Total credits", tb.totalCredit, 72);
check("Balanced", tb.balanced, true);

console.log("\n--- Reports (book) ---");
const cash = getCashBalance(DEMO_BOOK_TRANSACTIONS);
checkClose("Cash USD", cash.usd, 11);

const pl = getProfitAndLoss(DEMO_BOOK_TRANSACTIONS);
checkClose("Sales USD", pl.usd.sales, 52);
checkClose("Purchases USD", pl.usd.purchases, 20);
checkClose("Profit USD", pl.usd.profit, 32);

const debtors = getDebtors(DEMO_BOOK_TRANSACTIONS);
check("Debtors count", debtors.length, 1);
if (debtors[0]) {
  check("Debtors party", debtors[0].party, "Mai Chipo");
  checkClose("Debtors amount", debtors[0].amount, 29);
}

const creditors = getCreditors(DEMO_BOOK_TRANSACTIONS);
check("Creditors count", creditors.length, 1);
if (creditors[0]) {
  check("Creditors party", creditors[0].party, "Mr Moyo");
  checkClose("Creditors amount", creditors[0].amount, 8);
}

const bs = getBalanceSheet(DEMO_BOOK_TRANSACTIONS);
checkClose("Balance sheet cash", bs.cash, 11);
checkClose("Balance sheet debtors", bs.debtors, 29);
checkClose("Balance sheet creditors", bs.creditors, 8);
checkClose("Balance sheet equity", bs.equity, 32);

console.log("\n--- Voice transaction extraction ---");
const combined = [...DEMO_BOOK_TRANSACTIONS, ...DEMO_VOICE_TRANSACTIONS];
const tb2 = buildTrialBalance(combined);
check("Voice: trial balance balanced", tb2.balanced, true);

const pl2 = getProfitAndLoss(combined);
checkClose("Voice: combined sales USD", pl2.usd.sales, 57);
checkClose("Voice: combined purchases USD", pl2.usd.purchases, 32);
checkClose("Voice: combined profit USD", pl2.usd.profit, 25);

const cash2 = getCashBalance(combined);
checkClose("Voice: combined cash USD", cash2.usd, 4);

console.log(`\n=== RESULT: ${pass} passed, ${fail} failed ===\n`);
if (fail > 0) process.exit(1);
process.exit(0);