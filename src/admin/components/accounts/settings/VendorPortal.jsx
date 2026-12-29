// src/pages/settings/VendorPortal.jsx
import { useState } from "react";
import { PrimaryButton, GhostButton } from "./FormPrimitives";

const VendorPortal = () => {
  const [banner, setBanner] = useState("");
  const [state, setState] = useState({
    notifyAll: true,
    notifyVendor: true,
    allowUpdate: false,
    allowUpload: false,
    allowPo: false,
  });

  const set = (key) => (e) => setState((p) => ({ ...p, [key]: e.target.checked }));

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-6 py-4">
        <h1 className="text-base font-semibold text-gray-900">Vendor Portal</h1>
      </div>

      <div className="max-w-3xl space-y-6 p-6">
        {/* Portal info */}
        <div className="rounded-xl bg-gray-50 p-4 text-sm space-y-2">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <p>
                <span className="inline-block w-24 text-gray-500">Portal Name :</span>
                <span className="text-gray-800">fidha60093370758</span>
              </p>
              <p>
                <span className="inline-block w-24 text-gray-500">Portal URL :</span>
                <a
                  href="https://books.zohosecure.in/portal/fidha60093370758"
                  className="text-blue-600 hover:underline break-all"
                >
                  https://books.zohosecure.in/portal/fidha60093370758
                </a>
                <span className="mx-1 text-gray-300">|</span>
                <button className="text-blue-600 hover:underline">
                  <i className="fas fa-copy mr-1 text-[10px]" /> Copy
                </button>
              </p>
            </div>
            <button className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50">
              Edit
            </button>
          </div>
          <p className="text-xs text-gray-500">
            Note : The portal name and portal url will be common for the Customer and Vendor Portal
          </p>
        </div>

        <p className="flex items-center gap-2 text-xs text-blue-600 cursor-pointer">
          <i className="fas fa-circle-question" /> Understand how the vendor portal works{" "}
          <i className="fas fa-arrow-up-right-from-square text-[10px]" />
        </p>

        {/* Banner */}
        <section>
          <p className="text-sm font-medium text-gray-800">
            Banner Message <span className="ml-2 text-xs font-normal text-blue-600">Preview</span>
          </p>
          <p className="mt-1 text-xs text-gray-500">
            This message will be displayed right on top of the 'Home' page of the portal.
          </p>
          <textarea
            rows={4}
            value={banner}
            onChange={(e) => setBanner(e.target.value)}
            className="mt-2 w-full resize-none rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
        </section>

        <hr className="border-gray-100" />

        <div className="space-y-5">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={state.notifyAll}
              onChange={set("notifyAll")}
              className="mt-1 h-4 w-4 rounded border-gray-300"
            />
            <div>
              <p className="text-sm text-gray-800">Notify me for every activity that takes place in the portal</p>
              <p className="mt-0.5 text-xs text-gray-500">
                An email and an in-app notification will be sent to you whenever your vendor adds comments, updates
                fields or uploads documents.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={state.notifyVendor}
              onChange={set("notifyVendor")}
              className="mt-1 h-4 w-4 rounded border-gray-300"
            />
            <div>
              <p className="text-sm text-gray-800">Notify my vendor when I comment or reject the documents</p>
              <p className="mt-0.5 text-xs text-gray-500">
                An email notification will be sent to your vendor whenever you add a comment or reject the documents
                they uploaded.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={state.allowUpdate}
              onChange={set("allowUpdate")}
              className="mt-1 h-4 w-4 rounded border-gray-300"
            />
            <div>
              <p className="text-sm text-gray-800">Allow vendors to update their contact details in the portal</p>
              <p className="mt-0.5 text-xs text-gray-500">
                Vendors can add or edit their shipping/billing addresses, fields and other contact details.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={state.allowUpload}
              onChange={set("allowUpload")}
              className="mt-1 h-4 w-4 rounded border-gray-300"
            />
            <div>
              <p className="text-sm text-gray-800">Allow vendors to upload documents</p>
              <p className="mt-0.5 text-xs text-gray-500">
                Vendors can upload invoices that support your purchases. Once uploaded, you can verify and convert them
                into bills in Zoho Books.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={state.allowPo}
              onChange={set("allowPo")}
              className="mt-1 h-4 w-4 rounded border-gray-300"
            />
            <div>
              <p className="text-sm text-gray-800">Allow vendors to accept/reject purchase orders</p>
              <p className="mt-0.5 text-xs text-gray-500">
                The purchase orders you create and send will be available in the portal. The vendor can review the
                orders and accept or reject them.
              </p>
            </div>
          </label>
        </div>

        <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
          <PrimaryButton className="!bg-blue-500 hover:!bg-blue-600">Save</PrimaryButton>
          <GhostButton>Cancel</GhostButton>
        </div>
      </div>
    </div>
  );
};

export default VendorPortal;