// src/pages/settings/UserPreferences.jsx
import { useState } from "react";

const UserPreferences = () => {
  const [tab, setTab] = useState("fields");

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
        <h1 className="text-base font-semibold text-gray-900">User Preferences</h1>
        <div className="flex items-center gap-4">
          <span className="text-xs text-blue-600">Custom Fields Usage: 0/135</span>
          <button className="flex items-center gap-2 rounded-lg bg-green-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-600">
            <i className="fas fa-plus text-[10px]" /> New Field
          </button>
        </div>
      </div>

      <div className="flex gap-6 border-b border-gray-100 px-5 text-sm">
        <button
          type="button"
          onClick={() => setTab("fields")}
          className={`py-3 ${
            tab === "fields"
              ? "border-b-2 border-blue-500 font-medium text-blue-600"
              : "text-gray-500 hover:text-gray-800"
          }`}
        >
          Fields
        </button>
      </div>

      <div className="hidden md:grid grid-cols-[1.2fr_1fr_1fr_1fr] gap-4 bg-gray-50 px-5 py-2 text-[10px] font-semibold uppercase tracking-wide text-gray-500">
        <span>Field Name</span>
        <span>Data Type</span>
        <span>Mandatory</span>
        <span>Status</span>
      </div>

      <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
        <p className="max-w-xl text-sm text-gray-500">
          Do you have information that doesn't go under any existing field? Go ahead and create a new field.
        </p>
        <button className="mt-4 rounded-lg border border-green-500 px-4 py-2 text-xs font-medium text-green-600 hover:bg-green-50">
          <i className="fas fa-plus mr-1" /> New Field
        </button>
      </div>
    </div>
  );
};

export default UserPreferences;