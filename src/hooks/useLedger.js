import { useState, useEffect, useCallback } from "react";

const KEY = "mubhuku_ledger_v1";

export function useLedger() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem(KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) setTransactions(parsed);
      } catch {
        setTransactions([]);
      }
    }
  }, []);

  const persist = useCallback((next) => {
    setTransactions(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }, []);

  const addTransactions = useCallback(
    (newTxns) => {
      persist([...transactions, ...newTxns]);
    },
    [transactions, persist]
  );

  const replaceTransactions = useCallback(
    (txns) => persist(txns),
    [persist]
  );

  const clear = useCallback(() => persist([]), [persist]);

  return { transactions, addTransactions, replaceTransactions, clear };
}