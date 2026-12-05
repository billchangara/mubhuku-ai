import { useEffect, useState } from "react";
import {
  Volume2,
  Send,
  CheckCircle,
  TrendingUp,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";
import { getFinancialAdvice } from "../services/caimex.js";
import { getDebtors } from "../lib/reports.js";
import { useSpeech } from "../hooks/useSpeech.js";
import { calculateLoan } from "../lib/loan.js";

const LOAN_KEY = "mubhuku_loan_state_v2";

const GROWTH_ADVICE = [
  "Your profit is growing steadily. Consider opening a second tuckshop or hiring a helper for busy days.",
  "Getting registered as a business could unlock bigger loans and school supply contracts.",
];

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

export default function Grow({ ledger }) {
  const { transactions } = ledger;
  const { speak } = useSpeech();

  const [advice, setAdvice] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reminded, setReminded] = useState({});
  const [loanState, setLoanState] = useState(() => {
    try {
      const raw = localStorage.getItem(LOAN_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (transactions.length === 0) {
      setLoading(false);
      setAdvice([]);
      if (loanState !== null) {
        setLoanState(null);
        try {
          localStorage.removeItem(LOAN_KEY);
        } catch {}
      }
      return;
    }
    setLoading(true);
    getFinancialAdvice(transactions).then((r) => {
      setAdvice(r.insights || []);
      setLoading(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transactions.length]);

  const handleLoanDecision = (decision, amount) => {
    const next = { status: decision, amount };
    setLoanState(next);
    try {
      localStorage.setItem(LOAN_KEY, JSON.stringify(next));
    } catch {}
  };

  const debtors = getDebtors(transactions);
  const loan = calculateLoan(transactions);
  const hasData = transactions.length > 0;

  if (!hasData) {
    return (
      <div className="p-6 text-center">
        <div className="card max-w-md mx-auto shadow-card">
          <div className="w-14 h-14 rounded-2xl bg-mint-light text-mint-dark flex items-center justify-center mx-auto mb-3">
            <TrendingUp size={28} />
          </div>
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
    <div className="p-4 lg:p-0 space-y-5 lg:grid lg:grid-cols-2 lg:gap-5 lg:space-y-0">
      {/* Cashflow insights — full width */}
      <section className="lg:col-span-2">
        <div className="flex justify-between items-center mb-2 px-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-teal-light text-teal-dark flex items-center justify-center">
              <Sparkles size={16} />
            </div>
            <div className="label">Cashflow Insights</div>
          </div>
          {advice.length > 0 && (
            <button
              onClick={() => speak(advice.join(". "))}
              className="p-1.5 text-econet rounded-lg hover:bg-econet/5"
              aria-label="Replay advice"
            >
              <Volume2 size={20} />
            </button>
          )}
        </div>
        {loading && (
          <div className="card text-sm text-gray-500 py-4 shadow-card">
            Getting advice…
          </div>
        )}
        <div className="grid gap-2 lg:grid-cols-3 lg:gap-3">
          {advice.map((a, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 shadow-card p-3.5 text-sm text-gray-800 animate-fade-up"
              style={{
                animationDelay: `${i * 60}ms`,
                animationFillMode: "both",
              }}
            >
              <div className="text-xs font-bold text-teal-dark mb-1">
                Insight {i + 1}
              </div>
              {a}
            </div>
          ))}
        </div>
      </section>

      {/* EcoCash reminders */}
      {debtors.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-2 px-1">
            <div className="w-7 h-7 rounded-lg bg-ecocash-light text-ecocash flex items-center justify-center">
              <Send size={16} />
            </div>
            <div className="label">EcoCash Reminders</div>
          </div>
          <div className="space-y-2">
            {debtors.map((d) => (
              <div
                key={d.party}
                className="card shadow-card flex items-center gap-3"
              >
                <Avatar name={d.party} />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-800 text-sm truncate">
                    {d.party}
                  </div>
                  <div className="text-xs text-gray-500">
                    owes ${d.amount.toFixed(2)}
                  </div>
                </div>
                <button
                  onClick={() => setReminded({ ...reminded, [d.party]: true })}
                  disabled={reminded[d.party]}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    reminded[d.party]
                      ? "bg-mint-light text-mint-dark"
                      : "bg-ecocash text-white active:scale-95"
                  }`}
                >
                  {reminded[d.party] ? (
                    <>
                      <CheckCircle size={14} /> Sent
                    </>
                  ) : (
                    <>
                      <Send size={14} /> Remind
                    </>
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
      <section>
        <div className="flex items-center gap-2 mb-2 px-1">
          <div className="w-7 h-7 rounded-lg bg-mint-light text-mint-dark flex items-center justify-center">
            <Wallet size={16} />
          </div>
          <div className="label">Relief Loan Offer</div>
        </div>

        {loan.eligible && loanState === null && (
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ecocash via-ecocash to-[#003d82] text-white p-5 shadow-card">
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/[0.08]" />
            <div className="absolute -bottom-10 -left-4 w-40 h-40 rounded-full bg-white/[0.05]" />
            <div className="relative">
              <div className="text-[10px] font-bold tracking-wider text-white/70">
                AVAILABLE NOW
              </div>
              <div className="text-3xl font-extrabold mt-1 tabular-nums">
                ${loan.amount}.00
              </div>
              <div className="text-sm text-white/90 mt-2">{loan.reason}</div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => handleLoanDecision("accepted", loan.amount)}
                  className="flex-1 bg-white text-ecocash py-3 rounded-xl font-bold text-sm active:scale-95 transition-transform"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleLoanDecision("declined", loan.amount)}
                  className="flex-1 bg-white/15 text-white py-3 rounded-xl font-semibold text-sm active:scale-95 transition-transform"
                >
                  Decline
                </button>
              </div>
            </div>
          </div>
        )}

        {loanState?.status === "accepted" && (
          <div className="card bg-mint-light border-mint text-mint-dark text-sm shadow-card">
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle size={18} /> ${loanState.amount}.00 relief loan
              accepted via EcoCash (mock).
            </div>
            <div className="text-xs mt-1 opacity-80">
              Funds will appear in your wallet.
            </div>
          </div>
        )}

        {loanState?.status === "declined" && (
          <div className="card text-sm text-gray-500 shadow-card">
            Loan declined. We will check again next week.
          </div>
        )}
      </section>

      {/* Growth advice — full width */}
      <section className="lg:col-span-2">
        <div className="flex items-center gap-2 mb-2 px-1">
          <div className="w-7 h-7 rounded-lg bg-coral-light text-coral flex items-center justify-center">
            <Zap size={16} />
          </div>
          <div className="label">Grow Your Business</div>
        </div>
        <div className="grid gap-2 lg:grid-cols-2 lg:gap-3">
          {GROWTH_ADVICE.map((a, i) => (
            <div
              key={i}
              className="card shadow-card text-sm text-gray-800 flex gap-3"
            >
              <div className="w-9 h-9 rounded-full bg-coral-light text-coral flex items-center justify-center flex-shrink-0 font-bold">
                {i + 1}
              </div>
              <div>{a}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
