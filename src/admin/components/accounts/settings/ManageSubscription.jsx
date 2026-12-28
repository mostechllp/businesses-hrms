// src/pages/settings/ManageSubscription.jsx

const USAGE = [
  { label: "Sales", value: "5 / 10000 used", icon: "fas fa-cart-shopping" },
  { label: "Purchases", value: "13 / 10000 used", icon: "fas fa-bag-shopping" },
  { label: "Users", value: "1 / 7 used", icon: "fas fa-user" },
  { label: "Custom Reports", value: "0 / 5 used", icon: "fas fa-chart-pie" },
  { label: "API Limit (per day)", value: "0 / 1000 used", icon: "fas fa-code" },
];

const CORE = {
  SALES: ["Manage Invoices", "Manage Clients", "Sales Orders", "Quotes", "Recurring Invoices", "Credit Notes", "Delivery Challans", "e-Way Bills", "e-Invoicing", "Bill Of Supply", "Retainer Invoices", "Invoice Customization", "Multi-lingual Invoicing", "Sales Approval"],
  PURCHASES: ["Bills", "Purchase Orders", "Debit Notes", "Vendor Credit Notes", "Expenses", "Mileage Tracking", "Recurring Expenses", "Landed Costs", "Bill Of Entry", "Recurring Bills", "Purchase Approval"],
  BANKING: ["Import Bank and Credit Card Statements", "Add Multiple Bank and Credit Card Accounts", "Bank Rules & Reconciliation", "Direct Bank Feeds via Partner Banks"],
  REPORTS: ["Schedule Reports", "Cashflow Forecasting Report", "Stock Tracking", "Reports", "Custom Reports", "Custom Financial Report Generator"],
  "GST RETURNS": ["GST", "Track GST", "GST Returns", "GST Filing", "GST Payments"],
  ACCOUNTANT: ["Manual Journals", "Chart of Accounts & Sub-accounts", "Recurring Journals", "Currency Adjustments", "Online/Offline Payments"],
  GENERAL: ["Audit Trail", "Manage Items", "Locations", "Predefined User Roles", "Digital Signature", "Bulk Updates", "Reporting Tags", "Price lists", "Basic Multi-currency Handling", "Advanced Multi-currency Handling", "Print Cheques", "Record Locking", "Customer Portal", "Tasks", "Generate Payment Links", "Projects"],
  "CUSTOM AUTOMATION": ["Custom View", "Custom Fields", "Automate Payment Reminders", "Automatic Exchange Rates", "Custom Roles", "Workflow Rules", "e-mail Alerts", "In-app Notifications", "Field Updates", "Custom Functions", "Webhooks", "WebTabs", "Custom Schedulers", "Validation Rules", "Timesheet Approvals", "Timesheet - Customer Approvals", "Chatlet"],
  SUPPORT: ["Email"],
};

const PREMIUM = ["Vendor Portal", "Related Lists", "Custom Status", "Budgeting", "Custom Modules", "Custom Buttons and Links", "Transaction Multi Series", "Custom Domain"];

const INTEGRATIONS = {
  " APPS": [" Inventory", " Expense", " CRM", " Bigin", " SalesIQ", " Analytics", " Cliq", " Desk", " Mail", " Campaigns", " Projects", " People"],
  "OTHER APPS": ["GSuite", "Office 365", "Slack", "Zapier", "Dropbox", "Google Drive", "Evernote", "OneDrive", "WhatsApp", "Uber", "Twilio"],
  "PAYMENT GATEWAYS": ["Razorpay", "ICICI eazypay", "Stripe"],
};

const CheckList = ({ items }) => (
  <ul className="space-y-1.5 text-xs text-gray-600">
    {items.map((i) => (
      <li key={i} className="flex items-start gap-2">
        <i className="fas fa-circle-check text-blue-500 mt-0.5 text-[10px]" /> {i}
      </li>
    ))}
  </ul>
);

const ColumnGroup = ({ title, data }) => (
  <div className="rounded-xl border border-gray-200 p-4">
    <p className="mb-3 text-[11px] font-semibold tracking-wide text-gray-500">{title}</p>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {Object.entries(data).map(([group, items]) => (
        <div key={group}>
          <p className="mb-2 text-[11px] font-semibold tracking-wide text-gray-400">{group}</p>
          <CheckList items={items} />
        </div>
      ))}
    </div>
  </div>
);

const ManageSubscription = () => (
  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
    <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
      <h1 className="text-lg font-semibold text-gray-900">Subscription Details</h1>
      <div className="flex gap-2 text-xs">
        <button className="rounded-lg border border-gray-200 px-3 py-1.5 text-gray-600 hover:bg-gray-50">View Feature Details</button>
        <button className="rounded-lg bg-green-500 px-3 py-1.5 text-white hover:bg-green-600">Upgrade Plan</button>
      </div>
    </div>

    <div className="p-6 space-y-8">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-3">Plan Details</p>
        <div className="relative max-w-md overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="text-[11px] uppercase tracking-wide text-gray-400">Plan Name</p>
          <p className="text-lg font-semibold text-gray-900">14-DAYS FREE TRIAL</p>
        </div>
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-3">Usage Stats</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {USAGE.map((u) => (
            <div key={u.label} className="flex items-center gap-3 rounded-xl border border-gray-200 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                <i className={`${u.icon} text-sm`} />
              </span>
              <div>
                <p className="text-xs text-gray-500">{u.label}</p>
                <p className="text-sm font-semibold text-gray-800">{u.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-3">Other Modules</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          {[
            ["Workflow", "-"],
            ["Web Tab", "20"],
            ["SMS Credits", "0"],
            ["Snail Mail Credits", "0"],
            ["Document Scans", "1"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-gray-100 px-4 py-3">
              <p className="text-xs text-gray-400">{k}</p>
              <p className="font-medium text-gray-800">{v}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-sm font-semibold text-gray-900">Features</p>
        <div className="rounded-2xl border border-gray-200 p-4">
          <p className="mb-3 text-[11px] font-semibold tracking-wide text-blue-600">CORE FEATURES</p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Object.entries(CORE).map(([group, items]) => (
              <div key={group}>
                <p className="mb-2 text-[11px] font-semibold tracking-wide text-gray-400">{group}</p>
                <CheckList items={items} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 p-4">
          <p className="mb-3 text-[11px] font-semibold tracking-wide text-blue-600">PREMIUM FEATURES</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PREMIUM.map((p, idx) => (
              <div key={p} className="flex items-start gap-2 text-xs text-gray-600">
                <i className="fas fa-circle-check text-blue-500 mt-0.5 text-[10px]" /> {p}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 p-4">
          <p className="mb-3 text-[11px] font-semibold tracking-wide text-blue-600">INTEGRATIONS</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(INTEGRATIONS).map(([group, items]) => (
              <div key={group}>
                <p className="mb-2 text-[11px] font-semibold tracking-wide text-gray-400">{group}</p>
                <CheckList items={items} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default ManageSubscription;