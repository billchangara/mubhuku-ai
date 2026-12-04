export default function Grow({ ledger }) {
  return (
    <div className="p-6 text-center">
      <div className="card">
        <div className="text-lg font-semibold text-econet mb-2">Grow</div>
        <div className="text-sm text-gray-500">
          Cashflow insights, EcoCash reminders, and Relief Loan offers will
          appear here in Stage 8.
        </div>
        <div className="text-xs text-gray-400 mt-3">
          {ledger.transactions.length} transaction(s) currently in ledger
        </div>
      </div>
    </div>
  );
}