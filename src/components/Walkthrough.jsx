import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Camera, Mic, BookOpen, TrendingUp, X, MousePointer2 } from "lucide-react";
import { T } from "../lib/i18n.js";

const ICONS = [Camera, Mic, BookOpen, TrendingUp];
const TINTS = [
  "bg-teal-light text-teal-dark",
  "bg-sky-light text-sky",
  "bg-coral-light text-coral",
  "bg-mint-light text-mint-dark",
];

export default function Walkthrough({ lang, onComplete, onChangeLanguage }) {
  const [step, setStep] = useState(0);
  const t = (T[lang] || T.en).walkthrough;
  const screens = t.screens;
  const total = screens.length;
  const isLast = step === total - 1;
  const screen = screens[step];
  const Icon = ICONS[step];
  const tint = TINTS[step];

  const handleNext = () => {
    if (isLast) onComplete();
    else setStep(step + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-econet z-[100] flex items-center justify-center p-6 overflow-y-auto"
    >
      <motion.div
        initial={{ scale: 0.96, y: 18 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="w-full max-w-md my-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-1.5">
            {screens.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === step
                    ? "w-8 bg-white"
                    : i < step
                    ? "w-3 bg-white/70"
                    : "w-3 bg-white/30"
                }`}
              />
            ))}
          </div>
          <button
            onClick={onComplete}
            className="text-xs text-white/70 hover:text-white font-semibold flex items-center gap-1"
          >
            <X size={14} /> {t.skip}
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 36, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -36, scale: 0.97 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="bg-white rounded-3xl p-6 shadow-xl"
          >
            <motion.div
              key={`${step}-icon`}
              initial={{ rotate: -12, scale: 0.7 }}
              animate={{ rotate: 0, scale: [0.7, 1.12, 1] }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`w-16 h-16 rounded-2xl ${tint} flex items-center justify-center mb-5`}
            >
              <Icon size={32} strokeWidth={2.2} />
            </motion.div>
            <h2 className="text-xl font-bold text-econet mb-2">{screen.title}</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{screen.body}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-2 mt-6">
          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="px-5 py-3 rounded-xl bg-white/15 text-white font-semibold text-sm active:scale-95 transition-transform"
            >
              {t.back}
            </button>
          )}
          <button
            onClick={handleNext}
            className="relative flex-1 bg-white text-econet font-bold py-3 rounded-xl text-sm active:scale-95 transition-transform shadow-md"
          >
            {isLast ? t.getStarted : t.next}
            <motion.span
              initial={{ x: 12, y: 12, opacity: 0 }}
              animate={{ x: [12, 2, 12], y: [12, 2, 12], opacity: [0, 1, 0] }}
              transition={{ delay: 0.45, duration: 1.6, repeat: Infinity, repeatDelay: 0.8 }}
              className="absolute right-3 bottom-1 text-econet/70"
            >
              <MousePointer2 size={18} fill="currentColor" />
            </motion.span>
          </button>
        </div>

        {isLast && (
          <button
            onClick={onChangeLanguage}
            className="w-full text-center text-xs text-white/60 hover:text-white mt-3"
          >
            {t.changeLanguage}
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}
