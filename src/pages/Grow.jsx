import { useEffect, useState } from "react";
import { Volume2, Send, CheckCircle, TrendingUp } from "lucide-react";
import { getFinancialAdvice } from "../services/caimex.js";
import { getDebtors } from "../lib/reports.js";
import { useSpeech } from "../hooks/useSpeech.js";
import { DEMO_LOAN } from "../services/mockData.js";

const LOAN_KEY = "mubhuku_loan_status_v1";

const GROWTH_ADVICE = [
  "Your profit is growing steadily. Consider opening a second tuckshop or hiring a helper for busy days.",
  "Getting registered as a business could unlock bigger loans and school supply contracts.",
];

export default function Grow({ ledger }) {
  const { transactions } = ledger;
  const { speak } = useSpeech();

  const [advice, setAdvice] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reminded, setReminded] = useState({});
  const [loanStatus, setLoanStatus] = useState(() => {
    try { return localStorage.getItem(LOAN_KEY); } catch { return null; }
  });

  useEffect(() => {
    if (transactions.length === 0) {
      setLoading(false);
      setAdvice([]);
      if (loanStatus !== null) {
        setLoanStatus(null);
        try { localStorage.removeItem(LOAN_KEY); } catch {}
      }
      return;
    }
    setLoading(true);
    getFinancialAdvice(transactions).then((r) => {
      setAdvice(r.insights || []);
      setLoading(false);
    });
  }, [transactions.length]);

  const handleLoanDecision = (decision) => {
    setLoanStatus(decision);
    try { localStorage.setItem(LOAN_KEY, decision); } catch {}
  };

  const debtors = getDebtors(transactions);
  const hasData = transactions.length > 0;

  if (!hasData) {
    return (
      <div className="p-6 text-center">
        <div className="card">
          <TrendingUp className="mx-auto mb-2 text-econet" size={32} />
          <div className="text-lg font-semibold text-econet mb-2">Grow</div>
          <div className="text-sm text-gray-500">
            Scan your first page or speak a sale on Home to see cashflow
            insights, reminders, and growth advice here.
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="p-4 space-y-5">
      {/* Cashflow insights */}
      <section>
        <div className="flex justify-between items-center mb-2">
          <div className="label">Cashflow Insights</div>
          {advice.length > 0 && (
            <button
              onClick={() => speak(advice.join(". "))}
              className="p-1 text-econet"
              aria-label="Replay advice"
            >
              <Volume2 size={20} />
            </button>
          )}
        </div>
        {loading && (
          <div className="text-sm text-gray-500 py-2">Getting advice…</div>
        )}
        <div className="space-y-2">
          {advice.map((a, i) => (
            <div key={i} className="bg-ecocash-light rounded-xl px-3 py-2 text-sm text-gray-800">
              {a}
            </div>
          ))}
        </div>
      </section>

      {/* EcoCash reminders */}
      {debtors.length > 0 && (
        <section>
          <div className="label mb-2">EcoCash Reminders</div>
          <div className="space-y-2">
            {debtors.map((d) => (
              <div key={d.party} className="card flex justify-between items-center">
                <div>
                  <div className="font-semibold text-gray-800 text-sm">{d.party}</div>
                  <div className="text-xs text-gray-500">owes ${d.amount.toFixed(2)}</div>
                </div>
                <button
                  onClick={() => setReminded({ ...reminded, [d.party]: true })}
                  disabled={reminded[d.party]}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    reminded[d.party]
                      ? "bg-green-100 text-green-700"
                      : "bg-ecocash text-white active:scale-95"
                  }`}
                >
                  {reminded[d.party] ? (
                    <><CheckCircle size={14} /> Sent</>
                  ) : (
                    <><Send size={14} /> Remind</>
                  )}
                </button>
              </div>
            ))}
          </div>
          <div className="text-xs text-gray-400 mt-1.5 px-1">
            Sends an EcoCash payment request (mock)
          </div>
        </section>
      )}

      {/* Relief loan */}
      {DEMO_LOAN.eligible && loanStatus === null && (
        <section>
          <div className="label mb-2">Relief Loan Offer</div>
          <div className="card bg-ecocash-light border-ecocash">
            <div className="text-2xl font-bold text-gray-900">
              ${DEMO_LOAN.amount} EcoCash Loan
            </div>
            <div className="text-sm text-gray-700 mt-1">{DEMO_LOAN.reason}</div>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => handleLoanDecision("accepted")}
                className="flex-1 bg-ecocash text-white py-3 rounded-xl font-semibold text-sm active:scale-95 transition-transform"
              >
                Accept
              </button>
              <button
                onClick={() => handleLoanDecision("declined")}
                className="flex-1 bg-white border border-gray-200 py-3 rounded-xl font-semibold text-sm active:scale-95 transition-transform"
              >
                Decline
              </button>
            </div>
          </div>
        </section>
      )}

      {loanStatus === "accepted" && (
        <div className="card bg-green-50 border-green-200 text-green-800 text-sm">
          ✓ ${DEMO_LOAN.amount} relief loan accepted via EcoCash (mock). Funds will appear in your wallet.
        </div>
      )}

      {loanStatus === "declined" && (
        <div className="card text-sm text-gray-500">
          Loan declined. We will check again next week.
        </div>
      )}

      {/* Growth advice */}
      <section>
        <div className="label mb-2">Grow Your Business</div>
        <div className="space-y-2">
          {GROWTH_ADVICE.map((a, i) => (
            <div key={i} className="card text-sm text-gray-800">
              {a}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}