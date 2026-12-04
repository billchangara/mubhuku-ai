import { useState } from "react";
import {
  getProfitAndLoss,
  getDebtors,
  getCreditors,
  getBalanceSheet,
} from "../lib/reports.js";
import { buildTrialBalance } from "../lib/accounting.js";

export default function Books({ ledger }) {
  const [tab, setTab] = useState("pl");
  const { transactions } = ledger;

  if (transactions.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="card">
          <div className="text-lg font-semibold text-econet mb-2">Books</div>
          <div className="text-sm text-gray-500">
            No transactions yet. Scan a book page or speak a sale on Home.
          </div>
        </div>
      </div>
    );
  }

  const pl = getProfitAndLoss(transactions);
  const debtors = getDebtors(transactions);
  const creditors = getCreditors(transactions);
  const bs = getBalanceSheet(transactions);
  const tb = buildTrialBalance(transactions);

  const tabs = [
    { id: "pl", label: "P&L" },
    { id: "debtors", label: "Debtors" },
    { id: "creditors", label: "Creditors" },
    { id: "tb", label: "Trial" },
    { id: "bs", label: "Balance" },
  ];

  return (
    <div className="p-4">
      <div className="flex gap-1 mb-4 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-3 py-1.5 text-xs rounded-full whitespace-nowrap font-medium transition-colors ${
              tab === t.id
                ? "bg-econet text-white"
                : "bg-white text-gray-600 border border-gray-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "pl" && (
        <div className="space-y-3">
          <div className="card">
            <div className="label">Profit & Loss (USD)</div>
            <div className="mt-3 space-y-2 text-sm">
              <Row label="Sales" value={`$${pl.usd.sales.toFixed(2)}`} />
              <Row label="Purchases" value={`-$${pl.usd.purchases.toFixed(2)}`} />
              <div className="border-t pt-2 mt-2">
                <Row label="Profit" value={`$${pl.usd.profit.toFixed(2)}`} bold />
              </div>
            </div>
          </div>
          {(pl.zig.sales > 0 || pl.zig.purchases > 0) && (
            <div className="card">
              <div className="label">Profit & Loss (ZiG)</div>
              <div className="mt-3 space-y-2 text-sm">
                <Row label="Sales" value={`ZiG ${pl.zig.sales.toFixed(2)}`} />
                <Row label="Purchases" value={`-ZiG ${pl.zig.purchases.toFixed(2)}`} />
                <div className="border-t pt-2 mt-2">
                  <Row label="Profit" value={`ZiG ${pl.zig.profit.toFixed(2)}`} bold />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "debtors" && (
        <div className="space-y-2">
          <div className="label mb-2">Who owes me</div>
          {debtors.length === 0 && (
            <div className="card text-center text-gray-500 text-sm py-6">
              Everyone has paid. No debtors.
            </div>
          )}
          {debtors.map((d) => (
            <div key={d.party} className="card flex justify-between items-center">
              <div>
                <div className="font-semibold text-gray-800">{d.party}</div>
                <div className="text-xs text-gray-500">{d.currency}</div>
              </div>
              <div className="text-lg font-bold text-ecocash">
                ${d.amount.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "creditors" && (
        <div className="space-y-2">
          <div className="label mb-2">Who I owe</div>
          {creditors.length === 0 && (
            <div className="card text-center text-gray-500 text-sm py-6">
              You owe no one. No creditors.
            </div>
          )}
          {creditors.map((c) => (
            <div key={c.party} className="card flex justify-between items-center">
              <div>
                <div className="font-semibold text-gray-800">{c.party}</div>
                <div className="text-xs text-gray-500">{c.currency}</div>
              </div>
              <div className="text-lg font-bold text-red-500">
                ${c.amount.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "tb" && (
        <div className="card">
          <div className="label mb-2">Trial Balance</div>
          <div className="space-y-1 text-sm">
            {tb.rows.map((r) => (
              <div
                key={r.account}
                className="flex justify-between py-1.5 border-b border-gray-100 last:border-0"
              >
                <span className="text-gray-700">{r.account}</span>
                <span className={`font-mono ${r.balance >= 0 ? "text-gray-900" : "text-red-500"}`}>
                  {r.balance.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className={`mt-3 text-xs font-medium ${tb.balanced ? "text-green-600" : "text-red-600"}`}>
            {tb.balanced ? "✓ Balanced" : "✗ NOT BALANCED — check entries"}
          </div>
        </div>
      )}

      {tab === "bs" && (
        <div className="card">
          <div className="label mb-2">Balance Sheet</div>
          <div className="space-y-2 text-sm">
            <Row label="Cash" value={`$${bs.cash.toFixed(2)}`} />
            <Row label="Debtors (owed to me)" value={`$${bs.debtors.toFixed(2)}`} />
            <Row label="Creditors (I owe)" value={`-$${bs.creditors.toFixed(2)}`} />
            <div className="border-t pt-2 mt-2">
              <Row label="Equity" value={`$${bs.equity.toFixed(2)}`} bold />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, bold }) {
  return (
    <div className={`flex justify-between ${bold ? "font-bold" : ""}`}>
      <span className={bold ? "" : "text-gray-600"}>{label}</span>
      <span>{value}</span>
    </div>
  );
}