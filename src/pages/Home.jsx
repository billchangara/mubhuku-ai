import { useState } from "react";
import { Camera, Mic } from "lucide-react";
import {
  getCashBalance,
  getTotalProfit,
  getTotalOwedToMe,
} from "../lib/reports.js";
import { DEMO_BOOK_TRANSACTIONS } from "../services/mockData.js";
import PhotoUpload from "../components/PhotoUpload.jsx";
import VoiceInput from "../components/VoiceInput.jsx";

export default function Home({ ledger, setTab }) {
  const { transactions, addTransactions, replaceTransactions, clear } = ledger;
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);

  const cash = getCashBalance(transactions);
  const profit = getTotalProfit(transactions);
  const owed = getTotalOwedToMe(transactions);
  const isEmpty = transactions.length === 0;

  const handleScan = () => setShowPhotoModal(true);
  const handleVoice = () => setShowVoiceModal(true);
  const handleLoadDemo = () => replaceTransactions(DEMO_BOOK_TRANSACTIONS);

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
    <div className="p-4 space-y-4">
      <div className="card bg-econet text-white border-0">
        <div className="label text-white/70">Cash Balance</div>
        <div className="text-4xl font-bold mt-1">${cash.usd.toFixed(2)}</div>
        {cash.zig > 0 && (
          <div className="text-sm text-white/80 mt-1">ZiG {cash.zig.toFixed(2)}</div>
        )}
        {isEmpty && (
          <div className="text-xs text-white/60 mt-2">No entries yet — scan your first page</div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="card">
          <div className="label">Total Profit</div>
          <div className="big-number mt-1">${profit.usd.profit.toFixed(2)}</div>
        </div>
        <div className="card">
          <div className="label">Owed To Me</div>
          <div className="big-number mt-1 text-ecocash">${owed.toFixed(2)}</div>
        </div>
      </div>

      <button onClick={handleScan} className="btn-primary flex items-center justify-center gap-3">
        <Camera size={22} /> Scan Book / Receipt
      </button>

      <button onClick={handleVoice} className="btn-secondary flex items-center justify-center gap-3">
        <Mic size={22} /> Speak a Sale
      </button>

      <div className="text-center pt-2 lg:hidden">
        {isEmpty ? (
          <button
            onClick={handleLoadDemo}
            className="text-xs text-gray-400 underline underline-offset-2"
          >
            Load demo data
          </button>
        ) : (
          <button
            onClick={clear}
            className="text-xs text-gray-400 underline underline-offset-2"
          >
            Reset all data
          </button>
        )}
      </div>

      {showPhotoModal && (
        <PhotoUpload
          onClose={() => setShowPhotoModal(false)}
          onConfirm={handlePhotoConfirm}
        />
      )}

      {showVoiceModal && (
        <VoiceInput
          onClose={() => setShowVoiceModal(false)}
          onConfirm={handleVoiceConfirm}
          existingTransactions={transactions}
        />
      )}
    </div>
  );
}