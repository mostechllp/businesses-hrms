// src/pages/settings/CustomDomain.jsx
import { PrimaryButton } from "./FormPrimitives";

const CustomDomain = () => (
  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
    <div className="border-b border-gray-100 px-6 py-4">
      <h1 className="text-lg font-semibold text-gray-900">Custom Domain</h1>
    </div>

    <div className="px-6 py-5 bg-blue-50/60 border-b border-blue-100 space-y-3">
      <p className="text-sm font-semibold text-gray-900">Custom Domain Mapping</p>
      <p className="text-sm text-gray-700">
        This feature lets your customers access their Customer Portal and vendor portal with a custom domain name.
      </p>
      <p className="text-sm text-gray-700">
        For example, let's say your company's name is <b>Zylker</b> and your website's domain name is{" "}
        <b>https://www.zylker.com</b>. With domain mapping, your customers can access their Customer Portal from
        the subdomain <b>https://books.zylker.com/portal</b> instead of <b>https://books..com/portal</b>.
      </p>
      <p className="text-sm text-blue-600 cursor-pointer">
        <i className="fas fa-circle-question mr-1" /> Read more about Domain Mapping
      </p>
    </div>

    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="relative mb-4">
        <i className="fas fa-globe text-6xl text-gray-300" />
        <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white text-xs">!</span>
      </div>
      <p className="text-sm font-medium text-gray-800">You have not mapped a custom domain yet.</p>
      <div className="mt-4">
        <PrimaryButton>Map Custom Domain</PrimaryButton>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-100 px-6 py-6 text-sm">
      <div>
        <p className="text-gray-800">You can directly talk to us every</p>
        <p className="font-semibold text-gray-900">Monday to Friday 9:00 AM to 7:00 PM</p>
        <p className="mt-2 text-gray-500">Helpline:</p>
        <p className="text-gray-800 font-medium">18003093036</p>
        <p className="text-xs text-gray-400">(Toll Free)</p>
      </div>
      <div>
        <p className="flex items-center gap-2 text-blue-600 font-medium">
          <i className="fas fa-envelope" /> Email Us
        </p>
        <p className="mt-2 text-gray-600">Have questions regarding custom domains?</p>
        <p className="text-gray-600">Feel free to write to us at</p>
        <p className="text-gray-500">support@ourbooks.com and we'll be glad to assist you.</p>
      </div>
    </div>
  </div>
);

export default CustomDomain;