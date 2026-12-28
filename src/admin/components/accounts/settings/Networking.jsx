// src/pages/settings/Networking.jsx
import { PrimaryButton, GhostButton } from "./FormPrimitives";

const OrgList = ({ title, items, color }) => (
  <div className="w-64 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
    <p className={`text-sm font-semibold ${color}`}>{title}</p>
    <ul className="mt-3 space-y-2 text-xs text-gray-600">
      {items.map((item, idx) => (
        <li key={item} className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-[10px] text-gray-500">
            {idx + 1}
          </span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const Networking = () => (
  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
    <div className="border-b border-gray-100 px-6 py-4">
      <h1 className="text-lg font-semibold text-gray-900">Networking</h1>
    </div>

    <div className="px-6 py-12 text-center space-y-4">
      <h2 className="text-base font-semibold text-gray-900">
        Exchange transactions with connected organizations
      </h2>
      <p className="mx-auto max-w-xl text-sm text-gray-500">
        Connect with customers and vendors on the platform using Network Key to send and receive invoices, bills,
        and other transactions directly between organizations.
      </p>
      <div className="flex justify-center gap-3">
        <PrimaryButton>Enable Network</PrimaryButton>
        <GhostButton>Learn More</GhostButton>
      </div>

      <div className="mx-auto mt-8 max-w-xl rounded-xl border border-gray-200 bg-gray-50 p-5 text-left">
        <p className="flex items-center gap-2 text-sm font-medium text-blue-600">
          <i className="fas fa-lightbulb" /> How Networking Works
        </p>
        <ul className="mt-3 list-disc pl-5 space-y-1 text-xs text-gray-600">
          <li>Ensure Networking is enabled for your organization and your customers' and vendors' organizations.</li>
          <li>Invite your customers and vendors to your network.</li>
          <li>Send and receive transactions from your customers and vendors.</li>
          <li>Review and accept or reject received transactions.</li>
        </ul>
      </div>
    </div>

    <div className="border-t border-gray-100 bg-gray-50/60 px-6 py-10">
      <p className="text-center text-base font-medium text-gray-800 mb-6">Life cycle of Networking</p>
      <div className="flex flex-wrap items-start justify-center gap-4">
        <OrgList
          title="Organization A"
          color="text-purple-600"
          items={["Purchase Orders", "Bills", "Payments Made", "Credit Notes"]}
        />

        <div className="flex flex-col items-center pt-10 text-xs text-gray-500">
          <i className="fas fa-globe text-2xl text-blue-500" />
          <span className="mt-2 text-center">Secure Transfer<br />Via Network</span>
          <div className="mt-3 rounded-full border border-gray-200 bg-white px-3 py-1 text-[10px]">Review</div>
        </div>

        <OrgList
          title="Organization B"
          color="text-blue-600"
          items={["Sales Orders", "Invoice", "Payments Received", "Vendor Credits"]}
        />
      </div>

      <div className="mt-6 flex justify-center gap-4">
        <div className="flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs text-red-600">
          <i className="fas fa-circle-xmark" /> Reject
        </div>
        <div className="flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-xs text-green-700">
          <i className="fas fa-circle-check" /> Accept
        </div>
      </div>
    </div>
  </div>
);

export default Networking;