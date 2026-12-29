// src/admin/components/accounts/customers/CustomerQuickDrawer.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCustomerById,
  fetchContactPersons,
} from "../../../store/slices/accounts/customersSlice";
import {
  X,
  Loader2,
  Mail,
  Phone,
  Smartphone,
} from "lucide-react";

const getCurrencySymbol = (currencyString) => {
  if (!currencyString) return "";
  const c = String(currencyString).toUpperCase();
  if (c.includes("INR")) return "₹";
  if (c.includes("USD")) return "$";
  if (c.includes("EUR")) return "€";
  if (c.includes("GBP")) return "£";
  if (c.includes("AED")) return "AED ";
  if (c.includes("SAR")) return "﷼";
  return c + " ";
};

const getVal = (obj, camel, snake) => {
  if (!obj) return null;
  return obj[camel] !== undefined ? obj[camel] : obj[snake];
};

export default function CustomerQuickDrawer({ isOpen, onClose, customerId }) {
  const dispatch = useDispatch();
  const {
    selectedCustomer,
    contactPersons = {},
    selectedCustomerLoading,
    customers = [],
  } = useSelector((s) => s.accountCustomers || {});

  // Keep mounted during exit animation
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      // next frame → trigger slide-in
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    } else {
      setVisible(false);
      const t = setTimeout(() => setShouldRender(false), 300);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Fallback to cached list customer immediately so header renders right away
  const fallbackCustomer = customers.find(
    (c) => String(c.id) === String(customerId),
  );

  const customer =
    selectedCustomer && String(selectedCustomer.id) === String(customerId)
      ? selectedCustomer
      : fallbackCustomer;

  const cpList = contactPersons?.[customerId] || customer?.contact_persons || [];

  useEffect(() => {
    if (!isOpen || !customerId) return;
    dispatch(fetchCustomerById(customerId));
    if (!contactPersons?.[customerId]) {
      dispatch(fetchContactPersons(customerId));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, customerId, dispatch]);

  if (!shouldRender) return null;

  const currency =
    getVal(customer, "baseCurrency", "base_currency") || "INR";
  const symbol = getCurrencySymbol(currency);
  const outstanding = Number(
    getVal(customer, "openingBalance", "opening_balance") || 0,
  ).toFixed(2);
  const unusedCredits = Number(
    getVal(customer, "unusedCredits", "unused_credits") || 0,
  ).toFixed(2);
  const displayName =
    getVal(customer, "displayName", "display_name") ||
    getVal(customer, "companyName", "company_name") ||
    "Customer";
  const billing = {
    attention: getVal(customer, "billingAttention", "billing_attention"),
    street1: getVal(customer, "billingStreet1", "billing_street1"),
    street2: getVal(customer, "billingStreet2", "billing_street2"),
    city: getVal(customer, "billingCity", "billing_city"),
    state: getVal(customer, "billingState", "billing_state"),
    country: getVal(customer, "billingCountry", "billing_country"),
    pinCode: getVal(customer, "billingPinCode", "billing_pin_code"),
    phone: getVal(customer, "billingPhone", "billing_phone"),
  };
  const shipping = {
    attention: getVal(customer, "shippingAttention", "shipping_attention"),
    street1: getVal(customer, "shippingStreet1", "shipping_street1"),
    street2: getVal(customer, "shippingStreet2", "shipping_street2"),
    city: getVal(customer, "shippingCity", "shipping_city"),
    state: getVal(customer, "shippingState", "shipping_state"),
    country: getVal(customer, "shippingCountry", "shipping_country"),
    pinCode: getVal(customer, "shippingPinCode", "shipping_pin_code"),
    phone: getVal(customer, "shippingPhone", "shipping_phone"),
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-gray-900/30 backdrop-blur-[1px] z-40 transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] md:w-[430px] bg-white dark:bg-gray-900 shadow-2xl z-50 flex flex-col border-l border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-out will-change-transform ${
          visible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 flex items-center justify-center font-semibold text-sm shrink-0">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-gray-400 leading-tight">Customer</p>
              <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">
                {displayName}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 p-4 space-y-4">
          {selectedCustomerLoading && !customer ? (
            <div className="flex flex-col items-center justify-center py-16 text-gray-500 gap-2">
              <Loader2 size={22} className="animate-spin text-green-500" />
              <span className="text-xs">Loading customer…</span>
            </div>
          ) : (
            <>
              {/* Receivables Summary Card */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-gray-700">
                  <div className="p-4 text-center">
                    <div className="text-amber-500 text-xs font-medium mb-1">
                      ⚠ Outstanding Receivables
                    </div>
                    <div className="text-base font-bold text-gray-800 dark:text-gray-100 tabular-nums">
                      {symbol}
                      {outstanding}
                    </div>
                  </div>
                  <div className="p-4 text-center">
                    <div className="text-green-600 text-xs font-medium mb-1">
                      ✓ Unused Credits
                    </div>
                    <div className="text-base font-bold text-gray-800 dark:text-gray-100 tabular-nums">
                      {symbol}
                      {unusedCredits}
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                <h3 className="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Contact Details
                </h3>
                <div className="grid grid-cols-2 gap-y-2.5 text-xs">
                  <span className="text-gray-500">Customer Type</span>
                  <span className="text-gray-800 dark:text-gray-200 font-medium">
                    {getVal(customer, "customerType", "customer_type") || "—"}
                  </span>
                  <span className="text-gray-500">Currency</span>
                  <span className="text-gray-800 dark:text-gray-200 font-medium">
                    {currency || "—"}
                  </span>
                  <span className="text-gray-500">Payment Terms</span>
                  <span className="text-gray-800 dark:text-gray-200 font-medium">
                    {getVal(customer, "paymentTerms", "payment_terms") || "—"}
                  </span>
                  <span className="text-gray-500">Portal Status</span>
                  <span className="font-medium">
                    {getVal(customer, "portalAccess", "portal_access") ? (
                      <span className="text-green-600">Enabled</span>
                    ) : (
                      <span className="text-red-500">Disabled</span>
                    )}
                  </span>
                  <span className="text-gray-500">Source</span>
                  <span className="text-gray-800 dark:text-gray-200 font-medium capitalize">
                    {customer?.source || "—"}
                  </span>
                </div>

                {(customer?.email ||
                  getVal(customer, "workPhone", "work_phone") ||
                  customer?.mobile) && (
                  <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 space-y-1.5 text-xs">
                    {customer?.email && (
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                        <Mail size={12} className="text-gray-400 shrink-0" />
                        <span className="truncate">{customer.email}</span>
                      </div>
                    )}
                    {getVal(customer, "workPhone", "work_phone") && (
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                        <Phone size={12} className="text-gray-400 shrink-0" />
                        <span>
                          {getVal(customer, "workPhone", "work_phone")}
                        </span>
                      </div>
                    )}
                    {customer?.mobile && (
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                        <Smartphone
                          size={12}
                          className="text-gray-400 shrink-0"
                        />
                        <span>{customer.mobile}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Contact Persons */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                <div className="px-4 py-3 flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-gray-700 dark:text-gray-200">
                    Contact Persons{" "}
                    <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300">
                      {cpList.length}
                    </span>
                  </h3>
                </div>
                {cpList.length > 0 && (
                  <div className="border-t border-gray-100 dark:border-gray-700 divide-y divide-gray-100 dark:divide-gray-700">
                    {cpList.map((cp) => (
                      <div key={cp.id} className="px-4 py-3 text-xs">
                        <p className="font-semibold text-gray-800 dark:text-gray-100">
                          {cp.salutation} {cp.first_name || cp.firstName}{" "}
                          {cp.last_name || cp.lastName}
                        </p>
                        {cp.email && (
                          <p className="text-gray-500 mt-0.5 truncate">
                            {cp.email}
                          </p>
                        )}
                        {cp.mobile && (
                          <p className="text-gray-500 mt-0.5">{cp.mobile}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Address (Billing & Shipping) */}
              {(billing.street1 ||
                billing.city ||
                billing.country ||
                shipping.street1 ||
                shipping.city ||
                shipping.country) && (
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 space-y-4">
                  <h3 className="text-xs font-semibold text-gray-700 dark:text-gray-200">
                    Address
                  </h3>
                  {[
                    { label: "Billing Address", addr: billing },
                    { label: "Shipping Address", addr: shipping },
                  ].map(({ label, addr }) =>
                    addr.street1 || addr.city || addr.country ? (
                      <div key={label} className="text-xs">
                        <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">
                          {label}
                        </p>
                        <div className="text-gray-600 dark:text-gray-400 leading-relaxed">
                          {addr.attention && (
                            <p className="font-medium text-gray-800 dark:text-gray-200">
                              {addr.attention}
                            </p>
                          )}
                          {addr.street1 && <p>{addr.street1}</p>}
                          {addr.street2 && <p>{addr.street2}</p>}
                          <p>
                            {[addr.city, addr.state, addr.country]
                              .filter(Boolean)
                              .join(", ")}
                          </p>
                          {addr.pinCode && <p>{addr.pinCode}</p>}
                          {addr.phone && <p>Phone: {addr.phone}</p>}
                        </div>
                      </div>
                    ) : null,
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </aside>
    </>
  );
}