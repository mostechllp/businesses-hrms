// src/pages/settings/AllSettings.jsx
import { useMemo } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { SETTINGS_SECTIONS, TONES } from "../../components/accounts/settings/settingsNav";

const CategoryCard = ({ category, basePath }) => {
  const tone = TONES[category.tone] || TONES.green;
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className={`flex items-center gap-3 px-4 py-3 border-b ${tone.pill}`}>
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${tone.icon}`}>
          <i className={`${category.icon} text-sm`} />
        </span>
        <h3 className="text-sm font-semibold truncate">{category.label}</h3>
      </div>
      <ul className="py-2">
        {category.items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={`${basePath}/${item.to}`}
              className={({ isActive }) =>
                `group flex items-center justify-between gap-2 px-4 py-2 text-sm transition-colors ${
                  isActive ? tone.active : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
            >
              <span className="flex items-center gap-2 truncate">
                <span className={`h-1.5 w-1.5 rounded-full opacity-0 group-hover:opacity-100 ${tone.dot}`} />
                <span className="truncate">{item.label}</span>
              </span>
              {item.external && <i className="fas fa-arrow-up-right-from-square text-[10px] text-gray-400" />}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

const AllSettings = () => {
  const location = useLocation();

  const basePath = useMemo(() => {
    const parts = location.pathname.split("/").filter(Boolean);
    // strip trailing slug if we're on a child route, keep full path on index
    if (parts.length && !["settings", "all-settings"].includes(parts[parts.length - 1])) {
      parts.pop();
    }
    return "/" + parts.join("/");
  }, [location.pathname]);

  return (
    <div className="space-y-6">
      {SETTINGS_SECTIONS.map((section) => (
        <section key={section.id} className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{section.title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 items-start">
            {section.categories.map((cat) => (
              <CategoryCard key={cat.slug} category={cat} basePath={basePath} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default AllSettings;