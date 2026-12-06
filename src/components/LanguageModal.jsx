import { motion } from "motion/react";
import { Globe } from "lucide-react";
import { LANGS, T } from "../lib/i18n.js";

export default function LanguageModal({ onSelect }) {
  return (
    <div className="fixed inset-0 bg-econet z-[100] flex items-center justify-center p-6 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-md my-auto"
      >
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-4">
            <Globe size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Mubhuku AI</h1>
          <p className="text-white/70 text-sm mt-1">
            Choose your language · Sarudza mutauro · Khetha ulimi lwakho
          </p>
        </div>

        <div className="space-y-2">
          {LANGS.map((l) => {
            const t = T[l.code];
            return (
              <button
                key={l.code}
                onClick={() => onSelect(l.code)}
                className="w-full bg-white rounded-2xl px-5 py-4 flex items-center justify-between active:scale-[0.98] transition-transform shadow-md hover:shadow-lg"
              >
                <div className="text-left">
                  <div className="text-base font-bold text-econet">
                    {l.native}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {t.continueIn}
                  </div>
                </div>
                <div className="text-2xl">{l.code === "en" ? "🇬🇧" : "🇿🇼"}</div>
              </button>
            );
          })}
        </div>

        <p className="text-center text-white/50 text-xs mt-6">
          {T.en.footerNote}
        </p>
      </motion.div>
    </div>
  );
}
