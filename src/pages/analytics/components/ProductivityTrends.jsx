import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

// Mac-styled Tooltip for Productivity Donut
function ProductivityTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-[#111827]/95">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: data.color }}
          />
          <span>{data.day}:</span>
          <span className="text-blue-600 dark:text-blue-400">{data.value}%</span>
        </div>
      </div>
    );
  }
  return null;
}

export default function ProductivityTrends({ data, loading, error }) {
  const hasData = data.length > 0

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 dark:border-slate-800/80 dark:bg-[#111827] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)] flex flex-col justify-between">
      {/* Title */}
      <div>
        <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
          Productivity Trends
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Completed tasks grouped by last update day
        </p>
      </div>

      {/* Donut Chart */}
      <div className="relative h-56 w-full flex items-center justify-center">
        {loading ? (
          <p className="text-sm text-slate-500">Loading productivity...</p>
        ) : error ? (
          <p className="text-sm text-red-500">{error}</p>
        ) : !hasData ? (
          <p className="text-center text-sm text-slate-500">No completed task date data available yet.</p>
        ) : (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<ProductivityTooltip />} />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`donut-cell-${index}`}
                  fill={entry.color}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                  className="transition-transform duration-200 hover:scale-105 cursor-pointer dark:stroke-slate-900"
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        )}
        {/* Center label */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          {hasData ? data.reduce((sum, item) => sum + item.count, 0) : '—'}
          </span>
          <span className="text-[10px] font-medium text-slate-400">
            Completed
          </span>
        </div>
      </div>

      {/* Legend below */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
        {hasData && data.map((item) => (
          <div key={item.day} className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span>
              {item.day}: <strong className="text-slate-800 dark:text-slate-200">{item.value}%</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
