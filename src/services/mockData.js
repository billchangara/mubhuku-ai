// The EXACT demo book page — DO NOT CHANGE without human approval.
// These represent the 8 lines a human will photograph at the demo.
// raw_text preserves the handwritten style from the exercise book.

export const DEMO_BOOK_TRANSACTIONS = [
  { date: "2026-02-12", item: "5kg sugar",     amount: 6,  currency: "USD", type: "sale",     status: "paid",   party: "Tino",      raw_text: "12/02 - 5kg sugar $6 - Tino paid" },
  { date: "2026-02-13", item: "2 cases Mazoe", amount: 14, currency: "USD", type: "sale",     status: "credit", party: "Mai Chipo", raw_text: "13/02 - 2 cases Mazoe $14 - credit Mai Chipo" },
  { date: "2026-02-14", item: "bread",         amount: 3,  currency: "USD", type: "sale",     status: "paid",   party: null,        raw_text: "14/02 - bread $3 - paid" },
  { date: "2026-02-15", item: "flour",         amount: 12, currency: "USD", type: "purchase", status: "paid",   party: null,        raw_text: "15/02 - flour $12 - paid" },
  { date: "2026-02-16", item: "cooking oil",   amount: 8,  currency: "USD", type: "purchase", status: "credit", party: "Mr Moyo",   raw_text: "16/02 - cooking oil $8 - credit Mr Moyo" },
  { date: "2026-02-17", item: "10 loaves bread", amount: 10, currency: "USD", type: "sale",   status: "paid",   party: null,        raw_text: "17/02 - 10 loaves bread $10 - paid" },
  { date: "2026-02-18", item: "rice 10kg",     amount: 15, currency: "USD", type: "sale",     status: "credit", party: "Mai Chipo", raw_text: "18/02 - rice 10kg $15 - credit Mai Chipo" },
  { date: "2026-02-19", item: "salt",          amount: 4,  currency: "USD", type: "sale",     status: "paid",   party: null,        raw_text: "19/02 - salt $4 - paid" },
];

// The EXACT voice sentence the human says on stage
export const DEMO_VOICE_TRANSCRIPT = "Sold 5 loaves of bread for 5 dollars, and bought flour for 12 dollars";

// What the voice extraction should return when the above is spoken
export const DEMO_VOICE_TRANSACTIONS = [
  { date: new Date().toISOString().slice(0, 10), item: "5 loaves of bread", amount: 5,  currency: "USD", type: "sale",     status: "paid", party: null, raw_text: "Sold 5 loaves of bread for 5 dollars" },
  { date: new Date().toISOString().slice(0, 10), item: "flour",             amount: 12, currency: "USD", type: "purchase", status: "paid", party: null, raw_text: "bought flour for 12 dollars" },
];

// Pre-wired demo advice — MUST include a specific debtor and day
export const DEMO_ADVICE = [
  "You may run out of cash on Friday. Collect $29 from Mai Chipo.",
  "Your profit this week is good. Bread and Mazoe sell fastest.",
  "Mr Moyo is owed $8. Pay him before you reorder cooking oil.",
];

export const DEMO_LOAN = {
  eligible: true,
  amount: 30,
  currency: "USD",
  reason: "Predicted cash shortfall in 5 days. Cover rent this week.",
  deadline: "Friday",
};