import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import ChartCard from "./ChartCard";
import { getTasksByCategory } from "../analyticsService";


function CategoryTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-[#111827]/95">
        <p className="text-xs font-semibold text-slate-900 dark:text-white">
          {data.category}
        </p>
        <div className="mt-1 flex items-center gap-2 text-[11px] font-medium">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          <span className="text-slate-500 dark:text-slate-400">Tasks:</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            {data.count}
          </span>
        </div>
      </div>
    );
  }
  return null;
}

export default function TasksByCategory() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getTasksByCategory().then((res) => setData(res));
  }, []);

  const maxValue = Math.max(...data.map((entry) => entry.count))

  return (
    <ChartCard
      title="Tasks by Category"
      subtitle="Distribution across different work categories"
      data={data}
    >
      <div className="h-65 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 20, left: 15, bottom: 5 }}
          >
            <XAxis
              type="number"
              domain={[0, 60]}
              ticks={[0, 15, 30, 45, 60]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 11 }}
            />
            <YAxis
              type="category"
              dataKey="category"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 12 }}
              width={90}
            />
            <Tooltip content={<CategoryTooltip />} cursor={{ fill: "rgba(148, 163, 184, 0.08)" }} />
            <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={16}>
              {data.map((entry, index) => (
                <Cell
                  key={`category-cell-${index}`}
                  fill={entry.count === maxValue ? "#2563EB" : "#E2E8F0"}
                  className={entry.count === maxValue ? "filter drop-shadow-sm" : "dark:fill-slate-800"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
