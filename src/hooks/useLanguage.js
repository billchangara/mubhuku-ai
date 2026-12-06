import { useState, useEffect, useCallback } from "react";

const LANG_KEY = "mubhuku_lang_v2";
const TOUR_KEY = "mubhuku_tour_done_v2";

export function useLanguage() {
  const [lang, setLangState] = useState(null);
  const [tourDone, setTourDone] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LANG_KEY);
      if (stored) setLangState(stored);
      if (localStorage.getItem(TOUR_KEY) === "done") setTourDone(true);
    } catch {}
    setReady(true);
  }, []);

  const setLang = useCallback((code) => {
    setLangState(code);
    try {
      localStorage.setItem(LANG_KEY, code);
    } catch {}
  }, []);

  const changeLanguage = useCallback(() => {
    setLangState(null);
    try {
      localStorage.removeItem(LANG_KEY);
    } catch {}
  }, []);

  const completeTour = useCallback(() => {
    setTourDone(true);
    try {
      localStorage.setItem(TOUR_KEY, "done");
    } catch {}
  }, []);

  const replayTour = useCallback(() => {
    setTourDone(false);
    try {
      localStorage.removeItem(TOUR_KEY);
    } catch {}
  }, []);

  return {
    lang,
    setLang,
    changeLanguage,
    tourDone,
    completeTour,
    replayTour,
    ready,
  };
}
