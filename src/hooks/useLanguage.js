import { useState, useEffect, useCallback } from "react";

const LANG_KEY = "mubhuku_lang_v1";
const WALK_KEY = "mubhuku_walkthrough_v1";

export function useLanguage() {
  const [lang, setLangState] = useState(null);
  const [walkthroughDone, setWalkthroughDone] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLangState(null);
    setWalkthroughDone(false);
    try {
      localStorage.removeItem(LANG_KEY);
      localStorage.removeItem(WALK_KEY);
    } catch {}
    setReady(true);
  }, []);

  const setLang = useCallback((code) => {
    setLangState(code);
    try {
      localStorage.setItem(LANG_KEY, code);
    } catch {}
  }, []);

  const resetLanguage = useCallback(() => {
    setLangState(null);
    setWalkthroughDone(false);
    try {
      localStorage.removeItem(LANG_KEY);
      localStorage.removeItem(WALK_KEY);
    } catch {}
  }, []);

  const completeWalkthrough = useCallback(() => {
    setWalkthroughDone(true);
    try {
      localStorage.setItem(WALK_KEY, "done");
    } catch {}
  }, []);

  return {
    lang,
    setLang,
    resetLanguage,
    walkthroughDone,
    completeWalkthrough,
    ready,
  };
}
