// src/admin/pages/Reports.tsx
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const visits = [
  { date: "2025-08-01", tests: 120 },
  { date: "2025-08-05", tests: 200 },
  { date: "2025-08-09", tests: 150 },
  { date: "2025-08-13", tests: 240 },
  { date: "2025-08-17", tests: 300 },
  { date: "2025-08-21", tests: 220 },
  { date: "2025-08-25", tests: 260 },
];

const topTests = [
  { name: "CBC", count: 520 },
  { name: "Lipid", count: 380 },
  { name: "HbA1c", count: 310 },
  { name: "Thyroid", count: 260 },
];

export default function Reports() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--medical-navy)]">Reports</h1>
          <p className="text-sm text-gray-500">Overview of tests and platform metrics</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="p-4 bg-white rounded-lg shadow-sm">
          <div className="text-sm text-gray-500">Total Tests (30d)</div>
          <div className="text-2xl font-bold text-[var(--medical-green)] mt-2">18,420</div>
          <div className="text-xs text-gray-400 mt-1">+8.2% vs previous month</div>
        </div>

        <div className="p-4 bg-white rounded-lg shadow-sm">
          <div className="text-sm text-gray-500">Active Patients</div>
          <div className="text-2xl font-bold text-[var(--medical-navy)] mt-2">9,120</div>
          <div className="text-xs text-gray-400 mt-1">Stable</div>
        </div>

        <div className="p-4 bg-white rounded-lg shadow-sm">
          <div className="text-sm text-gray-500">Avg Turnaround</div>
          <div className="text-2xl font-bold text-[var(--medical-coral)] mt-2">28 hrs</div>
          <div className="text-xs text-gray-400 mt-1">Targets: 24–48 hrs</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-4 bg-white rounded-lg shadow-sm">
          <h3 className="text-sm text-gray-600 mb-2">Tests over time</h3>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <LineChart data={visits}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="tests" stroke="#5565f3" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-4 bg-white rounded-lg shadow-sm">
          <h3 className="text-sm text-gray-600 mb-2">Top Requested Tests</h3>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={topTests}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" barSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
