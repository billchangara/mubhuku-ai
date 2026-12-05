import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import Grow from "./pages/Grow.jsx";
import { useLedger } from "./hooks/useLedger.js";
import { DEMO_BOOK_TRANSACTIONS } from "./services/mockData.js";

export default function App() {
  const [tab, setTab] = useState("home");
  const ledger = useLedger();
  const isEmpty = ledger.transactions.length === 0;

  return (
    <Layout
      tab={tab}
      setTab={setTab}
      isEmpty={isEmpty}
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
          {tab === "home" && <Home ledger={ledger} setTab={setTab} />}
          {tab === "books" && <Books ledger={ledger} />}
          {tab === "grow" && <Grow ledger={ledger} />}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
