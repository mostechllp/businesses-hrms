// src/pages/settings/Currencies.jsx

const CURRENCIES = [
  { name: "AED- UAE Dirham", symbol: "AED" },
  { name: "AUD- Australian Dollar", symbol: "$" },
  { name: "BND- Brunei Dollar", symbol: "$" },
  { name: "CAD- Canadian Dollar", symbol: "$" },
  { name: "CNY- Yuan Renminbi", symbol: "CNY" },
  { name: "EUR- Euro", symbol: "€" },
  { name: "GBP- Pound Sterling", symbol: "£" },
  { name: "INR- Indian Rupee", symbol: "₹", base: true },
  { name: "JPY- Japanese Yen", symbol: "¥" },
  { name: "SAR- Saudi Riyal", symbol: "SAR" },
  { name: "USD- United States Dollar", symbol: "$" },
  { name: "ZAR- South African Rand", symbol: "R" },
];

const Currencies = () => (
  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
      <h1 className="text-base font-semibold text-gray-900">Currencies</h1>
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 rounded-lg bg-blue-500 px-3 py-2 text-xs font-medium text-white hover:bg-blue-600">
          <i className="fas fa-plus text-[10px]" /> New Currency
        </button>
        <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50">
          Disable Exchange Rate Feeds
        </button>
        <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50">
          <i className="fas fa-ellipsis-vertical text-xs" />
        </button>
      </div>
    </div>

    <div className="grid grid-cols-[1fr_120px] bg-gray-50 px-5 py-2 text-[10px] font-semibold uppercase tracking-wide text-gray-500">
      <span>Name</span>
      <span>Symbol</span>
    </div>

    <ul className="divide-y divide-gray-100">
      {CURRENCIES.map((c) => (
        <li key={c.name} className="grid grid-cols-[1fr_120px] items-center px-5 py-3 text-sm hover:bg-gray-50">
          <span className="flex items-center gap-2 text-blue-600">
            {c.name}
            {c.base && (
              <span className="rounded bg-green-600 px-1.5 py-0.5 text-[10px] font-medium text-white">
                Base Currency
              </span>
            )}
          </span>
          <span className="text-gray-700">{c.symbol}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default Currencies;