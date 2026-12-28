// src/pages/settings/SettingsLayout.jsx
import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { SETTINGS_SECTIONS } from "./settingsNav";

const SettingsLayout = ({ children, showSidebar = false }) => {
  const { user } = useSelector((state) => state.auth);
  const isAdmin = user?.type === "admin";
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [openCats, setOpenCats] = useState({ org: true });

  // Base path is everything up to the last segment
  const basePath = useMemo(() => {
    const parts = location.pathname.split("/").filter(Boolean);
    if (showSidebar) parts.pop();
    return "/" + parts.join("/");
  }, [location.pathname, showSidebar]);

  // "/" focuses search
  useEffect(() => {
    const onKey = (e) => {
      if (
        e.key === "/" &&
        !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        document.getElementById("settings-search")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Auto-open active category
  useEffect(() => {
    if (!showSidebar) return;
    SETTINGS_SECTIONS.forEach((s) =>
      s.categories.forEach((c) => {
        if (c.items.some((i) => location.pathname.endsWith(`/${i.to}`))) {
          setOpenCats((prev) => ({ ...prev, [c.slug]: true }));
        }
      }),
    );
  }, [location.pathname, showSidebar]);

  const filtered = useMemo(() => {
    if (!query) return SETTINGS_SECTIONS;
    const q = query.toLowerCase();
    return SETTINGS_SECTIONS.map((s) => ({
      ...s,
      categories: s.categories
        .map((c) => ({
          ...c,
          items: c.label.toLowerCase().includes(q)
            ? c.items
            : c.items.filter((i) => i.label.toLowerCase().includes(q)),
        }))
        .filter((c) => c.items.length > 0),
    })).filter((s) => s.categories.length > 0);
  }, [query]);

  return (
    // Fixed-height shell — the page itself does NOT scroll
    <div className="flex h-screen overflow-hidden bg-[#f7f8fa]">
      {/* LEFT SIDEBAR — only when showSidebar is true */}
      {showSidebar && (
        <aside className="hidden lg:flex h-full w-64 flex-shrink-0 flex-col border-r border-gray-200 bg-white">
          <div className="flex-shrink-0 px-4 pt-4 pb-2 text-[11px] font-semibold tracking-wide text-gray-400">
            ALL SETTINGS
          </div>

          {/* Independently scrollable sidebar nav */}
          <nav className="flex-1 min-h-0 overflow-y-auto px-2 pb-6 space-y-0.5 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
            {filtered.map((section) => (
              <div key={section.id} className="mt-3">
                <p className="px-2 py-1 text-[10px] font-semibold tracking-wider text-gray-400">
                  {section.title}
                </p>
                {section.categories.map((cat) => {
                  const open = openCats[cat.slug] ?? false;
                  return (
                    <div key={cat.slug}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenCats((p) => ({ ...p, [cat.slug]: !open }))
                        }
                        className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        <i
                          className={`fas fa-chevron-${open ? "down" : "right"} w-3 text-[10px] text-gray-400`}
                        />
                        <i className={`${cat.icon} w-4 text-xs text-gray-500`} />
                        <span className="truncate">{cat.label}</span>
                      </button>
                      {open && (
                        <div className="ml-6 space-y-0.5">
                          {cat.items.map((item) => (
                            <NavLink
                              key={item.to}
                              to={`${basePath}/${item.to}`}
                              className={({ isActive }) =>
                                `block rounded-lg px-3 py-2 text-sm transition-colors ${
                                  isActive
                                    ? "bg-green-500 text-white font-medium"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                }`
                              }
                            >
                              {item.label}
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </nav>
        </aside>
      )}

      {/* RIGHT PANE — flex column, fills remaining height */}
      <div className="flex h-full min-h-0 flex-1 flex-col min-w-0">
        {/* HEADER — stays fixed */}
        <div className="flex-shrink-0 sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-5 py-3">
          <div className="flex items-center gap-3">
            {showSidebar && (
              <button
                type="button"
                onClick={() => navigate(basePath)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50"
                aria-label="Back to All Settings"
                title="Back to All Settings"
              >
                <i className="fas fa-chevron-left text-xs" />
              </button>
            )}
            <div>
              <p className="text-base font-semibold text-gray-900">All Settings</p>
              <p className="text-xs text-gray-500">
                {user?.organization_name || user?.name || "Super Admin"}
              </p>
            </div>
          </div>

          <div className="relative hidden md:block w-80">
            <i className="fas fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400" />
            <input
              id="settings-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search settings ( / )"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-9 pr-3 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() =>
              navigate(isAdmin ? "/admin/dashboard" : "/employee/dashboard")
            }
            className="flex-shrink-0 flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
          >
            Close Settings <span className="text-red-500">×</span>
          </button>
        </div>

        {/* CONTENT — independently scrollable */}
        <div className="flex-1 min-h-0 overflow-y-auto p-5 md:p-7 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
          {children}
        </div>
      </div>
    </div>
  );
};

export default SettingsLayout;