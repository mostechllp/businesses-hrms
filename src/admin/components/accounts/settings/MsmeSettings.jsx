// src/pages/settings/MsmeSettings.jsx
import { useState } from "react";
import { Input, Select, InfoBanner, PrimaryButton } from "./FormPrimitives";

const MsmeSettings = () => {
  // Default: No — MSME fields hidden until switched to Yes
  const [registered, setRegistered] = useState(false);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <h1 className="text-base font-semibold text-gray-900">MSME Settings</h1>
      </div>

      <div className="max-w-2xl p-6 space-y-6">
        {/* Toggle — always visible */}
        <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
          <span className="flex items-center gap-2 text-sm text-gray-700">
            Is your business MSME registered?
            <i className="fas fa-circle-question text-[11px] text-gray-400" />
          </span>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            {registered ? "Yes" : "No"}
            <button
              type="button"
              onClick={() => setRegistered(!registered)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                registered ? "bg-blue-500" : "bg-gray-300"
              }`}
              aria-pressed={registered}
              aria-label="Toggle MSME registration"
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  registered ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Fields — only when Yes */}
        {registered && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-3 items-center">
              <label className="text-sm text-red-500">
                MSME/Udyam Registration Type<span className="text-red-500">*</span>
              </label>
              <Select defaultValue="">
                <option value="">Select the Registration Type</option>
                <option>Udyam Registration</option>
                <option>Udyog Aadhaar</option>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-3 items-center">
              <label className="text-sm text-red-500">
                MSME/Udyam Registration Number
                <i className="fas fa-circle-question ml-1 text-[11px] text-gray-400" />
                <span className="text-red-500">*</span>
              </label>
              <Input placeholder="Enter the Registration Number" />
            </div>

            <InfoBanner>
              You need to update your MSME/Udyam Registration Number in your organisation address to stay compliant with
              section 43B(h) of the Indian Income Tax Act.{" "}
              <a className="text-blue-600 underline" href="#">Learn how to update your organisation's address.</a>{" "}
              <a className="text-blue-600 underline" href="#">Learn how to update the custom address used in templates.</a>
            </InfoBanner>
          </>
        )}

        <div className="border-t border-gray-100 pt-4">
          <PrimaryButton className="!bg-blue-500 hover:!bg-blue-600">Save</PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default MsmeSettings;