// src/pages/settings/settingsNav.js
// Single source of truth for the All Settings tree and route slugs.

export const TONES = {
  green:  { pill: "bg-green-50 text-green-700 border-green-100",   icon: "bg-green-100 text-green-600",   active: "bg-green-50 text-green-700 font-medium",   dot: "bg-green-500" },
  rose:   { pill: "bg-rose-50 text-rose-700 border-rose-100",      icon: "bg-rose-100 text-rose-600",     active: "bg-rose-50 text-rose-700 font-medium",     dot: "bg-rose-500" },
  orange: { pill: "bg-orange-50 text-orange-700 border-orange-100", icon: "bg-orange-100 text-orange-600", active: "bg-orange-50 text-orange-700 font-medium", dot: "bg-orange-500" },
  blue:   { pill: "bg-blue-50 text-blue-700 border-blue-100",       icon: "bg-blue-100 text-blue-600",     active: "bg-blue-50 text-blue-700 font-medium",     dot: "bg-blue-500" },
  amber:  { pill: "bg-amber-50 text-amber-700 border-amber-100",    icon: "bg-amber-100 text-amber-600",   active: "bg-amber-50 text-amber-700 font-medium",   dot: "bg-amber-500" },
};

export const SETTINGS_SECTIONS = [
  {
    id: "organization",
    title: "ORGANIZATION SETTINGS",
    categories: [
      {
        slug: "org", label: "Organization", icon: "fas fa-building", tone: "green",
        items: [
          { label: "Profile", to: "profile" },
          { label: "Branding", to: "branding" },
          { label: "Custom Domain", to: "custom-domain" },
          { label: "Locations", to: "locations" },
          { label: "Networking", to: "networking" },
          { label: "AI Control Center", to: "ai-control-center" },
          { label: "Manage Subscription", to: "manage-subscription" },
        ],
      },
      {
        slug: "users-roles", label: "Users & Roles", icon: "fas fa-users-gear", tone: "rose",
        items: [
          { label: "Users", to: "users" },
          { label: "Roles", to: "roles" },
          { label: "User Preferences", to: "user-preferences" },
        ],
      },
      {
        slug: "taxes-compliance", label: "Taxes & Compliance", icon: "fas fa-file-shield", tone: "blue",
        items: [
          { label: "Taxes", to: "taxes" },
          { label: "Direct Taxes", to: "direct-taxes" },
          { label: "MSME Settings", to: "msme-settings" },
        ],
      },
      {
        slug: "setup", label: "Setup & Configurations", icon: "fas fa-sliders", tone: "orange",
        items: [
          { label: "General", to: "general" },
          { label: "Currencies", to: "currencies" },
          { label: "Payment Terms", to: "payment-terms" },
          { label: "Opening Balances", to: "opening-balances" },
          { label: "Reminders", to: "reminders" },
          { label: "Customer Portal", to: "customer-portal" },
          { label: "Vendor Portal", to: "vendor-portal" },
        ],
      },
      {
        slug: "customization", label: "Customization", icon: "fas fa-wand-magic-sparkles", tone: "amber",
        items: [
          { label: "Transaction Number Series", to: "transaction-number-series" },
          { label: "PDF Templates", to: "pdf-templates" },
          { label: "Email Notifications", to: "email-notifications" },
          { label: "SMS Notifications", to: "sms-notifications" },
          { label: "Reporting Tags", to: "reporting-tags" },
          { label: "Web Tabs", to: "web-tabs" },
          { label: "Digital Signature", to: "digital-signature" },
        ],
      },
      {
        slug: "automation", label: "Automation", icon: "fas fa-robot", tone: "rose",
        items: [
          { label: "Workflow Rules", to: "workflow-rules" },
          { label: "Actions", to: "automation-actions" },
          { label: "Logs", to: "automation-logs" },
          { label: "Schedules", to: "schedules" },
        ],
      },
    ],
  },
  {
    id: "modules",
    title: "MODULE SETTINGS",
    categories: [
      {
        slug: "general-modules", label: "General", icon: "fas fa-list-check", tone: "green",
        items: [
          { label: "Customers and Vendors", to: "customers-vendors" },
          { label: "Items", to: "items" },
          { label: "Accountant", to: "accountant" },
          { label: "Banking", to: "banking" },
          { label: "Projects", to: "projects" },
          { label: "Timesheet", to: "timesheet" },
        ],
      },
      {
        slug: "online-payments", label: "Online Payments", icon: "fas fa-credit-card", tone: "orange",
        items: [
          { label: "Customer Payments", to: "customer-payments" },
          { label: "Vendor Payments", to: "vendor-payments" },
        ],
      },
      {
        slug: "sales", label: "Sales", icon: "fas fa-cart-shopping", tone: "green",
        items: [
          { label: "Quotes", to: "sales-quotes" },
          { label: "Sales Orders", to: "sales-orders" },
          { label: "Delivery Challans", to: "delivery-challans" },
          { label: "Invoices", to: "invoices" },
          { label: "Recurring Invoices", to: "recurring-invoices" },
          { label: "Payments Received", to: "payments-received" },
          { label: "Credit Notes", to: "credit-notes" },
          { label: "Delivery Notes", to: "delivery-notes" },
          { label: "Packing Slips", to: "packing-slips" },
        ],
      },
      {
        slug: "purchases", label: "Purchases", icon: "fas fa-bag-shopping", tone: "green",
        items: [
          { label: "Expenses", to: "expenses" },
          { label: "Recurring Expenses", to: "recurring-expenses" },
          { label: "Purchase Orders", to: "purchase-orders" },
          { label: "Bills", to: "bills" },
          { label: "Recurring Bills", to: "recurring-bills" },
          { label: "Payments Made", to: "payments-made" },
          { label: "Vendor Credits", to: "vendor-credits" },
        ],
      },
      {
        slug: "custom-modules", label: "Custom Modules", icon: "fas fa-cubes", tone: "blue",
        items: [{ label: "Overview", to: "custom-modules-overview" }],
      },
    ],
  },
  {
    id: "extension",
    title: "EXTENSION AND DEVELOPER DATA",
    categories: [
      {
        slug: "integrations", label: "Integrations & Marketplace", icon: "fas fa-puzzle-piece", tone: "green",
        items: [
          { label: " Apps", to: "-apps" },
          { label: "WhatsApp", to: "whatsapp" },
          { label: "SMS Integrations", to: "sms-integrations" },
          { label: "Bharat Connect", to: "bharat-connect", external: true },
          { label: "Uber for Business", to: "uber-for-business" },
          { label: "Other Apps", to: "other-apps" },
          { label: "Marketplace", to: "marketplace" },
        ],
      },
      {
        slug: "developer-data", label: "Developer Data", icon: "fas fa-code", tone: "orange",
        items: [
          { label: "Widgets", to: "widgets" },
          { label: "Incoming Webhooks", to: "incoming-webhooks" },
          { label: "Connections", to: "connections" },
          { label: "API Usage", to: "api-usage" },
          { label: "Signals", to: "signals" },
          { label: "Data Management", to: "data-management" },
          { label: "Deluge Components Usage", to: "deluge-components-usage" },
          { label: "Web Forms", to: "web-forms" },
        ],
      },
    ],
  },
];