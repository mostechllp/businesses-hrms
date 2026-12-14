import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from "../../../public/logo.webp";

const ADMIN_ROUTE_MAP = {
  dashboard: "/admin/dashboard",
  onboarding: "/admin/employees/onboarding",
  offboarding: "/admin/employees/offboarding",
  employees: "/admin/employees",
  attendance: "/admin/attendances",
  "attendance-requests": "/admin/attendance-requests",
  "wfh-requests": "/admin/wfh-requests",
  documents: "/admin/documents",
  leaves: "/admin/leaves",
  "my-leaves": "/admin/my-leaves",
  "task-reports": "/admin/task-reports",
  reports: "/admin/reports",
  projects: "/admin/projects",
  "project-tasks": "/admin/project-tasks",
  payroll: "/admin/payroll",
  roles: "/admin/role-management",
  settings: "/admin/settings",
  "my-tasks": "/admin/my-tasks",
  organizations: "/admin/organizations",
  "my-payroll": "/employee/my-payroll",
  warnings: "/admin/warnings",
  // CRM
  "crm-dashboard": "/admin/crm/dashboard",
  "crm-leads": "/admin/crm/leads",
  "crm-customers": "/admin/crm/customers",
  "crm-opportunities": "/admin/crm/opportunities",
  "crm-activities": "/admin/crm/activities",
  "crm-quotations": "/admin/crm/quotations",
  "crm-products": "/admin/crm/products",
  "crm-reports": "/admin/crm/reports",
  "crm-settings": "/admin/crm/settings",
  "crm-proposals": "/admin/crm/proposals",
  meetings: "/admin/meetings",

  // Accounts
  accounts: "/admin/accounts",
  "accounts-dashboard": "/admin/accounts/dashboard",
  "chart-of-accounts": "/admin/accounts/chart-of-accounts",
  "journal-entries": "/admin/accounts/journal-entries",
  incomes: "/admin/accounts/incomes",
  expenses: "/admin/accounts/expenses",
  "general-ledger": "/admin/accounts/general-ledger",
  "trial-balance": "/admin/accounts/trial-balance",
  "accounts-reports": "/admin/accounts/reports",

  subscriptions: "/admin/subscriptions",
  "subscriptions-plans": "/admin/subscriptions/plans",
  "subscriptions-subscribers": "/admin/subscriptions/subscribers",
};

const EMPLOYEE_ROUTE_MAP = {
  ...ADMIN_ROUTE_MAP, // Fallback/Base
  dashboard: "/employee/dashboard",
  onboarding: "/employee/onboarding",
  employees: "/employee/employees",
  attendance: "/employee/attendance",
  offboarding: "/employee/offboarding",
  "attendance-requests": "/employee/attendance-requests",
  documents: "/employee/documents",
  "task-reports": "/employee/task-reports",
  reports: "/employee/reports",
  projects: "/employee/projects",
  "project-tasks": "/employee/project-tasks",
  settings: "/employee/settings",
  leaves: "/employee/leave-management",
  "my-leaves": "/employee/leaves",
  "wfh-requests": "/employee/wfh",
  payroll: "/employee/payroll/add",
  roles: "/employee/role-management",
  "my-tasks": "/employee/my-tasks",
  organizations: "/employee/organizations",
  "my-payroll": "/employee/my-payroll",
  warnings: "/employee/warnings",
  "my-warnings": "/employee/my-warnings",
  "my-attendance-requests": "/employee/my-attendance-requests",
  // CRM
  "crm-dashboard": "/employee/crm/dashboard",
  "crm-leads": "/employee/crm/leads",
  "crm-customers": "/employee/crm/customers",
  "crm-opportunities": "/employee/crm/opportunities",
  "crm-activities": "/employee/crm/activities",
  "crm-quotations": "/employee/crm/quotations",
  "crm-products": "/employee/crm/products",
  "crm-reports": "/employee/crm/reports",
  "crm-settings": "/employee/crm/settings",
  "crm-proposals": "/employee/crm/proposals",
  meetings: "/employee/meetings",
  "my-meetings": "/employee/my-meetings",
  // Accounts
  accounts: "/employee/accounts",
  "accounts-dashboard": "/employee/accounts/dashboard",
  "chart-of-accounts": "/employee/accounts/chart-of-accounts",
  "journal-entries": "/employee/accounts/journal-entries",
  incomes: "/employee/accounts/incomes",
  expenses: "/employee/accounts/expenses",
  "general-ledger": "/employee/accounts/general-ledger",
  "trial-balance": "/employee/accounts/trial-balance",
  "accounts-reports": "/employee/accounts/reports",

  subscriptions: "/employee/subscriptions",
  "subscriptions-plans": "/employee/subscriptions/plans",
  "subscriptions-subscribers": "/employee/subscriptions/subscribers",
  "my-subscription": "/employee/subscriptions/my-subscription",
};

// Only modules that are relevant to a hospital's HRMS demo are included here.
// These are existing routes from the supplied Sidebar file; no new pages are assumed.
const HOSPITAL_MENU_GROUPS = [
  {
    slug: "workforce",
    label: "Workforce Management",
    icon: "fas fa-users",
    order: 10,
    children: [
      "employees",
      "onboarding",
      "offboarding",
      "organizations",
    ],
  },
  {
    slug: "attendance-group",
    label: "Attendance & Time",
    icon: "fas fa-fingerprint",
    order: 20,
    children: [
      "attendance",
      "attendance-requests",
    ],
  },
  {
    slug: "leave-group",
    label: "Leave Management",
    icon: "fas fa-calendar-check",
    order: 30,
    children: [
      "leaves",
      "my-leaves",
    ],
  },
  {
    slug: "payroll-group",
    label: "Payroll",
    icon: "fas fa-money-check-dollar",
    order: 40,
    children: [
      "payroll",
      "my-payroll",
    ],
  },
  {
    slug: "documents-group",
    label: "Employee Documents",
    icon: "fas fa-folder-open",
    order: 50,
    children: [
      "documents",
    ],
  },
  {
    slug: "performance-group",
    label: "Performance & Tasks",
    icon: "fas fa-list-check",
    order: 60,
    children: [
      "task-reports",
      "my-tasks",
    ],
  },
  {
    slug: "reports-group",
    label: "HR Reports",
    icon: "fas fa-chart-column",
    order: 70,
    children: [
      "reports",
    ],
  },
  {
    slug: "administration-group",
    label: "Administration",
    icon: "fas fa-user-shield",
    order: 80,
    children: [
      "roles",
      "warnings",
      "my-warnings",
      "settings",
    ],
  },
];

const HOSPITAL_STANDALONE_MODULES = ["dashboard"];

const MODULE_LABELS = {
  dashboard: "Dashboard",
  employees: "Employees",
  onboarding: "Onboarding",
  offboarding: "Offboarding",
  organizations: "Departments & Organization",
  attendance: "Attendance",
  "attendance-requests": "Attendance Requests",
  leaves: "Leave Management",
  "my-leaves": "My Leaves",
  payroll: "Payroll Management",
  "my-payroll": "My Payroll",
  documents: "Employee Documents",
  "task-reports": "Task Reports",
  "my-tasks": "My Tasks",
  reports: "HR Reports",
  roles: "Role Management",
  warnings: "Warnings",
  "my-warnings": "My Warnings",
  settings: "Settings",
};

const ICON_MAP = {
  dashboard: "fas fa-chart-line",
  employees: "fas fa-users",
  onboarding: "fas fa-user-plus",
  offboarding: "fas fa-user-minus",
  organizations: "fas fa-sitemap",
  attendance: "fas fa-fingerprint",
  "attendance-requests": "fas fa-clock",
  leaves: "fas fa-calendar-check",
  "my-leaves": "fas fa-calendar-days",
  payroll: "fas fa-money-check-dollar",
  "my-payroll": "fas fa-file-invoice-dollar",
  documents: "fas fa-folder-open",
  "task-reports": "fas fa-list-check",
  "my-tasks": "fas fa-clipboard-check",
  reports: "fas fa-chart-column",
  roles: "fas fa-user-shield",
  warnings: "fas fa-triangle-exclamation",
  "my-warnings": "fas fa-triangle-exclamation",
  settings: "fas fa-gear",
};

const HIDDEN_FOR_ADMIN = ["my-leaves", "my-tasks", "my-warnings"];

const Sidebar = ({
  isMobile,
  mobileOpen,
  setMobileOpen,
  collapsed,
  onToggleCollapse,
}) => {
  const [expandedMenus, setExpandedMenus] = useState({});
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isMobile) setMobileOpen(false);
  }, [location.pathname, isMobile, setMobileOpen]);

  const showLabels = isMobile || !collapsed;
  const isCollapsedDesktop = !isMobile && collapsed;
  const itemPad = isCollapsedDesktop ? "justify-center px-0" : "px-5";

  const isAdmin = user?.type === "admin";
  const activeRouteMap = isAdmin ? ADMIN_ROUTE_MAP : EMPLOYEE_ROUTE_MAP;
  const permissions = user?.permissions || {};
  const hasAllPermissions = user?.permissions?.all === true;

  const hasReadPermission = (slug) => {
    if (hasAllPermissions) return true;
    const permission = permissions[slug];
    return permission ? permission.read === true : false;
  };

  const isModuleEnabled = (slug) => {
    const module = user?.sidebar_modules?.find((item) => item.slug === slug);
    if (!module || module.status !== "active") return false;
    if (!activeRouteMap[slug]) return false;
    if (isAdmin && HIDDEN_FOR_ADMIN.includes(slug)) return false;
    return hasReadPermission(slug);
  };

  const navItems = useMemo(() => {
    const enabledSlugs = new Set(
      (user?.sidebar_modules || [])
        .filter((module) => isModuleEnabled(module.slug))
        .map((module) => module.slug)
    );

    const standaloneItems = HOSPITAL_STANDALONE_MODULES
      .filter((slug) => enabledSlugs.has(slug))
      .map((slug) => ({
        type: "single",
        slug,
        label: MODULE_LABELS[slug] || slug,
        path: activeRouteMap[slug],
        icon: ICON_MAP[slug] || "fas fa-circle",
        order: 1,
      }));

    const groupedItems = HOSPITAL_MENU_GROUPS
      .map((group) => {
        const children = group.children
          .filter((slug) => enabledSlugs.has(slug))
          .map((slug) => ({
            slug,
            label: MODULE_LABELS[slug] || slug,
            path: activeRouteMap[slug],
            icon: ICON_MAP[slug] || "fas fa-circle",
          }));

        if (children.length === 0) return null;

        const isActive = children.some(
          (child) =>
            location.pathname === child.path ||
            location.pathname.startsWith(`${child.path}/`)
        );

        return {
          type: "parent",
          slug: group.slug,
          label: group.label,
          icon: group.icon,
          children,
          isActive,
          order: group.order,
        };
      })
      .filter(Boolean);

    return [...standaloneItems, ...groupedItems].sort(
      (a, b) => a.order - b.order
    );
  }, [user, location.pathname, activeRouteMap, isAdmin]);

  const toggleMenu = (slug) => {
    setExpandedMenus((previous) => ({
      ...previous,
      [slug]: !previous[slug],
    }));
  };

  const handleParentClick = (slug) => {
    if (isCollapsedDesktop) {
      onToggleCollapse();
      setExpandedMenus((previous) => ({ ...previous, [slug]: true }));
    } else {
      toggleMenu(slug);
    }
  };

  const isMenuExpanded = (item) =>
    showLabels && (expandedMenus[item.slug] || item.isActive);

  const handleEmptyAreaClick = (event) => {
    if (event.target === event.currentTarget) onToggleCollapse();
  };

  const closeMobileMenu = () => {
    if (isMobile) setMobileOpen(false);
  };

  return (
    <>
      {isMobile && mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full bg-gray-900 z-50 transition-all duration-300 flex flex-col ${
          isMobile
            ? `w-[288px] ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`
            : collapsed
              ? "w-[72px]"
              : "w-[268px]"
        }`}
      >
        <div
          className={`flex-shrink-0 h-[88px] border-b border-white/10 flex items-center ${
            isCollapsedDesktop ? "justify-center px-0" : "justify-between px-4"
          }`}
        >
          {!isCollapsedDesktop && (
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={logo}
                alt="Metrostarcare Logo"
                className="w-12 h-12 flex-shrink-0 object-contain rounded-lg p-1"
              />
              <div className="min-w-0 leading-tight">
                <p className="text-white text-lg font-semibold truncate">
                  Metrostarcare
                </p>
                <p className="text-white/70 text-xs truncate">Hospital HRMS</p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() =>
              isMobile ? setMobileOpen(false) : onToggleCollapse()
            }
            aria-label={
              isMobile
                ? "Close menu"
                : collapsed
                  ? "Expand sidebar"
                  : "Collapse sidebar"
            }
            title={
              isMobile
                ? "Close menu"
                : collapsed
                  ? "Expand sidebar"
                  : "Collapse sidebar"
            }
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-gray-200 transition-colors duration-200 hover:bg-green-500 hover:text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="16" rx="3" />
              <line x1="15" y1="4" x2="15" y2="20" />
            </svg>
          </button>
        </div>

        <nav
          onClick={handleEmptyAreaClick}
          className="flex-1 overflow-y-auto overflow-x-hidden py-4 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent hover:scrollbar-thumb-gray-600 cursor-default"
        >
          {navItems.map((item) => {
            if (item.type === "parent") {
              const expanded = isMenuExpanded(item);

              return (
                <div key={item.slug} className="mb-1">
                  <button
                    type="button"
                    onClick={() => handleParentClick(item.slug)}
                    title={isCollapsedDesktop ? item.label : undefined}
                    aria-expanded={expanded}
                    className={`w-[calc(100%-1rem)] flex items-center gap-3 ${itemPad} py-3 mx-2 rounded-xl transition-all duration-200 cursor-pointer select-none text-left ${
                      item.isActive
                        ? "sidebar-active text-white"
                        : "text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <i
                      className={`${item.icon} w-6 text-lg text-center flex-shrink-0`}
                    />
                    {showLabels && (
                      <>
                        <span className="flex-1 truncate">{item.label}</span>
                        <i
                          className={`fas fa-chevron-${expanded ? "up" : "down"} text-xs flex-shrink-0`}
                        />
                      </>
                    )}
                  </button>

                  {expanded && showLabels && (
                    <div className="mt-1 ml-6 border-l-2 border-gray-700/50 pl-2 space-y-1">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.slug}
                          to={child.path}
                          onClick={closeMobileMenu}
                          className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2 mx-2 rounded-xl transition-all duration-200 ${
                              isActive
                                ? "sidebar-active text-white"
                                : "text-gray-400 hover:text-white hover:bg-white/10"
                            }`
                          }
                        >
                          <i
                            className={`${child.icon} w-5 text-xs flex-shrink-0`}
                          />
                          <span className="text-sm">{child.label}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.slug}
                to={item.path}
                end={
                  item.path === "/admin/dashboard" ||
                  item.path === "/employee/dashboard"
                }
                title={isCollapsedDesktop ? item.label : undefined}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `flex items-center gap-3 ${itemPad} py-3 mx-2 rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap overflow-hidden ${
                    isActive
                      ? "sidebar-active text-white"
                      : "text-gray-400 hover:text-white hover:bg-white/10"
                  }`
                }
              >
                <i
                  className={`${item.icon} w-6 text-lg text-center flex-shrink-0`}
                />
                {showLabels && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
