import { useState } from "react";
import { Camera, Mic, BookOpen, TrendingUp } from "lucide-react";
import {
  getCashBalance,
  getTotalProfit,
  getTotalOwedToMe,
} from "../lib/reports.js";
import { DEMO_BOOK_TRANSACTIONS } from "../services/mockData.js";
import PhotoUpload from "../components/PhotoUpload.jsx";
import VoiceInput from "../components/VoiceInput.jsx";
import { useCountUp } from "../hooks/useCountUp.js";
import { T } from "../lib/i18n.js";

export default function Home({ ledger, setTab, lang }) {
  const app = (T[lang] || T.en).app;
  const { transactions, addTransactions, replaceTransactions, clear } = ledger;
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);

  const cash = getCashBalance(transactions);
  const profit = getTotalProfit(transactions);
  const owed = getTotalOwedToMe(transactions);
  const isEmpty = transactions.length === 0;
  const cashAnimated = useCountUp(cash.usd);

  const handleScan = () => setShowPhotoModal(true);
  const handleVoice = () => setShowVoiceModal(true);
  const handleLoadDemo = () => replaceTransactions(DEMO_BOOK_TRANSACTIONS);
  const goTo = (t) => setTab && setTab(t);

  const handlePhotoConfirm = (newTxns) => {
    addTransactions(newTxns);
    setShowPhotoModal(false);
  };

  const handleVoiceConfirm = (newTxns) => {
    addTransactions(newTxns);
    setShowVoiceModal(false);
    if (setTab) setTab("grow");
  };

  return (
    <div className="p-4 lg:p-0 space-y-4 lg:space-y-5">
      <div data-tour="wallet" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-econet via-econet to-econet-dark text-white p-6 shadow-card">
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/[0.06]" />
        <div className="absolute -bottom-16 -left-8 w-48 h-48 rounded-full bg-white/[0.04]" />
        <div className="relative">
          <div className="flex justify-between items-start">
            <div className="label text-white/70">{app.cashBalance}</div>
            <div className="text-[10px] font-bold bg-white/15 px-2.5 py-1 rounded-full tracking-wider">
              USD
            </div>
          </div>
          <div className="text-5xl font-extrabold mt-2 tabular-nums">
            ${cashAnimated.toFixed(2)}
          </div>
          {cash.zig > 0 && (
            <div className="text-sm text-white/80 mt-1">
              ZiG {cash.zig.toFixed(2)}
            </div>
          )}
          {isEmpty && (
            <div className="text-xs text-white/60 mt-3">
              {app.noEntries}
            </div>
          )}
        </div>
      </div>

      <div>
        <div className="label mb-2 px-1">{app.quickActions}</div>
        <div className="grid grid-cols-4 gap-2 lg:gap-3">
          <ServiceIcon
            Icon={Camera}
            label={app.scanBook}
            tint="teal"
            onClick={handleScan}
            dataTour="scan-btn"
          />
          <ServiceIcon
            Icon={Mic}
            label={app.speakSale}
            tint="sky"
            onClick={handleVoice}
            dataTour="voice-btn"
          />
          <ServiceIcon
            Icon={BookOpen}
            label={app.books}
            tint="coral"
            onClick={() => goTo("books")}
          />
          <ServiceIcon
            Icon={TrendingUp}
            label={app.grow}
            tint="mint"
            onClick={() => goTo("grow")}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:gap-4">
        <div className="card shadow-card animate-fade-up">
          <div className="label">{app.totalProfit}</div>
          <div className="text-2xl lg:text-3xl font-bold mt-1 text-mint-dark tabular-nums">
            ${profit.usd.profit.toFixed(2)}
          </div>
        </div>
        <div
          className="card shadow-card animate-fade-up"
          style={{ animationDelay: "80ms", animationFillMode: "both" }}
        >
          <div className="label">{app.owedToMe}</div>
          <div className="text-2xl lg:text-3xl font-bold mt-1 text-ecocash tabular-nums">
            ${owed.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="text-center pt-2 lg:hidden">
        {isEmpty ? (
          <button
            onClick={handleLoadDemo}
            className="text-xs text-gray-400 underline underline-offset-2"
          >
            {app.loadDemo}
          </button>
        ) : (
          <button
            onClick={clear}
            className="text-xs text-gray-400 underline underline-offset-2"
          >
            {app.resetAll}
          </button>
        )}
      </div>

      {showPhotoModal && (
        <PhotoUpload
          onClose={() => setShowPhotoModal(false)}
          onConfirm={handlePhotoConfirm}
          lang={lang}
        />
      )}

      {showVoiceModal && (
        <VoiceInput
          onClose={() => setShowVoiceModal(false)}
          onConfirm={handleVoiceConfirm}
          existingTransactions={transactions}
          lang={lang}
        />
      )}
    </div>
  );
}

const TINT_MAP = {
  teal: "bg-teal-light text-teal-dark",
  sky: "bg-sky-light text-sky",
  coral: "bg-coral-light text-coral",
  mint: "bg-mint-light text-mint-dark",
};

function ServiceIcon({ Icon, label, tint, onClick, dataTour }) {
  return (
    <button
      onClick={onClick}
      data-tour={dataTour}
      className="flex flex-col items-center gap-1.5 rounded-2xl active:scale-95 transition-transform"
    >
      <div
        className={`w-14 h-14 lg:w-16 lg:h-16 rounded-2xl ${TINT_MAP[tint]} flex items-center justify-center shadow-card`}
      >
        <Icon size={24} strokeWidth={2.2} />
      </div>
      <span className="text-[11px] lg:text-xs font-semibold text-gray-700 text-center leading-tight">
        {label}
      </span>
    </button>
  );
}
