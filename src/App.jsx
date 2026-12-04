import { useState } from "react";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import Grow from "./pages/Grow.jsx";
import { useLedger } from "./hooks/useLedger.js";

export default function App() {
  const [tab, setTab] = useState("home");
  const ledger = useLedger();

  return (
    <Layout tab={tab} setTab={setTab}>
      {tab === "home" && <Home ledger={ledger} setTab={setTab} />}
      {tab === "books" && <Books ledger={ledger} />}
      {tab === "grow" && <Grow ledger={ledger} />}
    </Layout>
  );
}
