export default function Books({ ledger }) {
  return (
    <div className="p-6 text-center">
      <div className="card">
        <div className="text-lg font-semibold text-econet mb-2">Books</div>
        <div className="text-sm text-gray-500">
          General Ledger, Trial Balance, P&L, Balance Sheet, Debtors, Creditors
          will appear here in Stage 7.
        </div>
        <div className="text-xs text-gray-400 mt-3">
          {ledger.transactions.length} transaction(s) currently in ledger
        </div>
      </div>
    </div>
  );
}