// src/pages/settings/CustomerPortal.jsx
import { useState } from "react";
import { PrimaryButton } from "./FormPrimitives";

const Check = ({ checked, onChange, title, desc, children }) => (
  <div className="flex items-start gap-3 py-2">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="mt-1 h-4 w-4 rounded border-gray-300"
    />
    <div>
      <p className="text-sm text-gray-800">{title}</p>
      {desc && <p className="mt-0.5 text-xs text-gray-500">{desc}</p>}
      {children}
    </div>
  </div>
);

const CustomerPortal = () => {
  const [tab, setTab] = useState("preferences");
  const [state, setState] = useState({
    mfa: false,
    preventDuplicate: false,
    signup: true,
    notify: true,
    notifyEmail: true,
    notifyInApp: true,
    emailOnComment: true,
    uploadDocs: true,
    forwardDocs: true,
    bulkPayments: true,
    reviews: false,
    viewSalesOrders: false,
    creditNotes: false,
    projects: false,
  });
  const [banner, setBanner] = useState("");

  const set = (key) => (v) => setState((p) => ({ ...p, [key]: v }));

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-6 pt-4">
        <h1 className="text-base font-semibold text-gray-900">Customer Portal</h1>
        <div className="mt-3 flex gap-6 text-sm">
          {[
            ["preferences", "Preferences"],
            ["webtabs", "Web Tabs"],
            ["custom", "Custom Modules"],
          ].map(([k, label]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`pb-2 ${
                tab === k
                  ? "border-b-2 border-blue-500 font-medium text-blue-600"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab !== "preferences" ? (
        <div className="p-10 text-center text-sm text-gray-500">
          {tab === "webtabs" ? "Web Tabs settings coming soon." : "Custom Modules settings coming soon."}
        </div>
      ) : (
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
            <i className="fas fa-circle-play" /> Have you tried the Customer Portal feature?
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

          <div className="divide-y divide-gray-100">
            <Check
              checked={state.mfa}
              onChange={set("mfa")}
              title="Enable multi-factor authentication (MFA)"
              desc="Add an extra layer of security to the customer portal by enabling Multi-Factor Authentication (MFA). Once enabled, your customer will need to verify their identity with a code using an authenticator app, in addition to a password. This helps prevent unauthorized access, even if their password is compromised."
            />

            <Check
              checked={state.preventDuplicate}
              onChange={set("preventDuplicate")}
              title="Prevent duplicate payments"
              desc="Subsequent payments cannot be made for invoices with Pending payments, that is, invoice payments that were made via ACH or any other method that typically takes longer to process. Payments will be allowed again if the previous attempt fails."
            />

            <Check
              checked={state.signup}
              onChange={set("signup")}
              title="Allow customers to sign up to the Customer Portal"
              desc="Your customers and their contacts can sign up to the Customer Portal by themselves, using signup links that will be displayed to them while making invoice payments via Payment Links."
            />

            <div className="py-2">
              <Check
                checked={state.notify}
                onChange={set("notify")}
                title="Notify me about Customer Portal activity"
                desc="You will be notified about your customers' portal activity such as payments, comments or transaction approvals."
              >
                <div className="mt-2 space-y-2 rounded-lg bg-gray-50 px-4 py-3">
                  <label className="flex items-center gap-2 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      checked={state.notifyEmail}
                      onChange={(e) => set("notifyEmail")(e.target.checked)}
                    />
                    Notify via email
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      checked={state.notifyInApp}
                      onChange={(e) => set("notifyInApp")(e.target.checked)}
                    />
                    Notify via in-app notification
                    <i className="fas fa-circle-info text-[10px] text-gray-400" />
                  </label>
                </div>
              </Check>
            </div>

            <Check
              checked={state.emailOnComment}
              onChange={set("emailOnComment")}
              title="Send an email notification to customers when I comment on transactions."
              desc="Your customers will receive an email notification whenever you comment on their transactions with the Show in Portal option enabled."
            />

            <Check
              checked={state.uploadDocs}
              onChange={set("uploadDocs")}
              title="Allow customers to upload documents and edit their information in the portal"
              desc="Your customers will be able to upload documents and edit their basic details, such as their address and display name."
            />

            <Check
              checked={state.forwardDocs}
              onChange={set("forwardDocs")}
              title="Allow customers to forward documents from the portal"
              desc="Your customers can share invoices with their contact persons via email, right from the portal."
            />

            <Check
              checked={state.bulkPayments}
              onChange={set("bulkPayments")}
              title="Enable customers to make bulk payments for invoices"
              desc="Your customers can select multiple invoices and make a single payment for the selected invoices."
            />

            <Check
              checked={state.reviews}
              onChange={set("reviews")}
              title="Enable customer reviews for my service"
              desc="Your customers can rate your service and provide feedback. These reviews are not public."
            />

            <Check
              checked={state.viewSalesOrders}
              onChange={set("viewSalesOrders")}
              title="Allow customers to view Sales Orders"
              desc="This option allows your customers to view Sales Orders in the portal."
            />

            <Check
              checked={state.creditNotes}
              onChange={set("creditNotes")}
              title="Display credit notes in the portal"
              desc="Your customers will be able to view all of their credit notes, the invoices to which they were applied, and details of refunds."
            />

            <div className="py-2">
              <Check
                checked={state.projects}
                onChange={set("projects")}
                title="Allow customers to view projects and timesheets"
              >
                <div className="mt-2 rounded-lg bg-amber-50 p-4 text-xs text-amber-900">
                  <p className="mb-2">
                    Enabling this option will allow your customers to view the following project related information in
                    the Customer Portal:
                  </p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Project name and description</li>
                    <li>Logged time, billed and unbilled hours</li>
                    <li>Fixed cost of the project</li>
                    <li>Customer approvals and approve them.</li>
                  </ul>
                </div>
              </Check>
            </div>
          </div>

          {/* Support banner */}
          <div className="flex items-center justify-between gap-4 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-red-500 shadow-sm">
                <i className="fas fa-headset text-xl" />
              </span>
              <div>
                <p className="text-sm font-semibold text-gray-900">Provide instant support to customers</p>
                <p className="text-xs text-gray-500">
                  Reach your customers instantly when they're in need! Connect with Zoho SalesIQ to answer customer
                  queries through a live chat option.
                </p>
              </div>
            </div>
            <button className="flex-shrink-0 text-xs font-medium text-blue-600 hover:underline">
              Connect Now
            </button>
          </div>

          <div className="border-t border-gray-100 pt-4">
            <PrimaryButton className="!bg-blue-500 hover:!bg-blue-600">Save</PrimaryButton>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerPortal;