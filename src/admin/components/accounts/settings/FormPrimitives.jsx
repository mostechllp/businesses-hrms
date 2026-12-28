// src/pages/settings/components/FormPrimitives.jsx
export const Field = ({ label, required, hint, children }) => (
  <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-3 md:gap-6 items-start py-3">
    <label className="text-sm text-gray-700 pt-2">
      {label}
      {required && <span className="text-red-500">*</span>}
      {hint && (
        <i className="fas fa-circle-question ml-1 text-[10px] text-gray-400" title={hint} />
      )}
    </label>
    <div className="min-w-0">{children}</div>
  </div>
);

export const Input = (props) => (
  <input
    {...props}
    className={`w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none ${props.className || ""}`}
  />
);

export const Select = ({ children, ...props }) => (
  <select
    {...props}
    className={`w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none ${props.className || ""}`}
  >
    {children}
  </select>
);

export const Toggle = ({ checked, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? "bg-green-500" : "bg-gray-300"}`}
    aria-pressed={checked}
  >
    <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`} />
  </button>
);

export const InfoBanner = ({ children, tone = "blue" }) => {
  const tones = {
    blue: "bg-blue-50 text-blue-800 border-blue-100",
    amber: "bg-amber-50 text-amber-800 border-amber-100",
  };
  return (
    <div className={`flex gap-3 rounded-xl border px-4 py-3 text-sm ${tones[tone]}`}>
      <i className="fas fa-circle-info mt-0.5 text-blue-500" />
      <div>{children}</div>
    </div>
  );
};

export const PrimaryButton = ({ children, ...props }) => (
  <button
    {...props}
    className={`rounded-lg bg-green-500 px-4 py-2 text-sm font-medium text-white hover:bg-green-600 transition-colors ${props.className || ""}`}
  >
    {children}
  </button>
);

export const GhostButton = ({ children, ...props }) => (
  <button
    {...props}
    className={`rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors ${props.className || ""}`}
  >
    {children}
  </button>
);