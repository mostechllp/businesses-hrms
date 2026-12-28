// src/pages/settings/AIControlCenter.jsx
import { useState } from "react";
import { Toggle, PrimaryButton, GhostButton } from "./FormPrimitives";

const FEATURES = [
  { name: "Ask Zia", desc: "Ask Zia is a conversational assistant that helps you complete tasks using natural language input.", limit: "250/250 AI calls remaining" },
  { name: "Zia Invoice Insights", desc: "Get insightful, actionable summaries for invoices to identify high-risk customers, overdue amounts, and send bulk payment reminders instantly.", limit: "Unlimited AI calls" },
  { name: "Speech Assistant", desc: "Use voice input to ask questions or perform actions with Ask Zia, or create transactions using Co-Create.", limit: "250/250 AI calls remaining" },
  { name: "Co Create", desc: "The CoCreate AI Agent lets you create transactions that include Quotes, Sales Orders, Invoices, and Credit Notes easily using simple prompts.", limit: "500/500 AI calls remaining" },
  { name: "Writing Assistant", desc: "Create and refine written content using prompts. Improve drafts with actions such as rewriting, fixing grammar, adjusting tone, summarizing, and expanding text.", limit: "Unlimited AI calls" },
  { name: "Zia Forecasting", desc: "View AI-generated projections in reports based on historical data, with variance ranges to support planning.", limit: "Unlimited AI calls" },
  { name: "Zia Anomaly Detection", desc: "Detect unusual spikes or drops in report data and investigate deviations directly within reports.", limit: "Unlimited AI calls" },
  { name: "Zia Insights", desc: "View Zia-generated insights from your reports, highlighting trends, projections, and key patterns.", limit: "Unlimited AI calls" },
  { name: "Keyword Extraction", desc: "A field that automatically identifies relevant keywords from text input to help categorize and organize records.", limit: "Unlimited AI calls" },
  { name: "Image to Text", desc: "A field that extracts structured text, descriptions, and insights from uploaded images using AI, based on user-provided prompts.", limit: "Unlimited AI calls" },
  { name: "Sentiment Analysis", desc: "A field that analyzes text input to identify its emotional tone and returns a sentiment score such as positive, negative, or neutral.", limit: "Unlimited AI calls" },
];

const AIControlCenter = () => {
  const [tab, setTab] = useState("preferences");
  const [mcp, setMcp] = useState(false);
  const [enabled, setEnabled] = useState({});

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-6 pt-4">
        <h1 className="text-lg font-semibold text-gray-900">AI Control Center</h1>
        <div className="mt-3 flex gap-6 text-sm">
          {["preferences", "setup"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`pb-2 capitalize ${tab === t ? "border-b-2 border-blue-500 text-blue-600 font-medium" : "text-gray-500"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <p className="text-sm font-semibold text-gray-800 mb-3">Manage MCP Access</p>
          <div className="rounded-xl border border-gray-200 divide-y divide-gray-100">
            <div className="flex items-start gap-3 p-4">
              <Toggle checked={mcp} onChange={setMcp} />
              <div>
                <p className="text-sm font-medium text-gray-800">MCP Client Access</p>
                <p className="text-xs text-gray-500 mt-1">
                  Model Context Protocol (MCP) lets AI tools like Claude connect to your organization. Once enabled,
                  connected tools can view your transactions, contacts, and reports, and help you analyze business
                  performance and complete accounting tasks. You can control whether they can create, update, or
                  delete records, or disable MCP at any time.{" "}
                  <span className="text-blue-600 cursor-pointer">Learn More</span>
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <div className="flex items-start gap-3">
                <i className="fas fa-asterisk text-orange-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-800">Access your Data in Claude</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Connect once, then ask Claude in plain language to create invoices, record payments, and fetch reports.
                  </p>
                </div>
              </div>
              <button className="flex-shrink-0 rounded-lg bg-blue-100 px-3 py-2 text-xs font-medium text-blue-700 hover:bg-blue-200">
                Connect To Claude
              </button>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-500">Enable the AI features you want to use.</p>

        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-[1fr_130px_130px_180px] gap-3 bg-gray-50 px-4 py-2 text-[10px] font-semibold uppercase tracking-wide text-gray-500">
            <span>Features</span>
            <span>AI Provider</span>
            <span>Model</span>
            <span>Usage Limit (Monthly)</span>
          </div>
          <div className="divide-y divide-gray-100">
            {FEATURES.map((f) => (
              <div key={f.name} className="grid grid-cols-[1fr_130px_130px_180px] gap-3 items-center px-4 py-4">
                <div className="flex items-start gap-3">
                  <Toggle checked={!!enabled[f.name]} onChange={(v) => setEnabled((p) => ({ ...p, [f.name]: v }))} />
                  <div>
                    <p className="text-sm font-medium text-gray-800">{f.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{f.desc}</p>
                  </div>
                </div>
                <select className="rounded-lg border border-gray-200 px-2 py-1.5 text-xs text-gray-700">
                  <option>Zia</option>
                </select>
                <select className="rounded-lg border border-gray-200 px-2 py-1.5 text-xs text-gray-700">
                  <option>Internal</option>
                </select>
                <span className="text-xs text-gray-600">{f.limit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3 border-t border-gray-100 pt-4">
          <PrimaryButton>Save</PrimaryButton>
          <GhostButton>Cancel</GhostButton>
        </div>
      </div>
    </div>
  );
};

export default AIControlCenter;