// src/pages/settings/Locations.jsx
import { InfoBanner, PrimaryButton } from "./FormPrimitives";

const benefits = [
  "Monitor Item Stocks",
  "Unique Transaction Numbers",
  "Separate Billing and Storage",
  "Location-specific Accounting",
];

const MapNode = ({ title, sub, kind = "business", className = "" }) => (
  <div className={`rounded-xl border border-blue-200 bg-white px-4 py-3 text-center shadow-sm ${className}`}>
    <p className="text-xs font-semibold text-gray-800">{title}</p>
    <p className="text-[10px] text-gray-400">{sub}</p>
    <p className="mt-1 flex items-center justify-center gap-1 text-[10px] text-blue-600">
      <i className={`fas ${kind === "warehouse" ? "fa-warehouse" : "fa-building"} text-[9px]`} />
      {kind === "warehouse" ? "WAREHOUSE LOCATION" : "BUSINESS LOCATION"}
    </p>
  </div>
);

const Locations = () => (
  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">Locations</h1>
        <p className="text-sm text-gray-500 mt-1">
          Create locations for each branch and warehouse in your organisation and manage them all in one place.
        </p>
        <div className="mt-4">
          <PrimaryButton>Enable Locations</PrimaryButton>
        </div>
      </div>

      <div className="max-w-xl rounded-xl border border-gray-200 overflow-hidden">
        <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
          <i className="fas fa-gem" /> Key Benefits
        </div>
        <ul className="grid grid-cols-2 gap-3 p-4 text-sm text-gray-700">
          {benefits.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <i className="fas fa-check text-blue-500 mt-0.5 text-xs" /> {b}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center py-4">
        <div className="relative h-32 w-64">
          <i className="fas fa-location-dot absolute left-1/2 top-0 -translate-x-1/2 text-5xl text-red-400" />
          <div className="absolute bottom-0 left-1/2 h-16 w-48 -translate-x-1/2 rounded-t-full bg-gray-100" />
        </div>
      </div>

      <InfoBanner tone="amber">
        <p className="font-medium mb-1">Points to Note</p>
        <ul className="list-disc pl-4 space-y-1 text-xs">
          <li>Once you enable Locations, you won't be able to disable it.</li>
          <li>You can delete a location if it hasn't been used in transactions or mark it as inactive.</li>
          <li>You can manage multiple warehouses under a single location.</li>
        </ul>
      </InfoBanner>
    </div>

    <div className="bg-blue-50/40 px-6 py-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
        <MapNode title="YOUR ORGANISATION" sub="" className="w-44" />
        <div className="h-6 w-px border-l border-dashed border-blue-300" />
        <div className="grid w-full grid-cols-2 gap-10">
          <div className="space-y-6">
            <MapNode title="LOCATION A" sub="GSTIN : XXXXX 7C3Z6" />
            <div className="h-6 w-px border-l border-dashed border-blue-300 mx-auto" />
            <div className="grid grid-cols-2 gap-4">
              <MapNode title="LOCATION C" sub="GSTIN : XXXXX 0A1Z2" />
              <MapNode title="LOCATION D" sub="GSTIN : XXXXX 0A1Z2" />
            </div>
          </div>
          <div className="space-y-6">
            <MapNode title="LOCATION B" sub="GSTIN : XXXXX 1B3Z4" />
            <div className="h-6 w-px border-l border-dashed border-blue-300 mx-auto" />
            <MapNode title="LOCATION E" sub="GSTIN : XXXXX 1B3Z4" kind="warehouse" className="mx-auto w-40" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Locations;