// src/pages/settings/Users.jsx
import { useState } from "react";
import { useSelector } from "react-redux";

const ACTIVITIES = [
  { date: "07/12/2026", time: "02:24 PM", text: 'Purchase Order "PO-00002" Updated' },
  { date: "07/12/2026", time: "02:24 PM", text: 'Purchase Order "PO-00002" Added' },
  { date: "07/12/2026", time: "02:23 PM", text: 'Expense "Job Costing" Added' },
  { date: "07/12/2026", time: "12:33 PM", text: 'Bill "eeee" Added' },
  { date: "04/12/2026", time: "09:29 AM", text: 'Expense "Job Costing" Added' },
  { date: "04/12/2026", time: "09:28 AM", text: "Document named accounts_expenses_20261202111237.pdf has been added." },
  { date: "02/12/2026", time: "04:54 PM", text: 'Expense "Job Costing" Added' },
  { date: "02/12/2026", time: "04:54 PM", text: 'Recurring Expense "ssss" Updated' },
];

const Avatar = ({ name, size = "h-10 w-10 text-sm" }) => (
  <span
    className={`flex ${size} flex-shrink-0 items-center justify-center rounded-full bg-purple-100 font-semibold text-purple-700`}
  >
    {(name || "U").charAt(0).toUpperCase()}
  </span>
);

const Users = () => {
  const { user } = useSelector((state) => state.auth);
  const [selectedUser, setSelectedUser] = useState(null);
  const [tab, setTab] = useState("activities");

  const primary = {
    id: "primary",
    name: user?.name || "Fidha Fathima",
    email: user?.email || "fidh3549@gmail.com",
    role: "Admin",
    badge: "Super Admin",
    status: "Active",
  };

  const users = [primary];
  const hasSelection = Boolean(selectedUser);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      <div className="flex min-h-[560px]">
        {/* ── Left: users list ─────────────────────────────────────────── */}
        <div
          className={`flex flex-col min-w-0 transition-all duration-200 ${
            hasSelection ? "lg:w-[54%] border-r border-gray-200" : "w-full"
          }`}
        >
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <button className="flex items-center gap-1.5 text-base font-semibold text-gray-900">
              All Users
              <i className="fas fa-chevron-down text-[10px] text-gray-400" />
            </button>

            <div className="flex items-center gap-2">
              <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-blue-600 cursor-pointer hover:underline">
                <i className="fas fa-circle-play text-[11px]" /> How to add users
              </span>
              <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <i className="fas fa-user-plus text-[11px]" /> Invite Accountant
              </button>
              <button className="flex items-center gap-2 rounded-lg bg-green-500 px-3 py-2 text-xs font-medium text-white hover:bg-green-600 transition-colors">
                <i className="fas fa-plus text-[11px]" /> Invite User
              </button>
              <button
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
                aria-label="More options"
              >
                <i className="fas fa-ellipsis text-xs" />
              </button>
            </div>
          </div>

          {/* Column header */}
          <div className="hidden md:grid grid-cols-[1fr_120px_90px] gap-4 bg-gray-50 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-wide text-gray-500">
            <span>User Details</span>
            <span>Role</span>
            <span>Status</span>
          </div>

          {/* Rows */}
          <ul className="flex-1 divide-y divide-gray-100">
            {users.map((u) => {
              const active = selectedUser?.id === u.id;
              return (
                <li key={u.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedUser(u);
                      setTab("activities");
                    }}
                    className={`flex w-full items-center gap-4 px-5 py-4 text-left transition-colors md:grid md:grid-cols-[1fr_120px_90px] md:gap-4 ${
                      active ? "bg-green-50/60" : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar name={u.name} />
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 text-sm font-medium text-blue-600 truncate">
                          {u.name}
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-700">
                            <i className="fas fa-crown text-[9px]" />
                            {u.badge}
                          </span>
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-500 truncate">
                          <i className="fas fa-envelope text-[10px]" />
                          {u.email}
                        </p>
                      </div>
                    </div>

                    <span className="hidden md:block text-sm text-gray-700">{u.role}</span>

                    <span className="hidden md:inline-flex w-fit rounded-md bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
                      {u.status}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-gray-100 px-5 py-5 text-center text-xs text-gray-400">
            No other users yet.
          </div>
        </div>

        {/* ── Right: detail pane (only when a user is selected) ────────── */}
        {hasSelection && (
          <div className="hidden lg:flex lg:w-[46%] flex-col min-w-0 bg-white">
            {/* Detail header */}
            <div className="flex items-start justify-between gap-4 border-b border-gray-100 px-6 py-5">
              <div className="flex items-start gap-3 min-w-0">
                <Avatar name={selectedUser.name} size="h-12 w-12 text-base" />
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-base font-semibold text-gray-900">
                    <span className="truncate">{selectedUser.name}</span>
                    <span className="flex-shrink-0 rounded-md bg-green-50 px-2 py-0.5 text-[11px] font-medium text-green-700">
                      {selectedUser.status}
                    </span>
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-500 truncate">
                    <i className="fas fa-envelope text-[10px]" />
                    {selectedUser.email}
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-xs text-gray-600">
                    Role:
                    <span className="font-medium text-gray-800">{selectedUser.role}</span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-700">
                      <i className="fas fa-crown text-[9px]" />
                      {selectedUser.badge}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-shrink-0 items-center gap-2">
                <button className="flex items-center gap-2 rounded-lg bg-green-500 px-3 py-2 text-xs font-medium text-white hover:bg-green-600 transition-colors">
                  <i className="fas fa-pen text-[10px]" /> Edit
                </button>
                <button
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
                  aria-label="More options"
                >
                  <i className="fas fa-ellipsis text-xs" />
                </button>
                <button
                  onClick={() => setSelectedUser(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"
                  aria-label="Close details"
                  title="Close details"
                >
                  <i className="fas fa-xmark text-xs" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-6 border-b border-gray-100 px-6 text-sm">
              <button
                type="button"
                onClick={() => setTab("details")}
                className={`py-3 transition-colors ${
                  tab === "details"
                    ? "border-b-2 border-blue-500 font-medium text-blue-600"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                More Details
              </button>
              <button
                type="button"
                onClick={() => setTab("activities")}
                className={`py-3 transition-colors ${
                  tab === "activities"
                    ? "border-b-2 border-blue-500 font-medium text-blue-600"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                Recent Activities
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {tab === "details" ? (
                <div className="space-y-4 text-sm">
                  {[
                    ["Name", selectedUser.name],
                    ["Email", selectedUser.email],
                    ["Role", selectedUser.role],
                    ["Status", selectedUser.status],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[110px_1fr] gap-3">
                      <span className="text-gray-500">{k}</span>
                      <span className="text-gray-800 font-medium">{v}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <ol className="relative space-y-5 border-l border-blue-100 pl-6">
                  {ACTIVITIES.map((a, idx) => (
                    <li key={idx} className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-500 ring-4 ring-blue-50" />
                      <div className="flex gap-4">
                        <div className="w-20 flex-shrink-0 text-right text-[10px] leading-tight text-gray-500">
                          <p>{a.date}</p>
                          <p>{a.time}</p>
                        </div>
                        <div className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs text-gray-700">
                          {a.text}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Users;