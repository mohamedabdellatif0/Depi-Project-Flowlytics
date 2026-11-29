// Analytics.jsx
// Flowlytics Analytics & Reports dashboard page matching Image 1
import React, { useEffect, useState } from "react";
import { getAnalyticsStats } from "./analyticsService";
import StatCard from "./components/StatCard";
import MonthlyProgress from "./components/MonthlyProgress";
import TeamEfficiencyTrend from "./components/TeamEfficiencyTrend";
import TasksByCategory from "./components/TasksByCategory";
import QuickInsights from "./components/QuickInsights";
import ProductivityTrends from "./components/ProductivityTrends";

export default function Analytics() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    getAnalyticsStats().then((data) => setStats(data));
  }, []);

  return (
    <div className="space-y-6">
      {/* 4 Top Stat Cards */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:border-slate-800/80 dark:bg-[#111827]">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              variant={stat.variant}
            />
          ))}
        </div>
      </section>

      {/* Middle Row: Monthly Progress & Team Efficiency Trend */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MonthlyProgress />
        <TeamEfficiencyTrend />
      </section>

      {/* Bottom Row: Tasks by Category, Quick Insights, Productivity Trends */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <TasksByCategory />
        <QuickInsights />
        <ProductivityTrends />
      </section>
    </div>
  );
}
