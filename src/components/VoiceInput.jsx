import { useState } from "react";
import { X, Mic, Volume2 } from "lucide-react";
import { useSpeech } from "../hooks/useSpeech.js";
import {
  extractTransactionsFromText,
  getFinancialAdvice,
} from "../services/caimex.js";
import { DEMO_VOICE_TRANSCRIPT } from "../services/mockData.js";
import { T } from "../lib/i18n.js";

export default function VoiceInput({ onClose, onConfirm, existingTransactions, lang }) {
  const app = (T[lang] || T.en).app;
  const { listening, startListening, speak } = useSpeech();
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [extracted, setExtracted] = useState(null);
  const [advice, setAdvice] = useState(null);
  const [error, setError] = useState(null);

  const runExtraction = async (text) => {
    setLoading(true);
    setError(null);
    try {
      const result = await extractTransactionsFromText(text);
      const txns = result.transactions || [];
      setExtracted(txns);
      const adviceRes = await getFinancialAdvice([
        ...(existingTransactions || []),
        ...txns,
      ]);
      const insights = adviceRes.insights || [];
      setAdvice(insights);
      if (insights.length > 0) {
        speak(insights.join(". "));
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleListen = () => {
    setError(null);
    startListening((text) => {
      setTranscript(text);
      runExtraction(text);
    });
  };

  const handleUseDemo = () => {
    setTranscript(DEMO_VOICE_TRANSCRIPT);
    runExtraction(DEMO_VOICE_TRANSCRIPT);
  };

  const handleReset = () => {
    setTranscript("");
    setExtracted(null);
    setAdvice(null);
    setError(null);
  };

  const total = extracted ? extracted.reduce((s, t) => s + t.amount, 0) : 0;
  const showingInitial = !transcript && !loading;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
      <div className="bg-white w-full max-w-md rounded-t-3xl p-5 max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-econet">{app.speakTitle}</h2>
          <button onClick={onClose} className="p-1 -mr-1">
            <X size={24} />
          </button>
        </div>

        {showingInitial && (
          <>
            <div className="flex justify-center py-4">
              <button
                onClick={handleListen}
                disabled={listening}
                className={`w-32 h-32 rounded-full flex items-center justify-center text-white shadow-lg transition-all ${
                  listening
                    ? "bg-red-500 animate-pulse scale-110"
                    : "bg-econet active:scale-95"
                }`}
              >
                <Mic size={48} />
              </button>
            </div>
            <div className="text-center text-sm font-medium text-gray-700 mt-2">
              {listening ? app.listening : app.tapMic}
            </div>
            <div className="text-center text-xs text-gray-400 mt-1 px-4">
              {app.voiceExample}
            </div>
            <div className="text-center mt-4">
              <button
                onClick={handleUseDemo}
                className="text-xs text-gray-400 underline underline-offset-2"
              >
                {app.demoSentence}
              </button>
            </div>
          </>
        )}

        {transcript && (
          <div className="border border-gray-100 rounded-xl px-3 py-2 mb-3">
            <div className="label">{app.heard}</div>
            <div className="text-sm text-gray-800 mt-1">"{transcript}"</div>
          </div>
        )}

        {loading && (
          <div className="py-6 text-center">
            <div className="inline-block w-8 h-8 border-4 border-gray-200 border-t-econet rounded-full animate-spin mb-2" />
            <div className="text-sm text-gray-500">{app.thinking}</div>
          </div>
        )}
        {extracted && extracted.length > 0 && (
          <div className="mb-3">
            <div className="text-sm font-semibold text-econet mb-2">
              {extracted.length} {extracted.length === 1 ? app.ledgerEntry : app.ledgerEntries}
            </div>
            <div className="space-y-2">
              {extracted.map((t, i) => (
                <div key={i} className="border border-gray-100 rounded-xl px-3 py-2 text-sm">
                  <div className="flex justify-between">
                    <div className="font-semibold text-gray-800">{t.item}</div>
                    <div className="font-bold">${t.amount.toFixed(2)}</div>
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {t.type} · {t.status}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center py-2 border-t border-gray-100 mt-2">
              <span className="text-sm font-medium text-gray-600">{app.total}</span>
              <span className="text-base font-bold text-econet">${total.toFixed(2)}</span>
            </div>
          </div>
        )}

        {advice && advice.length > 0 && (
          <div className="mb-3">
            <div className="flex justify-between items-center mb-2">
              <div className="text-sm font-semibold text-econet">{app.advice}</div>
              <button
                onClick={() => speak(advice.join(". "))}
                className="p-1 text-econet"
                aria-label="Replay advice"
              >
                <Volume2 size={20} />
              </button>
            </div>
            <div className="space-y-2">
              {advice.map((a, i) => (
                <div
                  key={i}
                  className="bg-ecocash-light rounded-xl px-3 py-2 text-sm text-gray-800"
                >
                  {a}
                </div>
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-sm text-red-700 mb-3">
            {error}
          </div>
        )}

        {extracted && extracted.length > 0 && (
          <button onClick={() => onConfirm(extracted)} className="btn-primary">
            {app.addBooks}
          </button>
        )}

        {transcript && !loading && (
          <div className="text-center mt-3">
            <button
              onClick={handleReset}
              className="text-xs text-gray-400 underline underline-offset-2"
            >
              {app.tryAgain}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}