import React, { useEffect, useState } from "react";
import { Trophy, AlertTriangle, TrendingUp, AlertCircle } from "lucide-react";
import { getQuickInsights } from "../analyticsService";

const iconMap = {
  trophy: Trophy,
  warning: AlertTriangle,
  trend: TrendingUp,
  target: AlertCircle,
};

export default function QuickInsights() {
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    getQuickInsights().then((res) => setInsights(res));
  }, []);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 dark:border-slate-800/80 dark:bg-[#111827] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)] flex flex-col justify-between">
      {/* Title */}
      <div>
        <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
          Quick Insights
        </h3>
      </div>

      {/* Insights List */}
      <div className="mt-4 space-y-3.5">
        {insights.map((item) => {
          const Icon = iconMap[item.type] || Trophy;
          return (
            <div
              key={item.id}
              className="group flex items-start gap-3 rounded-xl p-2 transition hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-default"
            >
              {/* Circular icon container */}
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${item.bgColor} ${item.iconColor} transition-transform group-hover:scale-105`}
              >
                <Icon size={18} />
              </div>

              {/* Text */}
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
