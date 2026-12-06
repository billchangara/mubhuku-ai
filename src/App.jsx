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

export default function App() {
  const [tab, setTab] = useState("home");
  const ledger = useLedger();
  const {
    lang,
    setLang,
    resetLanguage,
    walkthroughDone,
    completeWalkthrough,
    ready,
  } = useLanguage();
  const isEmpty = ledger.transactions.length === 0;

  if (!ready) return null;

  if (!lang) {
    return <LanguageModal onSelect={setLang} />;
  }

  if (!walkthroughDone) {
    return (
      <Walkthrough
        lang={lang}
        onComplete={completeWalkthrough}
        onChangeLanguage={resetLanguage}
      />
    );
  }

  return (
    <Layout
      tab={tab}
      setTab={setTab}
      isEmpty={isEmpty}
      lang={lang}
      onChangeLanguage={resetLanguage}
      onLoadDemo={() => ledger.replaceTransactions(DEMO_BOOK_TRANSACTIONS)}
      onReset={ledger.clear}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          {tab === "home" && <Home ledger={ledger} setTab={setTab} lang={lang} />}
          {tab === "books" && <Books ledger={ledger} lang={lang} />}
          {tab === "grow" && <Grow ledger={ledger} lang={lang} />}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
