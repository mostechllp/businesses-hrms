// src/pages/settings/GeneralSettings.jsx
import { useState } from "react";
import { Input, Select, PrimaryButton } from "./FormPrimitives";

const MODULE_OPTIONS = [
  { key: "quotes", label: "Quotes", default: true },
  { key: "sales-orders", label: "Sales Orders", default: true },
  { key: "delivery-challans", label: "Delivery Challans", default: true },
  { key: "purchase-orders", label: "Purchase Orders", default: true },
  { key: "time-tracking", label: "Time Tracking", default: true, info: true },
  { key: "retainer-invoices", label: "Retainer Invoices", default: false },
  { key: "recurring-invoice", label: "Recurring Invoice", default: true, info: true },
  { key: "recurring-expense", label: "Recurring Expense", default: true },
  { key: "recurring-bills", label: "Recurring Bills", default: true },
  { key: "recurring-journals", label: "Recurring Journals", default: false },
  { key: "netting", label: "Netting", default: false },
  { key: "credit-note", label: "Credit Note", default: true },
  { key: "payment-links", label: "Payment Links", default: false },
  { key: "tasks", label: "Tasks", default: false },
  { key: "fixed-asset", label: "Fixed Asset", default: false },
  { key: "payroll", label: "Payroll", default: false, suffix: "Try Now" },
];

const INVENTORY_MODULES = [
  "Composite Items",
  "Packages",
  "Picklists",
  "Shipments",
  "Purchase Receive",
  "Sales Returns",
  "Transfer Orders",
];

const GeneralSettings = () => {
  const [enabled, setEnabled] = useState(
    Object.fromEntries(MODULE_OPTIONS.map((m) => [m.key, m.default])),
  );
  const [inventoryAddon, setInventoryAddon] = useState(false);
  const [attachPdf, setAttachPdf] = useState(true);
  const [attachReceipt, setAttachReceipt] = useState(false);
  const [encryptPdf, setEncryptPdf] = useState(false);
  const [discounts, setDiscounts] = useState("transaction");
  const [additional, setAdditional] = useState({ adjustments: true, shipping: false });
  const [rounding, setRounding] = useState("none");
  const [salesperson, setSalesperson] = useState(true);
  const [profitMargin, setProfitMargin] = useState(false);
  const [secureLinks, setSecureLinks] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(false);
  const [paymentRetention, setPaymentRetention] = useState(false);
  const [addressFormat, setAddressFormat] = useState(
    "$(ORGANIZATION.CITY) $(ORGANIZATION.STATE)\n$(ORGANIZATION.POSTAL_CODE)\n$(ORGANIZATION.COUNTRY)\n$(ORGANIZATION.PHONE)\n$(ORGANIZATION.EMAIL)\n$(ORGANIZATION.WEBSITE)",
  );

  const toggleModule = (key) =>
    setEnabled((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-6 py-4">
        <h1 className="text-base font-semibold text-gray-900">General</h1>
      </div>

      <div className="max-w-3xl space-y-8 p-6">
        {/* Modules */}
        <section>
          <p className="text-sm text-gray-700">Select the modules you would like to enable.</p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
            {MODULE_OPTIONS.map((m) => (
              <label key={m.key} className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={!!enabled[m.key]}
                  onChange={() => toggleModule(m.key)}
                  className="h-4 w-4 rounded border-gray-300 text-blue-500"
                />
                {m.label}
                {m.info && <i className="fas fa-circle-info text-[10px] text-gray-400" />}
                {m.suffix && (
                  <span className="ml-1 text-xs font-medium text-blue-600">{m.suffix}</span>
                )}
              </label>
            ))}
          </div>
        </section>

        <hr className="border-gray-100" />

        {/* Inventory Add-on */}
        <section>
          <p className="text-sm font-medium text-gray-800">
            Zoho Inventory Add-on{" "}
            <span className="ml-1 text-xs font-medium text-blue-600">Learn More</span>
          </p>
          <label className="mt-2 flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={inventoryAddon}
              onChange={(e) => setInventoryAddon(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-blue-500"
            />
            Enable Zoho Inventory modules in Zoho Books.
          </label>
          <p className="mt-2 pl-6 text-xs text-gray-500">
            Enabling Zoho Inventory Add-on will allow you to use the following modules of Zoho Inventory within Zoho Books:
          </p>
          <ul className="mt-2 pl-8 space-y-1 text-xs text-gray-600">
            {INVENTORY_MODULES.map((m) => (
              <li key={m} className="flex items-center gap-2">
                <i className="fas fa-check text-green-500 text-[10px]" /> {m}
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-gray-100" />

        {/* Week start */}
        <section className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-3 items-center">
          <label className="text-sm text-gray-700">Set the first day of your work week</label>
          <Select defaultValue="Sunday">
            <option>Sunday</option>
            <option>Monday</option>
          </Select>
        </section>

        <hr className="border-gray-100" />

        {/* PDF Attachment */}
        <section>
          <p className="text-sm font-medium text-gray-800 mb-2">PDF Attachment</p>
          <div className="space-y-2 text-sm text-gray-700">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={attachPdf} onChange={(e) => setAttachPdf(e.target.checked)} />
              Attach PDF file with the link while emailing the invoice & quote?
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={attachReceipt} onChange={(e) => setAttachReceipt(e.target.checked)} />
              Attach payment receipt PDF to the online Payment Thank-You email notification.
              <i className="fas fa-circle-info text-[10px] text-gray-400" />
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={encryptPdf} onChange={(e) => setEncryptPdf(e.target.checked)} />
              I would like to encrypt the PDF files that I send.
            </label>
            <p className="pl-6 text-xs text-gray-400">
              This will ensure that the PDF files cannot be edited or converted into another file format.
            </p>
          </div>
        </section>

        <hr className="border-gray-100" />

        {/* Discounts */}
        <section>
          <p className="text-sm font-medium text-gray-800 mb-2">Do you give discounts?</p>
          <div className="space-y-2 text-sm text-gray-700">
            {[
              ["none", "I don't give discounts"],
              ["line", "At Line Item Level"],
              ["transaction", "At Transaction Level"],
            ].map(([k, label]) => (
              <label key={k} className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={discounts === k}
                  onChange={() => setDiscounts(k)}
                />
                {label}
              </label>
            ))}
          </div>
        </section>

        <hr className="border-gray-100" />

        {/* Additional charges */}
        <section>
          <p className="text-sm font-medium text-gray-800 mb-2">
            Select any additional charges you'll like to add
          </p>
          <div className="space-y-2 text-sm text-gray-700">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={additional.adjustments}
                onChange={(e) =>
                  setAdditional((p) => ({ ...p, adjustments: e.target.checked }))
                }
              />
              Adjustments
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={additional.shipping}
                onChange={(e) =>
                  setAdditional((p) => ({ ...p, shipping: e.target.checked }))
                }
              />
              Shipping Charges
            </label>
          </div>
        </section>

        <hr className="border-gray-100" />

        {/* Rounding */}
        <section>
          <p className="text-sm font-medium text-gray-800 mb-2">
            Rounding off in Sales Transactions
          </p>
          <div className="space-y-2 text-sm text-gray-700">
            {[
              ["none", "No Rounding"],
              ["nearest", "Round off the total to the nearest whole number"],
              ["incremental", "Round off the total to the nearest incremental value"],
            ].map(([k, label]) => (
              <label key={k} className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={rounding === k}
                  onChange={() => setRounding(k)}
                />
                {label}
                {k === "nearest" && <i className="fas fa-circle-info text-[10px] text-gray-400" />}
              </label>
            ))}
          </div>
        </section>

        <hr className="border-gray-100" />

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={salesperson}
            onChange={(e) => setSalesperson(e.target.checked)}
          />
          I want to add a field for salesperson
        </label>

        <hr className="border-gray-100" />

        {/* Profit Margin */}
        <section>
          <p className="text-sm font-medium text-gray-800">Profit Margin</p>
          <label className="mt-2 flex items-start gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={profitMargin}
              onChange={(e) => setProfitMargin(e.target.checked)}
              className="mt-0.5"
            />
            Enable Profit Margin estimation at line item and transaction level.
          </label>
          <p className="mt-1 pl-6 text-xs text-gray-400">
            Once enabled, a profit margin estimate will be shown for each line item in the items table, as well as for
            the overall transaction.{" "}
            <span className="text-blue-600 cursor-pointer">Learn More.</span>
          </p>
        </section>

        <hr className="border-gray-100" />

        {/* Billable Bills */}
        <section className="space-y-3">
          <p className="text-sm font-medium text-gray-800">Billable Bills and Expenses</p>
          <div>
            <label className="text-xs text-gray-500">Account for tracking billable bills and expenses while invoicing</label>
            <Select defaultValue="">
              <option value="">Select an account</option>
            </Select>
          </div>
          <div>
            <label className="text-xs text-gray-500">Default Markup Percentage</label>
            <div className="flex max-w-[140px] items-center overflow-hidden rounded-lg border border-gray-200">
              <input className="w-full px-3 py-2 text-sm outline-none" defaultValue="0" />
              <span className="flex h-full items-center border-l border-gray-200 bg-gray-50 px-3 text-sm text-gray-500">
                %
              </span>
            </div>
          </div>
        </section>

        <hr className="border-gray-100" />

        {/* Secure Public Links */}
        <section>
          <p className="text-sm font-medium text-gray-800">Secure Public Links</p>
          <p className="mt-1 text-xs text-gray-500">
            When you share transactions through public links, anyone with the link can access the transaction and
            recipient details. To protect your data, you can enable identity verification to add an extra layer of
            security.
          </p>
          <label className="mt-2 flex items-start gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={secureLinks}
              onChange={(e) => setSecureLinks(e.target.checked)}
              className="mt-0.5"
            />
            Enable this to require identity verification before viewing transactions through public links
          </label>
          <p className="mt-1 pl-6 text-xs text-gray-400">
            Recipients must verify their identity using their registered email address or mobile number to view and
            download transaction PDFs.
          </p>
        </section>

        <hr className="border-gray-100" />

        {/* Document copy labels */}
        <section>
          <p className="text-sm font-medium text-gray-800 flex items-center gap-2">
            Document copy label <i className="fas fa-circle-info text-[10px] text-gray-400" />
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-gray-500">
                  <th className="w-28 py-2 text-left font-medium"></th>
                  <th className="px-2 py-2 text-center font-medium">ORIGINAL</th>
                  <th className="px-2 py-2 text-center font-medium">DUPLICATE</th>
                  <th className="px-2 py-2 text-center font-medium">TRIPLICATE</th>
                  <th className="px-2 py-2 text-center font-medium">QUADRUPLICATE</th>
                  <th className="px-2 py-2 text-center font-medium">QUINTUPLICATE</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {[
                  ["Two Copies", ["ORIGINAL", "DUPLICATE"]],
                  ["Three Copies", ["ORIGINAL", "DUPLICATE", "TRIPLICATE"]],
                  ["Four/Five Copies", ["ORIGINAL", "DUPLICATE", "TRIPLICATE", "QUADRUPLICA", "QUINTUPLICAT"]],
                ].map(([row, cols]) => (
                  <tr key={row}>
                    <td className="py-2 pr-3 text-gray-600">{row}</td>
                    {cols.map((c, i) => (
                      <td key={i} className="px-2 py-2 text-center">
                        <span className="inline-block rounded border border-gray-200 px-2 py-1">{c}</span>
                      </td>
                    ))}
                    {Array.from({ length: 5 - cols.length }).map((_, i) => (
                      <td key={`empty-${i}`} className="px-2 py-2" />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex items-center gap-3 text-xs">
            <span className="text-gray-600">Default print preferences</span>
            <Select defaultValue="choose" className="!max-w-[220px]">
              <option value="choose">I will choose while printing</option>
            </Select>
          </div>
        </section>

        <hr className="border-gray-100" />

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={weeklySummary}
            onChange={(e) => setWeeklySummary(e.target.checked)}
          />
          Send Weekly Summary report
        </label>

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800 space-y-1.5">
          <p>• All users with Admin access will receive a summary of all the business transactions for each week. <span className="text-blue-600 cursor-pointer">View Sample</span></p>
          <p>• If you've enabled Slack integration, weekly summary report will be pushed into your preferred Slack channel.</p>
        </div>

        <hr className="border-gray-100" />

        {/* Payment Retention */}
        <section className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-gray-800">Payment Retention</p>
            <p className="text-xs text-gray-500">
              Enable this option to allow your customers to retain a part of their total invoice amount.{" "}
              <span className="text-blue-600 cursor-pointer">How does it work?</span>
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            {paymentRetention ? "Enabled" : "Disabled"}
            <button
              type="button"
              onClick={() => setPaymentRetention(!paymentRetention)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                paymentRetention ? "bg-blue-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  paymentRetention ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
        </section>

        <hr className="border-gray-100" />

        {/* Organization Address Format */}
        <section>
          <p className="text-sm font-medium text-gray-800 flex items-center gap-2">
            Organization Address Format{" "}
            <span className="text-xs font-normal text-gray-400">(Displayed in PDF only)</span>
            <i className="fas fa-circle-info text-[10px] text-gray-400" />
          </p>
          <div className="mt-2 overflow-hidden rounded-lg border border-gray-200">
            <div className="flex items-center justify-between bg-gray-50 px-3 py-2 text-xs">
              <span className="font-medium text-gray-700">Insert Placeholders ▾</span>
              <span className="text-blue-600 cursor-pointer">Preview</span>
            </div>
            <textarea
              rows={6}
              value={addressFormat}
              onChange={(e) => setAddressFormat(e.target.value)}
              className="w-full resize-none px-3 py-2 text-xs text-gray-700 outline-none"
            />
          </div>
        </section>

        <div className="border-t border-gray-100 pt-4">
          <PrimaryButton className="!bg-blue-500 hover:!bg-blue-600">Save</PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default GeneralSettings;