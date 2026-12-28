// src/pages/settings/DirectTaxes.jsx
import { useState } from "react";
import { Select, PrimaryButton } from "./FormPrimitives";

const TDS_RATES = [
  { name: "Commission or Brokerage", rate: 2, section: "Section 393(1) SI1(ii)", status: "Active" },
  { name: "Dividend", rate: 10, section: "Section 393(1) SI7", status: "Active" },
  { name: "Other Interest than securities", rate: 10, section: "Section 393(1) SI5(iii)", status: "Active" },
  { name: "Payment of contractors for Others", rate: 2, section: "Section 393(1) SI6(ii)", status: "Active" },
  { name: "Payment of contractors HUF/Indiv", rate: 1, section: "Section 393(1) SI6(i)D(a)", status: "Active" },
  { name: "Technical Fees (2%)", rate: 2, section: "Section 393(1) SI6(iii)D(a)", status: "Active" },
];

const SideList = ({ sub, setSub }) => (
  <aside className="w-56 flex-shrink-0 border-r border-gray-100 bg-white">
    <p className="px-5 py-4 text-base font-semibold text-gray-900">Direct Taxes</p>
    <div className="px-2">
      <p className="px-3 pt-2 text-[11px] font-semibold uppercase tracking-wide text-gray-400">TDS</p>
      <button
        onClick={() => setSub("income-tds")}
        className={`mt-1 block w-full rounded-lg px-3 py-2 text-left text-sm ${
          sub === "income-tds" ? "bg-gray-100 font-medium text-gray-900" : "text-gray-600 hover:bg-gray-50"
        }`}
      >
        Income TDS Settings
      </button>
      <button
        onClick={() => setSub("income-tds-rates")}
        className={`mt-1 block w-full rounded-lg px-3 py-2 text-left text-sm ${
          sub === "income-tds-rates" ? "bg-gray-100 font-medium text-gray-900" : "text-gray-600 hover:bg-gray-50"
        }`}
      >
        Income TDS Rates
      </button>

      <p className="px-3 pt-4 text-[11px] font-semibold uppercase tracking-wide text-gray-400">TCS</p>
      <button
        onClick={() => setSub("income-tcs-rates")}
        className={`mt-1 block w-full rounded-lg px-3 py-2 text-left text-sm ${
          sub === "income-tcs-rates" ? "bg-gray-100 font-medium text-gray-900" : "text-gray-600 hover:bg-gray-50"
        }`}
      >
        Income TCS Rates
      </button>
    </div>

    <div className="m-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
      <p className="flex items-center gap-2 text-xs font-semibold text-amber-800">
        <i className="fas fa-triangle-exclamation" /> Attention Required
      </p>
      <p className="mt-2 text-[11px] leading-relaxed text-amber-800">
        The Income Tax Act, 2025 is now in effect from April 1, 2026, with changes to TDS and TCS sections and rates.
        Update them to stay compliant.
      </p>
      <button className="mt-2 text-[11px] font-medium text-blue-600">
        View Details →
      </button>
    </div>
  </aside>
);

const IncomeTdsSettings = () => {
  const [level, setLevel] = useState("transaction");
  const [report, setReport] = useState(false);

  return (
    <div className="flex-1 min-w-0">
      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
        <h2 className="text-base font-semibold text-gray-900">Income TDS Settings</h2>
        <button className="text-xs text-blue-600 hover:underline">
          <i className="fas fa-user-plus mr-1" /> Find Accountants
        </button>
      </div>

      <div className="space-y-6 p-6">
        <p className="text-sm text-gray-700">
          Tax Deducted at Source (TDS) is deducted from transactions or payments and remitted to the government.
          Configure how TDS is calculated. You can apply TDS to the entire transaction or individual line items, as required.
        </p>

        <div>
          <p className="mb-2 text-sm font-medium text-gray-800">Apply TDS:</p>
          <div className="space-y-2 text-sm text-gray-700">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={level === "line"}
                onChange={() => setLevel("line")}
              />
              At Line Item Level
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={level === "transaction"}
                onChange={() => setLevel("transaction")}
              />
              At Transaction Level
            </label>
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-700">
            Select the Default Account To Track TDS in Payments Received
          </p>
          <p className="mt-3 text-sm text-red-500">
            TDS Account<span className="text-red-500">*</span>
          </p>
          <div className="mt-1 max-w-xs">
            <Select defaultValue="Advance Tax">
              <option>Advance Tax</option>
            </Select>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-5">
          <p className="text-sm font-semibold text-gray-900">TDS Liabilities Report</p>
          <p className="mt-1 text-sm text-gray-600">
            Track TDS liabilities payable to the government and maintain records of related challans. Once the TDS
            liabilities report is enabled, it cannot be disabled.
          </p>
          <label className="mt-3 flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={report}
              onChange={(e) => setReport(e.target.checked)}
            />
            Enable TDS Liabilities Report
          </label>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <PrimaryButton className="!bg-blue-500 hover:!bg-blue-600">Save</PrimaryButton>
        </div>
      </div>
    </div>
  );
};

const IncomeTdsRates = () => (
  <div className="flex-1 min-w-0">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-6 py-4">
      <button className="flex items-center gap-1 text-base font-semibold text-gray-900">
        All TDS Rates <i className="fas fa-chevron-down text-[10px] text-gray-400" />
      </button>
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 rounded-lg bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600">
          <i className="fas fa-plus text-[10px]" /> New TDS Tax
        </button>
        <button className="flex items-center gap-2 rounded-lg bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600">
          <i className="fas fa-plus text-[10px]" /> TDS Group Tax
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50">
          <i className="fas fa-ellipsis text-xs" />
        </button>
        <span className="text-xs text-blue-600">
          <i className="fas fa-user-plus mr-1" /> Find Accountants
        </span>
      </div>
    </div>

    <div className="hidden md:grid grid-cols-[1.5fr_80px_1.2fr_80px] gap-4 bg-gray-50 px-6 py-2 text-[10px] font-semibold uppercase tracking-wide text-gray-500">
      <span>Tax Name</span>
      <span>Rate (%)</span>
      <span>Tax Type</span>
      <span>Status</span>
    </div>

    <ul className="divide-y divide-gray-100">
      {TDS_RATES.map((r) => (
        <li
          key={r.name}
          className="grid grid-cols-1 md:grid-cols-[1.5fr_80px_1.2fr_80px] gap-2 md:gap-4 px-6 py-3 text-sm hover:bg-gray-50"
        >
          <button className="text-left text-blue-600 hover:underline">{r.name}</button>
          <span className="text-gray-800">{r.rate}</span>
          <span className="text-gray-600">{r.section}</span>
          <span className="font-medium text-green-600">{r.status}</span>
        </li>
      ))}
    </ul>
  </div>
);

const DirectTaxes = () => {
  const [sub, setSub] = useState("income-tds");
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      <div className="flex min-h-[560px]">
        <SideList sub={sub} setSub={setSub} />
        {sub === "income-tds" && <IncomeTdsSettings />}
        {sub === "income-tds-rates" && <IncomeTdsRates />}
        {sub === "income-tcs-rates" && (
          <div className="flex-1 p-6">
            <h2 className="text-base font-semibold text-gray-900">Income TCS Rates</h2>
            <p className="mt-2 text-sm text-gray-500">Configure TCS rates applicable to your transactions.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DirectTaxes;