// src/pages/settings/Reminders.jsx
import { useState } from "react";

const MANUAL = [
  {
    name: "Reminder For Overdue Invoices",
    desc: "You can send this reminder to your customers manually, from an overdue invoice's details page.",
  },
  {
    name: "Reminder For Sent Invoices",
    desc: "You can send this reminder to your customers manually, from a sent (but not overdue) details page.",
  },
];

const AUTO = [
  {
    section: "Reminders Based on Expected Payment Date",
    rows: [
      { name: "Payment Expected", info: true, schedule: "Remind me 0 day(s) After expected payment date", on: false },
    ],
  },
  {
    section: "Reminders Based on Due Date",
    rows: [
      { name: "Reminder - 1", schedule: "Remind me 0 day(s) After due date", on: false, dots: true },
      { name: "Reminder - 2", schedule: "Remind me 0 day(s) After due date", on: false, dots: true },
      { name: "Reminder - 3", schedule: "Remind me 0 day(s) After due date", on: false, dots: true },
    ],
  },
];

const Toggle = ({ on, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!on)}
    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
      on ? "bg-blue-500" : "bg-gray-300"
    }`}
  >
    <span
      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
        on ? "translate-x-4.5 translate-x-[18px]" : "translate-x-0.5"
      }`}
    />
  </button>
);

const Reminders = () => {
  const [tab, setTab] = useState("invoices");
  const [autoState, setAutoState] = useState({});

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-6 pt-4">
        <h1 className="text-base font-semibold text-gray-900">Reminders</h1>
        <div className="mt-3 flex gap-6 text-sm">
          {[
            ["invoices", "Invoices"],
            ["bills", "Bills"],
          ].map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className={`pb-2 ${
                tab === k
                  ? "border-b-2 border-blue-500 font-medium text-blue-600"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8 p-6">
        {/* Manual */}
        <section>
          <h2 className="mb-3 text-sm font-semibold text-gray-800">Manual Reminders</h2>
          <div className="overflow-hidden rounded-xl border border-gray-200">
            <div className="grid grid-cols-[1.1fr_1.4fr_70px] gap-3 bg-gray-50 px-4 py-2 text-[10px] font-semibold uppercase tracking-wide text-gray-500">
              <span>Name</span>
              <span>Description</span>
              <span>Actions</span>
            </div>
            <ul className="divide-y divide-gray-100">
              {MANUAL.map((m) => (
                <li
                  key={m.name}
                  className="grid grid-cols-[1.1fr_1.4fr_70px] items-center gap-3 px-4 py-3 text-sm"
                >
                  <button className="text-left text-blue-600 hover:underline">{m.name}</button>
                  <p className="text-xs text-gray-600">{m.desc}</p>
                  <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50">
                    <i className="fas fa-pen text-[10px]" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Automated */}
        <section>
          <h2 className="mb-3 text-sm font-semibold text-gray-800">Automated Reminders</h2>
          <div className="overflow-hidden rounded-xl border border-gray-200">
            <div className="grid grid-cols-[1.1fr_1.4fr_80px_70px] gap-3 bg-gray-50 px-4 py-2 text-[10px] font-semibold uppercase tracking-wide text-gray-500">
              <span>Name</span>
              <span>Schedule</span>
              <span>Status</span>
              <span>Actions</span>
            </div>

            {AUTO.map((group) => (
              <div key={group.section}>
                <p className="bg-gray-50 px-4 py-2 text-[11px] font-semibold text-gray-600">
                  {group.section}
                </p>
                <ul className="divide-y divide-gray-100">
                  {group.rows.map((r) => (
                    <li
                      key={r.name}
                      className="grid grid-cols-[1.1fr_1.4fr_80px_70px] items-center gap-3 px-4 py-3 text-sm"
                    >
                      <span className="flex items-center gap-1.5 text-blue-600">
                        {r.name}
                        {r.info && <i className="fas fa-circle-info text-[10px] text-gray-400" />}
                      </span>
                      <span className="text-xs text-gray-600">{r.schedule}</span>
                      <Toggle
                        on={!!autoState[r.name]}
                        onChange={(v) => setAutoState((p) => ({ ...p, [r.name]: v }))}
                      />
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50">
                        <i className={`fas ${r.dots ? "fa-ellipsis-vertical" : "fa-pen"} text-[10px]`} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <button className="flex items-center gap-2 border-t border-gray-100 px-4 py-3 text-sm font-medium text-blue-600 hover:bg-gray-50">
              <i className="fas fa-circle-plus text-blue-500" /> New Reminder
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Reminders;