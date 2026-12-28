// src/pages/settings/PaymentTerms.jsx
import { useState } from "react";

const TERMS = [
  { name: "Due end of next month", locked: true },
  { name: "Due end of the month", locked: true },
  { name: "Due on Receipt", default: true },
  { name: "Net 15" },
  { name: "Net 30" },
  { name: "Net 45" },
  { name: "Net 60" },
];

const PaymentTerms = () => {
  const [selected, setSelected] = useState([]);

  const toggle = (name) =>
    setSelected((p) => (p.includes(name) ? p.filter((n) => n !== name) : [...p, name]));

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <button className="flex items-center gap-1 text-base font-semibold text-gray-900">
          All Payment Terms <i className="fas fa-chevron-down text-[10px] text-gray-400" />
        </button>
        <button className="flex items-center gap-2 rounded-lg bg-blue-500 px-3 py-2 text-xs font-medium text-white hover:bg-blue-600">
          <i className="fas fa-plus text-[10px]" /> New Payment Term
        </button>
      </div>

      <div className="grid grid-cols-[32px_1fr_120px] gap-3 bg-gray-50 px-5 py-2 text-[10px] font-semibold uppercase tracking-wide text-gray-500">
        <span></span>
        <span>Terms</span>
        <span>Status</span>
      </div>

      <ul className="divide-y divide-gray-100">
        {TERMS.map((t) => (
          <li
            key={t.name}
            className="grid grid-cols-[32px_1fr_120px] items-center gap-3 px-5 py-3 text-sm hover:bg-gray-50"
          >
            <input
              type="checkbox"
              checked={selected.includes(t.name)}
              onChange={() => toggle(t.name)}
              className="h-4 w-4 rounded border-gray-300"
            />
            <span className="flex items-center gap-2 text-blue-600">
              {t.name}
              {t.locked && <i className="fas fa-lock text-[10px] text-gray-400" />}
              {t.default && (
                <span className="rounded border border-gray-200 px-1.5 py-0.5 text-[10px] text-gray-500">
                  Default
                </span>
              )}
            </span>
            <span className="inline-flex w-fit rounded bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
              Active
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PaymentTerms;