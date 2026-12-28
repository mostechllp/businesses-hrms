// src/pages/settings/Roles.jsx

const ROLES = [
  { name: "Admin", desc: "Unrestricted access to all modules." },
  { name: "Staff", desc: "Access to all modules except reports, settings and accountant." },
  {
    name: "Staff (Assigned Customers Only)",
    desc: "Access to all modules, transactions and data of assigned customers and all vendors except banking, reports, settings and accountant.",
  },
  { name: "TimesheetStaff", desc: "TimesheetStaff Role" },
];

const Roles = () => (
  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
      <h1 className="text-base font-semibold text-gray-900">Roles</h1>
      <button className="rounded-lg bg-green-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-600">
        New Role
      </button>
    </div>

    <div className="hidden md:grid grid-cols-[260px_1fr] gap-4 bg-gray-50 px-5 py-2 text-[10px] font-semibold uppercase tracking-wide text-gray-500">
      <span>Role Name ⇅</span>
      <span>Description</span>
    </div>

    <ul className="divide-y divide-gray-100">
      {ROLES.map((r) => (
        <li
          key={r.name}
          className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-2 md:gap-4 px-5 py-4 hover:bg-gray-50"
        >
          <button className="text-left text-sm font-medium text-blue-600 hover:underline">
            {r.name}
          </button>
          <p className="text-sm text-gray-600">{r.desc}</p>
        </li>
      ))}
    </ul>
  </div>
);

export default Roles;