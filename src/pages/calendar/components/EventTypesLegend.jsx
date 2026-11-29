import React from "react";
import { eventTypeConfig } from "../calendarService";

export default function EventTypesLegend({
  activeFilter = null,
  onSelectFilter = () => {},
}) {
  const types = Object.entries(eventTypeConfig);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 dark:border-slate-800/80 dark:bg-[#111827]">
      <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
        Event Types
      </h3>

      <div className="mt-3.5 space-y-2">
        {types.map(([key, cfg]) => {
          const isSelected = activeFilter === key;
          return (
            <div
              key={key}
              onClick={() => onSelectFilter(isSelected ? null : key)}
              className={`flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-xs font-medium cursor-pointer transition ${
                isSelected
                  ? "bg-slate-100 font-semibold dark:bg-slate-800"
                  : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              <span className={`h-2.5 w-2.5 rounded-full ${cfg.dotClass}`} />
              <span className="text-slate-700 dark:text-slate-300">
                {cfg.label}
              </span>
              {isSelected && (
                <span className="ml-auto text-[10px] text-blue-600 dark:text-blue-400 font-semibold">
                  Filtered
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
