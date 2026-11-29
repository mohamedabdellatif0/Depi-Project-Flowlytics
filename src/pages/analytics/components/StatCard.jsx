
import React from "react";

const variantClasses = {
  blue: "bg-[#E1EDF8] border-[#DCE8F3] text-slate-900 dark:bg-blue-950/40 dark:border-blue-800 dark:text-blue-100",
  indigo: "bg-[#EAE7F6] border-[#E5E1F1] text-slate-900 dark:bg-violet-950/40 dark:border-violet-800 dark:text-violet-100",
  green: "bg-[#E7F0E9] border-[#DFEAE2] text-slate-900 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-100",
  rose: "bg-[#F4E6E9] border-[#F0DDE1] text-slate-900 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-100",
};

export default function StatCard({ title, value, variant = "blue" }) {
  return (
    <div
      className={`rounded-xl border px-5 py-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-default ${
        variantClasses[variant] || variantClasses.blue
      }`}
    >
      <h3 className="text-3xl font-bold tracking-tight tabular-nums">
        {value}
      </h3>

      <p className="mt-2 text-xs font-medium text-slate-600">
        {title}
      </p>
    </div>
  );
}
