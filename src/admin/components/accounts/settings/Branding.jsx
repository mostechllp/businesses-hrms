// src/pages/settings/Branding.jsx
import { useState } from "react";
import { Toggle } from "./FormPrimitives";

const PANES = [
  { id: "dark", label: "DARK PANE", icon: "fas fa-moon" },
  { id: "light", label: "LIGHT PANE", icon: "fas fa-sun" },
];
const COLORS = ["#2563eb", "#16a34a", "#ef4444", "#f97316", "gradient"];

const Branding = () => {
  const [pane, setPane] = useState("light");
  const [color, setColor] = useState("#2563eb");
  const [keepBranding, setKeepBranding] = useState(false);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-6 py-4">
        <h1 className="text-lg font-semibold text-gray-900">Branding</h1>
      </div>

      <div className="p-6 space-y-8">
        <div>
          <p className="text-sm font-medium text-gray-800 mb-2">Organization Logo</p>
          <div className="flex flex-col md:flex-row gap-5">
            <button className="flex h-28 w-64 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 text-sm text-green-600 hover:bg-green-50">
              <i className="fas fa-upload mr-2" /> Upload Your Organization Logo
            </button>
            <div className="text-sm text-gray-600 space-y-1">
              <p>This logo will be displayed in transaction PDFs and email notifications.</p>
              <p className="text-xs text-gray-400">Preferred Image Dimensions: 240 × 240 pixels @ 72 DPI</p>
              <p className="text-xs text-gray-400">Supported Files: jpg, jpeg, png, gif, bmp</p>
              <p className="text-xs text-gray-400">Maximum File Size: 1MB</p>
            </div>
          </div>
        </div>

        <hr className="border-gray-100" />

        <div>
          <p className="text-sm font-medium text-gray-800 mb-3">Appearance</p>
          <div className="flex gap-4">
            {PANES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPane(p.id)}
                className={`flex h-24 w-48 items-center gap-4 rounded-xl border-2 p-3 transition ${
                  pane === p.id ? "border-blue-500 ring-2 ring-blue-500/20" : "border-gray-200"
                }`}
              >
                <span className={`h-full w-14 rounded-lg ${p.id === "dark" ? "bg-gray-900" : "bg-gray-100"} relative`}>
                  <span className="absolute left-0 top-3 h-2 w-full bg-blue-500" />
                </span>
                <span className="flex flex-col items-center gap-1 text-xs font-medium text-gray-600">
                  <i className={`${p.icon} text-lg`} />
                  {p.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-gray-800 mb-3">Accent Color</p>
          <div className="flex gap-3">
            {COLORS.map((c) => {
              const isSelected = color === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg border-2 ${
                    isSelected ? "border-blue-500" : "border-transparent"
                  } ${c === "gradient" ? "bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500" : ""}`}
                  style={c !== "gradient" ? { backgroundColor: c } : undefined}
                >
                  {isSelected && <i className="fas fa-check text-white text-xs" />}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Note: These preferences will be applied across Finance apps, including the customer and vendor portals.
          </p>
        </div>

        <hr className="border-gray-100" />

        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-gray-800">I'd like to keep platform branding for this organization</p>
            <p className="text-xs text-gray-500 mt-1">
              Retain non-obtrusive branding, which will be visible to your customers in places like transactional
              emails and PDFs.
            </p>
          </div>
          <Toggle checked={keepBranding} onChange={setKeepBranding} />
        </div>
      </div>
    </div>
  );
};

export default Branding;