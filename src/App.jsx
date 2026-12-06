import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import Grow from "./pages/Grow.jsx";
import LanguageModal from "./components/LanguageModal.jsx";
import Walkthrough from "./components/Walkthrough.jsx";
import { useLedger } from "./hooks/useLedger.js";
import { useLanguage } from "./hooks/useLanguage.js";
import { DEMO_BOOK_TRANSACTIONS } from "./services/mockData.js";
import { LANGS } from "./lib/i18n.js";

export default function App() {
  const [tab, setTab] = useState("home");
  const ledger = useLedger();
  const {
    lang,
    setLang,
    changeLanguage,
    tourDone,
    completeTour,
    replayTour,
    ready,
  } = useLanguage();
  const isEmpty = ledger.transactions.length === 0;

  if (!ready) return null;

  if (!lang) {
    return <LanguageModal onSelect={setLang} />;
  }

  const cycleLang = () => {
    const index = LANGS.findIndex((language) => language.code === lang);
    const next = LANGS[(index + 1) % LANGS.length];
    setLang(next.code);
  };

  if (!tourDone) {
    return (
      <>
        <Layout
          tab={tab}
          setTab={setTab}
          isEmpty={isEmpty}
          onLoadDemo={() => ledger.replaceTransactions(DEMO_BOOK_TRANSACTIONS)}
          onReset={ledger.clear}
          lang={lang}
          onCycleLang={cycleLang}
          onReplayTour={() => {}}
        >
          <div key={tab}>
            {tab === "home" && (
              <Home ledger={ledger} setTab={setTab} lang={lang} />
            )}
            {tab === "books" && <Books ledger={ledger} lang={lang} />}
            {tab === "grow" && <Grow ledger={ledger} lang={lang} />}
          </div>
        </Layout>
        <Walkthrough
          lang={lang}
          setTab={setTab}
          onComplete={completeTour}
          onChangeLanguage={changeLanguage}
        />
      </>
    );
  }

  return (
    <Layout
      tab={tab}
      setTab={setTab}
      isEmpty={isEmpty}
      onLoadDemo={() => ledger.replaceTransactions(DEMO_BOOK_TRANSACTIONS)}
      onReset={ledger.clear}
      lang={lang}
      onCycleLang={cycleLang}
      onReplayTour={replayTour}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          {tab === "home" && (
            <Home ledger={ledger} setTab={setTab} lang={lang} />
          )}
          {tab === "books" && <Books ledger={ledger} lang={lang} />}
          {tab === "grow" && <Grow ledger={ledger} lang={lang} />}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
