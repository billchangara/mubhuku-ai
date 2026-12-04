// Verifies CAIMEX service mock behavior in plain Node (no Vite, no browser).
// In Node, import.meta.env is undefined, so isMockMode should be true and
// every function should return the exact demo data from mockData.js.

import {
  extractTransactionsFromImage,
  extractTransactionsFromText,
  getFinancialAdvice,
  isMockMode,
} from "../src/services/caimex.js";
import {
  DEMO_BOOK_TRANSACTIONS,
  DEMO_VOICE_TRANSACTIONS,
  DEMO_ADVICE,
} from "../src/services/mockData.js";

let pass = 0;
let fail = 0;

function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) { pass++; console.log(`  PASS  ${name}`); }
  else {
    fail++;
    console.log(`  FAIL  ${name}`);
    console.log(`        expected: ${JSON.stringify(expected).slice(0, 200)}`);
    console.log(`        actual:   ${JSON.stringify(actual).slice(0, 200)}`);
  }
}

console.log("\n=== CAIMEX SERVICE VERIFICATION (MOCK MODE) ===\n");

check("isMockMode === true", isMockMode, true);

console.log("\n--- extractTransactionsFromImage (mock) ---");
const imgStart = Date.now();
const imgResult = await extractTransactionsFromImage("data:image/png;base64,FAKE");
const imgDur = Date.now() - imgStart;
check("returns DEMO_BOOK_TRANSACTIONS", imgResult.transactions, DEMO_BOOK_TRANSACTIONS);
check("has 8 transactions", imgResult.transactions.length, 8);
console.log(`  (took ${imgDur}ms — expected ~1800ms mock delay)`);
if (imgDur < 1500) {
  fail++;
  console.log("  FAIL  mock delay too short — expected ~1800ms");
} else {
  pass++;
  console.log("  PASS  mock delay ~1800ms");
}

console.log("\n--- extractTransactionsFromText (mock) ---");
const txtStart = Date.now();
const txtResult = await extractTransactionsFromText("Sold 5 loaves for 5 dollars, bought flour for 12");
const txtDur = Date.now() - txtStart;
check("returns DEMO_VOICE_TRANSACTIONS", txtResult.transactions, DEMO_VOICE_TRANSACTIONS);
check("has 2 transactions", txtResult.transactions.length, 2);
console.log(`  (took ${txtDur}ms — expected ~1200ms mock delay)`);
if (txtDur < 900) {
  fail++;
  console.log("  FAIL  mock delay too short — expected ~1200ms");
} else {
  pass++;
  console.log("  PASS  mock delay ~1200ms");
}

console.log("\n--- getFinancialAdvice (mock) ---");
const advStart = Date.now();
const advResult = await getFinancialAdvice(DEMO_BOOK_TRANSACTIONS);
const advDur = Date.now() - advStart;
check("returns DEMO_ADVICE", advResult.insights, DEMO_ADVICE);
check("has 3 insights", advResult.insights.length, 3);
check("first insight mentions Mai Chipo", advResult.insights[0].includes("Mai Chipo"), true);
check("first insight mentions Friday", advResult.insights[0].includes("Friday"), true);
console.log(`  (took ${advDur}ms — expected ~900ms mock delay)`);

console.log(`\n=== RESULT: ${pass} passed, ${fail} failed ===\n`);
if (fail > 0) process.exit(1);
process.exit(0);