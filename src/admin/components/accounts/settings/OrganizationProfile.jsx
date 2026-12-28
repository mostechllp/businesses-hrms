// src/pages/settings/OrganizationProfile.jsx
import { useState } from "react";
import { Field, Input, Select, Toggle, InfoBanner, PrimaryButton, GhostButton } from "./FormPrimitives";

const OrganizationProfile = () => {
  const [sameStubAddress, setSameStubAddress] = useState(false);
  const [reportBasis, setReportBasis] = useState("accrual");

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-100 px-6 py-4">
        <h1 className="text-lg font-semibold text-gray-900">Organization Profile</h1>
        <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600">
          ID: 60093370758
        </span>
      </div>

      <div className="p-6 space-y-6">
        {/* Logo */}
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

        <Field label="Organization Name" required>
          <Input defaultValue="Fidha" />
        </Field>
        <Field label="Industry" required>
          <Select defaultValue="Technology">
            <option>Technology</option>
            <option>Retail</option>
            <option>Services</option>
          </Select>
        </Field>
        <Field label="Country/Region" required>
          <Select defaultValue="India">
            <option>India</option>
            <option>United States</option>
          </Select>
        </Field>

        <Field label="Organization Address">
          <div className="space-y-2">
            <Input placeholder="Attention" />
            <Input placeholder="Street 1" />
            <Input placeholder="Street 2" />
            <div className="grid grid-cols-2 gap-2">
              <Input placeholder="City" />
              <Input placeholder="Pin Code" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Select defaultValue="Kerala">
                <option>Kerala</option>
                <option>Karnataka</option>
              </Select>
              <Input placeholder="Phone" />
            </div>
            <Input placeholder="Fax Number" />
            <p className="text-xs text-green-600 cursor-pointer">Organization Address Format ›</p>
          </div>
        </Field>

        <Field label="Website URL">
          <Input placeholder="Website URL" />
        </Field>

        <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
          <span className="text-sm text-gray-700">Would you like to add a different address for payment stubs?</span>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            No <Toggle checked={sameStubAddress} onChange={setSameStubAddress} />
          </div>
        </div>

        <hr className="border-gray-100" />
        <p className="text-sm font-semibold text-gray-800">Primary Contact</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl border border-gray-200 p-4">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-gray-400">Sender</p>
            <p className="text-sm font-medium text-gray-800">Fidha Fathima</p>
            <p className="text-xs text-gray-500">(fidh3549@gmail.com)</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wide text-gray-400">Emails are sent through</p>
            <p className="text-sm font-medium text-gray-800">Email address of  Books</p>
            <p className="text-xs text-gray-500">(message-service@sender.-books.in)</p>
          </div>
        </div>

        <InfoBanner>
          Your primary contact's email address belongs to a public domain. So, emails will be sent from{" "}
          <b>message-service@sender.-books.in</b> to prevent them from landing in the Spam folder.
        </InfoBanner>

        <Field label="Base Currency">
          <Select defaultValue="INR"><option>INR</option><option>USD</option></Select>
        </Field>
        <Field label="Fiscal Year">
          <Select defaultValue="April - March"><option>April - March</option><option>January - December</option></Select>
        </Field>

        <Field label="Report Basis">
          <div className="space-y-2 text-sm text-gray-700">
            <label className="flex items-center gap-2">
              <input type="radio" checked={reportBasis === "accrual"} onChange={() => setReportBasis("accrual")} />
              Accrual • You owe tax as of invoice date
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" checked={reportBasis === "cash"} onChange={() => setReportBasis("cash")} />
              Cash • You owe tax upon payment receipt
            </label>
          </div>
        </Field>

        <Field label="Organization Language">
          <Select defaultValue="English"><option>English</option></Select>
        </Field>
        <Field label="Communication Languages">
          <Select defaultValue="English"><option>English</option></Select>
        </Field>
        <Field label="Time Zone">
          <Select defaultValue="IST"><option>(GMT 5:30) India Standard Time (Asia/Calcutta)</option></Select>
        </Field>
        <Field label="Date Format">
          <div className="flex gap-2">
            <Select defaultValue="dd"><option value="dd">dd/MM/yyyy [ 28/12/2026 ]</option></Select>
            <Select defaultValue="/"><option>/</option><option>-</option></Select>
          </div>
        </Field>
        <Field label="Company ID">
          <div className="flex gap-2">
            <Select defaultValue="Company ID"><option>Company ID</option></Select>
            <Input placeholder="Company ID" />
          </div>
        </Field>

        <hr className="border-gray-100" />
        <p className="text-sm font-semibold text-gray-800">Additional Fields</p>
        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-2 bg-gray-50 text-[11px] uppercase tracking-wide text-gray-500">
            <div className="px-4 py-2">Label Name</div>
            <div className="px-4 py-2 border-l border-gray-100">Value</div>
          </div>
          <div className="grid grid-cols-2 text-sm">
            <div className="px-4 py-2 text-gray-500">Label</div>
            <div className="px-4 py-2 border-l border-gray-100 text-gray-500">Value</div>
          </div>
        </div>
        <button className="text-sm text-green-600 hover:underline">+ New Field</button>

        <InfoBanner>
          You can include the Company ID and additional fields in your organization address which will be displayed
          in your transaction PDFs. Configure this by selecting the required placeholders in your{" "}
          <a className="text-blue-600 underline" href="#">Organization Address Format</a>.
        </InfoBanner>

        <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
          <PrimaryButton>Save</PrimaryButton>
          <GhostButton>Cancel</GhostButton>
        </div>
      </div>
    </div>
  );
};

export default OrganizationProfile;