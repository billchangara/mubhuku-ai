import { useState } from "react";
import { X, Upload, FileText } from "lucide-react";
import { extractTransactionsFromImage } from "../services/caimex.js";
import { T } from "../lib/i18n.js";

export default function PhotoUpload({ onClose, onConfirm, lang }) {
  const app = (T[lang] || T.en).app;
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [extracted, setExtracted] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const scan = async (imageSource) => {
    setLoading(true);
    try {
      const result = await extractTransactionsFromImage(imageSource);
      setExtracted(result.transactions || []);
    } catch (err) {
      alert("Scan failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUseDemo = () => {
    scan("data:image/png;base64,DEMO_PLACEHOLDER");
  };

  const totalAmount = extracted
    ? extracted.reduce((s, t) => s + t.amount, 0)
    : 0;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
      <div className="bg-white w-full max-w-md rounded-t-3xl p-5 max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-econet">{app.scanBook}</h2>
          <button onClick={onClose} className="p-1 -mr-1">
            <X size={24} />
          </button>
        </div>

        {!extracted && !loading && !preview && (
          <>
            <label className="block border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center cursor-pointer hover:border-econet transition-colors">
              <Upload className="mx-auto mb-3 text-gray-400" size={36} />
              <div className="text-sm font-medium text-gray-700">
                {app.uploadBook}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                {app.uploadHint}
              </div>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFile}
                className="hidden"
              />
            </label>

            <button
              onClick={handleUseDemo}
              className="w-full text-center text-xs text-gray-400 underline underline-offset-2 mt-4"
            >
              {app.useDemoBook}
            </button>
          </>
        )}

        {preview && !extracted && !loading && (
          <>
            <img src={preview} alt="Book preview" className="rounded-2xl w-full mb-3 max-h-64 object-contain bg-gray-50" />
            <button onClick={() => scan(preview)} className="btn-primary">
              {app.scanAI}
            </button>
          </>
        )}

        {loading && (
          <div className="py-12 text-center">
            <div className="inline-block w-10 h-10 border-4 border-gray-200 border-t-econet rounded-full animate-spin mb-3" />
            <div className="text-sm text-gray-500">{app.scanningAI}</div>
            <div className="text-xs text-gray-400 mt-1">{app.reading}</div>
          </div>
        )}

        {extracted && (
          <>
            <div className="flex items-center gap-2 mb-3">
              <FileText size={18} className="text-econet" />
              <div className="text-sm font-semibold text-econet">
                {app.extracted} {extracted.length} {app.transactions}
              </div>
            </div>

            <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
              {extracted.map((t, i) => (
                <div key={i} className="border border-gray-100 rounded-xl px-3 py-2 text-sm">
                  <div className="flex justify-between items-start">
                    <div className="font-semibold text-gray-800">{t.item}</div>
                    <div className="font-bold text-gray-900">${t.amount.toFixed(2)}</div>
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {t.type} · {t.status}
                    {t.party ? ` · ${t.party}` : ""}
                    {t.date ? ` · ${t.date}` : ""}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center py-2 mb-3 border-t border-gray-100">
              <span className="text-sm font-medium text-gray-600">{app.total}</span>
              <span className="text-lg font-bold text-econet">${totalAmount.toFixed(2)}</span>
            </div>

            <button onClick={() => onConfirm(extracted)} className="btn-primary">
              {app.addBooks}
            </button>
          </>
        )}
      </div>
    </div>
  );
}