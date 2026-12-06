import { useState, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { T } from "../lib/i18n.js";

const STEPS = [
  { target: "wallet", tab: "home", position: "bottom" },
  { target: "scan-btn", tab: "home", position: "top" },
  { target: "voice-btn", tab: "home", position: "top" },
  { target: "nav-books", tab: "books", position: "right" },
  { target: "nav-grow", tab: "grow", position: "right" },
  { target: null, tab: null, position: "center" },
];

function findVisible(selector) {
  const elements = document.querySelectorAll(selector);
  for (const element of elements) {
    const rect = element.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) return element;
  }
  return null;
}

function computeRect(target) {
  if (!target) return null;
  const element = findVisible(`[data-tour="${target}"]`);
  if (!element) return null;
  const rect = element.getBoundingClientRect();
  const borderRadius = getComputedStyle(element).borderRadius;
  return {
    top: rect.top,
    left: rect.left,
    right: rect.right,
    bottom: rect.bottom,
    width: rect.width,
    height: rect.height,
    borderRadius: borderRadius === "0px" ? "16px" : borderRadius,
  };
}

function tooltipStyle(rect, position) {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const margin = 16;
  const tooltipWidth = Math.min(320, viewportWidth - margin * 2);
  const maxTop = Math.max(margin, viewportHeight - 276);

  if (!rect || position === "center") {
    return {
      left: "50%",
      top: "50%",
      transform: "translate(-50%, -50%)",
      width: tooltipWidth,
    };
  }

  let top = 0;
  let left = 0;
  const centeredLeft = Math.max(
    margin,
    Math.min(
      rect.left + rect.width / 2 - tooltipWidth / 2,
      viewportWidth - tooltipWidth - margin,
    ),
  );

  if (position === "bottom") {
    top = rect.bottom + 12;
    left = centeredLeft;
    if (top + 260 > viewportHeight) top = rect.top - 272;
  } else if (position === "top") {
    top = rect.top - 272;
    left = centeredLeft;
    if (top < margin) top = rect.bottom + 12;
  } else if (position === "right") {
    top = Math.max(
      margin,
      Math.min(rect.top + rect.height / 2 - 130, maxTop),
    );
    if (rect.right + margin + tooltipWidth <= viewportWidth - margin) {
      left = rect.right + margin;
    } else if (rect.left - margin - tooltipWidth >= margin) {
      left = rect.left - tooltipWidth - margin;
    } else {
      left = centeredLeft;
      top = rect.top - 272 >= margin ? rect.top - 272 : rect.bottom + 12;
    }
  }

  return {
    left: Math.max(margin, Math.min(left, viewportWidth - tooltipWidth - margin)),
    top: Math.max(margin, Math.min(top, maxTop)),
    width: tooltipWidth,
  };
}

export default function Walkthrough({
  lang,
  setTab,
  onComplete,
  onChangeLanguage,
}) {
  const [step, setStep] = useState(0);
  const [rect, setRect] = useState(null);
  const t = T[lang]?.walkthrough?.steps ? T[lang].walkthrough : T.en.walkthrough;
  const screens = t.steps;
  const total = screens.length;
  const isLast = step === total - 1;

  const recompute = useCallback(() => {
    const current = STEPS[step];
    if (current.tab && setTab) setTab(current.tab);
    let secondFrame;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        setRect(computeRect(current.target));
      });
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
    };
  }, [step, setTab]);

  useEffect(() => recompute(), [recompute]);

  useEffect(() => {
    const updateRect = () => setRect(computeRect(STEPS[step].target));
    window.addEventListener("resize", updateRect);
    window.addEventListener("scroll", updateRect, true);
    return () => {
      window.removeEventListener("resize", updateRect);
      window.removeEventListener("scroll", updateRect, true);
    };
  }, [step]);

  const handleNext = () => {
    if (isLast) onComplete();
    else setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const currentStep = STEPS[step];
  const screen = screens[step];
  const position = tooltipStyle(rect, currentStep.position);

  return (
    <div className="fixed inset-0 z-[200]" aria-modal="true" role="dialog">
      {rect ? (
        <>
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              height: rect.top,
              background: "rgba(10, 20, 20, 0.78)",
            }}
          />
          <div
            style={{
              position: "fixed",
              top: rect.bottom,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(10, 20, 20, 0.78)",
            }}
          />
          <div
            style={{
              position: "fixed",
              top: rect.top,
              left: 0,
              width: rect.left,
              height: rect.height,
              background: "rgba(10, 20, 20, 0.78)",
            }}
          />
          <div
            style={{
              position: "fixed",
              top: rect.top,
              left: rect.right,
              right: 0,
              height: rect.height,
              background: "rgba(10, 20, 20, 0.78)",
            }}
          />
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            style={{
              position: "fixed",
              top: rect.top - 6,
              left: rect.left - 6,
              width: rect.width + 12,
              height: rect.height + 12,
              borderRadius: `calc(${rect.borderRadius} + 6px)`,
              pointerEvents: "none",
              boxShadow:
                "0 0 0 3px rgba(16,185,129,0.9), 0 0 48px 12px rgba(16,185,129,0.55)",
            }}
          />
        </>
      ) : (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(10, 20, 20, 0.85)",
          }}
        />
      )}

      <motion.div
        key={step}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        style={{
          position: "fixed",
          ...position,
          zIndex: 210,
          maxHeight: "calc(100vh - 32px)",
          overflowY: "auto",
        }}
        className="bg-white rounded-2xl p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-teal-dark">
            {t.step} {step + 1} {t.of} {total}
          </div>
          <button
            onClick={onComplete}
            className="p-1 -mr-1 -mt-1 text-gray-400 hover:text-gray-700"
            aria-label={t.skip}
          >
            <X size={18} />
          </button>
        </div>

        <h3 className="text-lg font-bold text-econet mb-2 leading-tight">
          {screen.title}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          {screen.body}
        </p>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: total }).map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all ${
                  index === step
                    ? "w-5 bg-econet"
                    : index < step
                      ? "w-1.5 bg-econet/60"
                      : "w-1.5 bg-gray-200"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-1.5">
            {step > 0 && (
              <button
                onClick={handleBack}
                className="px-3 py-2 text-xs font-semibold text-gray-600 rounded-lg hover:bg-gray-100"
              >
                {t.back}
              </button>
            )}
            <button
              onClick={handleNext}
              className="px-4 py-2 text-xs font-bold text-white bg-econet rounded-lg active:scale-95 transition-transform"
            >
              {isLast ? t.getStarted : t.next}
            </button>
          </div>
        </div>

        <div className="text-center mt-3">
          <button
            onClick={onComplete}
            className="text-[11px] text-gray-400 hover:text-gray-600 underline underline-offset-2"
          >
            {t.skip}
          </button>
        </div>

        {isLast && (
          <div className="text-center mt-2">
            <button
              onClick={onChangeLanguage}
              className="text-[11px] text-gray-400 hover:text-gray-600"
            >
              {t.changeLanguage}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
