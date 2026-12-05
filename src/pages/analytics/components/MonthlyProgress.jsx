import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import ChartCard from "./ChartCard";


// Tooltip
function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    const monthNames = {
      Jan: "January",
      Feb: "February",
      Mar: "March",
      Apr: "April",
      May: "May",
      Jun: "June",
    };
    const fullMonth = monthNames[label] || label;

    return (
      <div className="rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-[#111827]/95">
        <p className="text-xs font-semibold text-slate-900 dark:text-white">
          {fullMonth}
        </p>
        <div className="mt-2 space-y-1 text-[11px] font-medium">
          {payload.map((entry) => (
            <div key={entry.name} className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-slate-500 dark:text-slate-400 capitalize">
                {entry.name}:
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {entry.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
}

export default function MonthlyProgress({ data, loading, error }) {
  const [monthsToShow, setMonthsToShow] = useState(6);
  const filteredData = data.slice(-monthsToShow);
  return (
    <ChartCard
      title="Monthly Progress"
      subtitle={`Created tasks and completions by last update over ${monthsToShow} months`}
      data={filteredData}
      onDateRangeChange={setMonthsToShow}
    >
      <div className="h-65 w-full">
        {loading ? (
          <p className="flex h-full items-center justify-center text-sm text-slate-500">Loading monthly progress...</p>
        ) : error ? (
          <p className="flex h-full items-center justify-center text-sm text-red-500">{error}</p>
        ) : filteredData.every((item) => item.created === 0 && item.completed === 0) ? (
          <p className="flex h-full items-center justify-center text-sm text-slate-500">No monthly task data available yet.</p>
        ) : (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filteredData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="#E2E8F0"
              className="dark:stroke-slate-800/60"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
              dy={8}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
              allowDecimals={false}
            />

            <Tooltip content={<CustomTooltip />} />

            {/* Created tasks (slate line, no fill) */}
            <Area
              type="monotone"
              dataKey="created"
              name="Created"
              stroke="#94A3B8"
              strokeWidth={2}
              fill="transparent"
              dot={{ r: 3, fill: "#94A3B8" }}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
            />

            {/* Completed tasks (blue curve with gradient fill) */}
            <Area
              type="monotone"
              dataKey="completed"
              name="Completed"
              stroke="#2563EB"
              strokeWidth={2.5}
              fill="url(#blueGradient)"
              dot={{ r: 3.5, fill: "#2563EB" }}
              activeDot={{ r: 6, strokeWidth: 2, stroke: "#fff" }}
            />
          </AreaChart>
        </ResponsiveContainer>
        )}
      </div>
    </ChartCard>
  );
}
