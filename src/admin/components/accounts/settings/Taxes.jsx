// src/pages/settings/Taxes.jsx
import { useState } from "react";
import { Field, Input, Select, PrimaryButton } from "./FormPrimitives";

const Tabs = () => {
  const [sub, setSub] = useState("gst");
  return (
    <div className="flex h-full min-h-[520px]">
      {/* Sub list */}
      <aside className="w-52 flex-shrink-0 border-r border-gray-100 bg-white">
        <p className="px-5 py-4 text-base font-semibold text-gray-900">Taxes</p>
        <nav className="px-2">
          <button
            onClick={() => setSub("rates")}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${
              sub === "rates" ? "bg-gray-100 font-medium text-gray-900" : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Tax Rates
          </button>
          <button
            onClick={() => setSub("gst")}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${
              sub === "gst" ? "bg-gray-100 font-medium text-gray-900" : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            GST Settings
          </button>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        {sub === "rates" ? (
          <div className="p-6">
            <h2 className="text-base font-semibold text-gray-900">Tax Rates</h2>
            <p className="mt-2 text-sm text-gray-500">
              Configure the tax rates applied to your transactions.
            </p>
          </div>
        ) : (
          <GstSettings />
        )}
      </div>
    </div>
  );
};

const GstSettings = () => {
  // Default: No — GST fields hidden until switched to Yes
  const [registered, setRegistered] = useState(false);
  const [reverseCharge, setReverseCharge] = useState(false);
  const [sez, setSez] = useState(false);
  const [digital, setDigital] = useState(false);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <h2 className="text-base font-semibold text-gray-900">GST Settings</h2>
        <button className="text-xs text-blue-600 hover:underline">
          <i className="fas fa-user-plus mr-1" /> Find Accountants
        </button>
      </div>

      {/* Toggle — always visible */}
      <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
        <span className="text-sm text-gray-700">Is your business registered for GST?</span>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          {registered ? "Yes" : "No"}
          <button
            type="button"
            onClick={() => setRegistered(!registered)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              registered ? "bg-blue-500" : "bg-gray-300"
            }`}
            aria-pressed={registered}
            aria-label="Toggle GST registration"
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                registered ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Fields — only when Yes */}
      {registered && (
        <>
          <Field label="GSTIN" required hint="Maximum 15 digits">
            <div className="flex items-center gap-3">
              <Input placeholder="" maxLength={15} />
              <button className="text-xs text-blue-600 hover:underline whitespace-nowrap">
                Get Taxpayer details
              </button>
            </div>
          </Field>

          <Field label="Registration Type">
            <Select defaultValue="">
              <option value="">Select a Registration Type</option>
              <option>Regular</option>
              <option>Composition</option>
              <option>Unregistered</option>
            </Select>
          </Field>

          <Field label="Business Legal Name">
            <Input />
          </Field>

          <Field label="Business Trade Name">
            <Input />
          </Field>

          <Field label="GST Registered On">
            <Input placeholder="dd/MM/yyyy" />
          </Field>

          <Field label="Reverse Charge" hint="Know more">
            <label className="flex items-start gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={reverseCharge}
                onChange={(e) => setReverseCharge(e.target.checked)}
                className="mt-1"
              />
              Enable Reverse Charge in Sales transactions
            </label>
          </Field>

          <Field label="Import / Export">
            <label className="flex items-start gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={sez}
                onChange={(e) => setSez(e.target.checked)}
                className="mt-1"
              />
              My business is involved in SEZ / Overseas Trading
            </label>
          </Field>

          <Field label="Digital Services">
            <div>
              <label className="flex items-start gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={digital}
                  onChange={(e) => setDigital(e.target.checked)}
                  className="mt-1"
                />
                Track sale of digital services to overseas customers
              </label>
              <p className="mt-1 pl-6 text-xs text-gray-400">
                Enabling this option will let you record and track export of digital services to individuals.
              </p>
            </div>
          </Field>
        </>
      )}

      <div className="border-t border-gray-100 pt-4">
        <PrimaryButton className="!bg-blue-500 hover:!bg-blue-600">Save</PrimaryButton>
      </div>
    </div>
  );
};

const Taxes = () => (
  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
    <Tabs />
  </div>
);

export default Taxes;