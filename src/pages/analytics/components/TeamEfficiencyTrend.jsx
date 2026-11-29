import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import ChartCard from "./ChartCard";
import { getEfficiencyTrend } from "../analyticsService";



// Mac-styled Tooltip for Efficiency Trend matching Image 1
function EfficiencyTooltip({ active, payload, label }) {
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
    const value = payload[0].value;
      

   

    return (
      <div className="rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-[#111827]/95">
        <p className="text-xs font-semibold text-slate-900 dark:text-white">
          {fullMonth}
        </p>
        <div className="mt-2 flex items-center gap-2 text-[11px] font-medium">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          <span className="text-slate-500 dark:text-slate-400">Efficiency:</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            {value}
          </span>
        </div>
      </div>
    );
  }
  return null;
}

export default function TeamEfficiencyTrend() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getEfficiencyTrend().then((res) => setData(res));
  }, []);

  
 const maxValue = Math.max(...data.map((entry) => entry.value))
  return (
    <ChartCard
      title="Team Efficiency Trend"
      subtitle="Overall efficiency percentage over time"
      data={data}
    >
      <div className="h-65 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
              domain={[0, 120]}
              ticks={[0, 30, 60, 90, 120]}
            />

            <Tooltip content={<EfficiencyTooltip />} cursor={{ fill: "rgba(148, 163, 184, 0.08)" }} />

            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={44}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.value === maxValue ? "#2563EB" : "#E2E8F0"}
                  className={entry.highlight ? "filter drop-shadow-sm" : "dark:fill-slate-800"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
