import { useState } from "react";
import { Share2 } from "lucide-react";
import {
  getProfitAndLoss,
  getDebtors,
  getCreditors,
  getBalanceSheet,
} from "../lib/reports.js";
import { buildTrialBalance, buildJournal } from "../lib/accounting.js";
import Statement from "../components/Statement.jsx";
import { T } from "../lib/i18n.js";

const AVATAR_TINTS = [
  "bg-teal-light text-teal-dark",
  "bg-sky-light text-sky",
  "bg-coral-light text-coral",
  "bg-mint-light text-mint-dark",
  "bg-ecocash-light text-ecocash",
  "bg-rose-light text-rose",
];

function avatarTint(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
  return AVATAR_TINTS[Math.abs(h) % AVATAR_TINTS.length];
}

function Avatar({ name }) {
  const initial = (name || "?").trim().charAt(0).toUpperCase();
  return (
    <div
      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${avatarTint(
        name || "?",
      )}`}
    >
      {initial}
    </div>
  );
}

function formatMoney(value) {
  const v = Number(value) || 0;
  const sign = v < 0 ? "-" : "";
  return `${sign}$${Math.abs(v).toFixed(2)}`;
}

function PLRow({ label, value, tone }) {
  const toneClass =
    tone === "positive"
      ? "text-mint-dark"
      : tone === "negative"
        ? "text-rose"
        : tone === "total"
          ? "text-econet font-bold text-lg"
          : "text-gray-900";
  return (
    <div className="flex justify-between items-baseline">
      <span className={tone === "total" ? "font-semibold" : "text-gray-600"}>
        {label}
      </span>
      <span className={`font-mono tabular-nums ${toneClass}`}>
        {formatMoney(value)}
      </span>
    </div>
  );
}

export default function Books({ ledger, lang }) {
  const app = (T[lang] || T.en).app;
  const [tab, setTab] = useState("pl");
  const [showStatement, setShowStatement] = useState(false);
  const { transactions } = ledger;

  if (transactions.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="card max-w-md mx-auto shadow-card">
          <div className="text-lg font-semibold text-econet mb-2">{app.books}</div>
          <div className="text-sm text-gray-500">
            {app.noTransactions}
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

  const journal = buildJournal(transactions);
  const ledgerRows = [];
  journal.forEach((je, idx) => {
    je.entries.forEach((e, eIdx) => {
      ledgerRows.push({
        key: `${idx}-${eIdx}`,
        date: je.date || "—",
        description: je.description || "—",
        account: e.account,
        debit: e.debit,
        credit: e.credit,
      });
    });
  });

  const tabs = [
    { id: "pl", label: "P&L" },
    { id: "debtors", label: app.debtors },
    { id: "creditors", label: app.creditors },
    { id: "tb", label: app.trial },
    { id: "bs", label: app.balance },
    { id: "ledger", label: app.ledger },
  ];

  return (
    <div className="p-4 lg:p-0">
      <div className="flex justify-between items-center mb-3 px-1">
        <h2 className="text-lg font-bold text-econet">{app.books}</h2>
        <button
          onClick={() => setShowStatement(true)}
          className="text-xs bg-econet text-white px-3 py-2 rounded-full font-semibold flex items-center gap-1.5 active:scale-95 transition-transform"
        >
          <Share2 size={14} /> {app.statement}
        </button>
      </div>
      <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-1.5 text-xs rounded-full whitespace-nowrap font-semibold transition-colors ${
              tab === t.id
                ? "bg-econet text-white shadow-card"
                : "bg-white text-gray-600 border border-gray-200 hover:border-econet/40"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "pl" && (
        <div className="space-y-3">
          <div className="card shadow-card">
            <div className="flex justify-between items-center mb-3">
              <div className="label">{app.pAndL}</div>
              <div className="text-[10px] font-bold bg-surface px-2 py-1 rounded-full tracking-wider text-gray-600">
                USD
              </div>
            </div>
            <div className="space-y-2">
              <PLRow label={app.sales} value={pl.usd.sales} tone="positive" />
              <PLRow
                label={app.purchases}
                value={-pl.usd.purchases}
                tone="negative"
              />
              <div className="border-t border-gray-100 pt-2 mt-2">
                <PLRow label={app.profit} value={pl.usd.profit} tone="total" />
              </div>
            </div>
          </div>
          {(pl.zig.sales > 0 || pl.zig.purchases > 0) && (
            <div className="card shadow-card">
              <div className="flex justify-between items-center mb-3">
                <div className="label">{app.pAndL}</div>
                <div className="text-[10px] font-bold bg-surface px-2 py-1 rounded-full tracking-wider text-gray-600">
                  ZiG
                </div>
              </div>
              <div className="space-y-2">
                <PLRow label={app.sales} value={pl.zig.sales} tone="positive" />
                <PLRow
                  label={app.purchases}
                  value={-pl.zig.purchases}
                  tone="negative"
                />
                <div className="border-t border-gray-100 pt-2 mt-2">
                  <PLRow label={app.profit} value={pl.zig.profit} tone="total" />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "debtors" && (
        <div>
          <div className="label mb-2 px-1">{app.whoOwesMe}</div>
          {debtors.length === 0 ? (
            <div className="card text-center text-gray-500 text-sm py-8">
              {app.everyonePaid}
            </div>
          ) : (
            <div className="grid gap-2 lg:grid-cols-2 lg:gap-3">
              {debtors.map((d) => (
                <div
                  key={d.party}
                  className="card shadow-card flex items-center gap-3 hover:shadow-card-hover transition-shadow"
                >
                  <Avatar name={d.party} />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-800 text-sm truncate">
                      {d.party}
                    </div>
                    <div className="text-xs text-gray-500">{d.currency}</div>
                  </div>
                  <div className="text-lg font-bold text-ecocash tabular-nums">
                    ${d.amount.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "creditors" && (
        <div>
          <div className="label mb-2 px-1">{app.whoIOwe}</div>
          {creditors.length === 0 ? (
            <div className="card text-center text-gray-500 text-sm py-8">
              {app.oweNoOne}
            </div>
          ) : (
            <div className="grid gap-2 lg:grid-cols-2 lg:gap-3">
              {creditors.map((c) => (
                <div
                  key={c.party}
                  className="card shadow-card flex items-center gap-3 hover:shadow-card-hover transition-shadow"
                >
                  <Avatar name={c.party} />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-800 text-sm truncate">
                      {c.party}
                    </div>
                    <div className="text-xs text-gray-500">{c.currency}</div>
                  </div>
                  <div className="text-lg font-bold text-rose tabular-nums">
                    ${c.amount.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "tb" && (
        <div className="card shadow-card">
          <div className="label mb-3">{app.trialBalance}</div>
          <div className="space-y-1.5 text-sm">
            {tb.rows.map((r) => (
              <div
                key={r.account}
                className="flex justify-between items-center py-1.5 border-b border-gray-100 last:border-0"
              >
                <span className="text-gray-700 truncate pr-3">{r.account}</span>
                <span
                  className={`font-mono font-semibold tabular-nums ${
                    r.balance >= 0 ? "text-gray-900" : "text-rose"
                  }`}
                >
                  {r.balance.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div
            className={`mt-3 text-xs font-semibold flex items-center gap-1.5 ${
              tb.balanced ? "text-mint-dark" : "text-rose"
            }`}
          >
            {tb.balanced ? app.balanced : app.notBalanced}
          </div>
        </div>
      )}

      {tab === "bs" && (
        <div className="card shadow-card">
          <div className="flex justify-between items-center mb-3">
            <div className="label">{app.balanceSheet}</div>
            <div className="text-[10px] font-bold bg-surface px-2 py-1 rounded-full tracking-wider text-gray-600">
              USD
            </div>
          </div>
          <div className="space-y-2">
            <PLRow label={app.cash} value={bs.cash} tone="positive" />
            <PLRow
              label={app.debtorsOwed}
              value={bs.debtors}
              tone="positive"
            />
            <PLRow
              label={app.creditorsOwed}
              value={-bs.creditors}
              tone="negative"
            />
            <div className="border-t border-gray-100 pt-2 mt-2">
              <PLRow label={app.equity} value={bs.equity} tone="total" />
            </div>
          </div>
        </div>
      )}

      {tab === "ledger" && (
        <div className="card shadow-card">
          <div className="flex justify-between items-center mb-3">
            <div className="label">{app.generalLedger}</div>
            <div className="text-[10px] font-bold bg-surface px-2 py-1 rounded-full tracking-wider text-gray-600">
              {ledgerRows.length} {app.entries}
            </div>
          </div>
          <div className="overflow-x-auto -mx-1">
            <table className="w-full text-xs min-w-[500px]">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100">
                  <th className="py-2 px-1 font-semibold">{app.date}</th>
                  <th className="py-2 px-1 font-semibold">{app.description}</th>
                  <th className="py-2 px-1 font-semibold">{app.account}</th>
                  <th className="py-2 px-1 font-semibold text-right">{app.debit}</th>
                  <th className="py-2 px-1 font-semibold text-right">{app.credit}</th>
                </tr>
              </thead>
              <tbody>
                {ledgerRows.map((r) => (
                  <tr key={r.key} className="border-b border-gray-50 last:border-0">
                    <td className="py-2 px-1 text-gray-500 whitespace-nowrap">
                      {r.date}
                    </td>
                    <td className="py-2 px-1 text-gray-700 truncate max-w-[120px]">
                      {r.description}
                    </td>
                    <td className="py-2 px-1 text-gray-700">{r.account}</td>
                    <td className="py-2 px-1 text-right font-mono tabular-nums text-mint-dark">
                      {r.debit > 0 ? r.debit.toFixed(2) : ""}
                    </td>
                    <td className="py-2 px-1 text-right font-mono tabular-nums text-rose">
                      {r.credit > 0 ? r.credit.toFixed(2) : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-xs text-gray-400 mt-3">
            {app.ledgerNote}
          </div>
        </div>
      )}

      {showStatement && (
        <Statement
          transactions={transactions}
          onClose={() => setShowStatement(false)}
          lang={lang}
        />
      )}
    </div>
  );
}
