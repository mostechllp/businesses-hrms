// src/pages/settings/OpeningBalances.jsx

const OpeningBalances = () => (
  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
    <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
      <h1 className="text-base font-semibold text-gray-900">Opening Balances</h1>
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 rounded-lg border border-blue-500 px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50">
          <i className="fas fa-pen text-[10px]" /> Edit
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50">
          <i className="fas fa-trash text-[11px]" />
        </button>
      </div>
    </div>

    <div className="max-w-3xl p-6">
      <p className="text-sm text-gray-700">Migration Date: 27/11/2026</p>

      <div className="mt-5 grid grid-cols-[1fr_140px_140px] gap-2 border-b border-gray-100 pb-2 text-[10px] font-semibold uppercase tracking-wide text-gray-500">
        <span>Accounts</span>
        <span className="text-right">Debit (INR)</span>
        <span className="text-right">Credit (INR)</span>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-gray-800">
            <i className="fas fa-gem text-pink-500 text-xs" /> Asset
          </p>
          <div className="mt-3 pl-4">
            <p className="flex items-center gap-2 text-sm font-medium text-gray-800">
              <i className="fas fa-sack-dollar text-green-500 text-xs" /> Accounts Receivable
            </p>
            <div className="mt-2 grid grid-cols-[1fr_140px_140px] items-center">
              <button className="text-left text-sm text-blue-600 hover:underline">
                Accounts Receivable
              </button>
              <span className="text-right text-sm text-gray-800">10000.00</span>
              <span className="text-right text-sm text-gray-800">0</span>
            </div>
          </div>
        </div>

        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-gray-800">
            <i className="fas fa-shield-halved text-purple-500 text-xs" /> Liability
          </p>
          <div className="mt-2 grid grid-cols-[1fr_140px_140px] items-center">
            <span className="text-sm text-gray-700">Opening Balance Adjustments</span>
            <span className="text-right text-sm text-gray-800">0</span>
            <span className="text-right text-sm text-gray-800">10000.00</span>
          </div>
        </div>

        <div className="grid grid-cols-[1fr_140px_140px] items-center rounded-lg bg-gray-50 px-3 py-3">
          <span className="text-right text-xs font-semibold uppercase tracking-wide text-gray-600">
            Total :
          </span>
          <span className="text-right text-sm font-semibold text-gray-900">10000.00</span>
          <span className="text-right text-sm font-semibold text-gray-900">10000.00</span>
        </div>
      </div>
    </div>
  </div>
);

export default OpeningBalances;