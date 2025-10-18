// src/admin/pages/Settings.tsx
import React, { useState } from "react";

export default function Settings() {
  const [siteTitle, setSiteTitle] = useState("Aarogya 24/7");
  const [nablMode, setNablMode] = useState(true);
  const [maintenance, setMaintenance] = useState(false);
  const [apiKey, setApiKey] = useState("sk_live_****************");

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[var(--medical-navy)] mb-2">Settings</h1>
      <p className="text-sm text-gray-500 mb-6">Configure site preferences and integrations</p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="font-medium mb-3">General</h3>
          <label className="block text-sm text-gray-600 mb-2">Site Title</label>
          <input
            value={siteTitle}
            onChange={(e) => setSiteTitle(e.target.value)}
            className="w-full px-3 py-2 border rounded-md mb-4"
          />

          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-sm font-medium">NABL Mode</div>
              <div className="text-xs text-gray-500">Enable additional QA checks</div>
            </div>
            <label className="inline-flex items-center gap-3">
              <input type="checkbox" checked={nablMode} onChange={(e) => setNablMode(e.target.checked)} />
              <span className="text-sm text-gray-600">Enabled</span>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">Maintenance Mode</div>
              <div className="text-xs text-gray-500">If enabled, the site shows maintenance banner</div>
            </div>
            <label className="inline-flex items-center gap-3">
              <input type="checkbox" checked={maintenance} onChange={(e) => setMaintenance(e.target.checked)} />
              <span className="text-sm text-gray-600">{maintenance ? "On" : "Off"}</span>
            </label>
          </div>

          <div className="mt-6">
            <button className="px-4 py-2 rounded bg-[var(--medical-green)] text-white">Save Changes</button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="font-medium mb-3">Integrations & API</h3>

          <label className="block text-sm text-gray-600 mb-2">API Key</label>
          <div className="flex gap-2 items-center">
            <input
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="flex-1 px-3 py-2 border rounded-md"
            />
            <button
              className="px-3 py-2 rounded border"
              onClick={() => {
                navigator.clipboard?.writeText(apiKey);
                alert("API key copied (demo)");
              }}
            >
              Copy
            </button>
          </div>

          <div className="mt-6">
            <h4 className="text-sm text-gray-600 mb-2">Data Retention</h4>
            <select className="w-full px-3 py-2 border rounded-md">
              <option>Keep data indefinitely</option>
              <option>Delete after 1 year</option>
              <option>Delete after 3 years</option>
            </select>

            <div className="mt-6 text-xs text-gray-500">
              Changes here will affect how the system stores and exposes patient/test information.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
