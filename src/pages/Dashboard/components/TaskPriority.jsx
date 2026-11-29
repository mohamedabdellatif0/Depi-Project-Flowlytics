import { useState, useRef, useEffect } from "react";

const DATE_RANGES = {
  "7d": {
    label: "Last 7 Days",
    items: [
      { key: "high", label: "High Priority", count: 14, color: "#ef4444" },
      { key: "medium", label: "Medium Priority", count: 9, color: "#f59e0b" },
      { key: "low", label: "Low Priority", count: 6, color: "#3b82f6" },
    ],
  },
  "30d": {
    label: "Last 30 Days",
    items: [
      { key: "high", label: "High Priority", count: 40, color: "#ef4444" },
      { key: "medium", label: "Medium Priority", count: 26, color: "#f59e0b" },
      { key: "low", label: "Low Priority", count: 18, color: "#3b82f6" },
    ],
  },
  "90d": {
    label: "Last 90 Days",
    items: [
      { key: "high", label: "High Priority", count: 95, color: "#ef4444" },
      { key: "medium", label: "Medium Priority", count: 61, color: "#f59e0b" },
      { key: "low", label: "Low Priority", count: 42, color: "#3b82f6" },
    ],
  },
  "this-month": {
    label: "This Month",
    items: [
      { key: "high", label: "High Priority", count: 32, color: "#ef4444" },
      { key: "medium", label: "Medium Priority", count: 21, color: "#f59e0b" },
      { key: "low", label: "Low Priority", count: 15, color: "#3b82f6" },
    ],
  },
};

function DonutChart({ items, total }) {
  const size = 186;
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;

  return (
    <div className="relative flex items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-label="Task Priority Distribution Donut Chart"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#f1f5f9"
          strokeWidth={strokeWidth}
        />

        {items.map((item) => {
          const percent = total > 0 ? item.count / total : 0;
          const dashLength = percent * circumference;
          const dashOffset = -cumulativePercent * circumference;
          cumulativePercent += percent;

          return (
            <circle
              key={item.key}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={item.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${dashLength} ${circumference}`}
              strokeDashoffset={dashOffset}
              className="transition-all duration-500 ease-out"
            />
          );
        })}
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-bold text-slate-900">{total}</span>
        <span className="text-xs font-medium text-slate-500">Total Tasks</span>
      </div>
    </div>
  );
}

export default function TaskPriority({ onNavigateToTasks }) {
  const [rangeKey, setRangeKey] = useState("30d");
  const [menuOpen, setMenuOpen] = useState(false);
  const [subMenu, setSubMenu] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toast, setToast] = useState(null);

  const menuRef = useRef(null);

  const currentRange = DATE_RANGES[rangeKey];
  const items = currentRange.items;
  const totalTasks = items.reduce((acc, item) => acc + item.count, 0);

  const triggerToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast(null);
    }, 2600);
  };

  const closeAllMenus = () => {
    setMenuOpen(false);
    setSubMenu(null);
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        closeAllMenus();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeAllMenus();
        setDetailsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelectDateRange = (nextKey) => {
    setRangeKey(nextKey);
    closeAllMenus();
    triggerToast(`Date range updated to ${DATE_RANGES[nextKey].label}`);
  };

  const downloadFile = (content, fileName, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportFormat = (format) => {
    closeAllMenus();

    if (format === "csv") {
      const rows = [
        ["Priority", "Count", "Percentage", "Date Range"],
        ...items.map((item) => {
          const pct =
            totalTasks > 0 ? ((item.count / totalTasks) * 100).toFixed(1) : "0.0";
          return [item.label, item.count, `${pct}%`, currentRange.label];
        }),
      ];
      const csvString = rows.map((row) => row.join(",")).join("\n");
      downloadFile(csvString, `task-priority-${rangeKey}.csv`, "text/csv;charset=utf-8;");
      triggerToast("Exported as CSV");
      return;
    }

    if (format === "json") {
      const payload = {
        widget: "Task Priority",
        dateRange: currentRange.label,
        totalTasks,
        distribution: items.map(({ key, label, count }) => ({
          key,
          label,
          count,
          percentage:
            totalTasks > 0 ? Number(((count / totalTasks) * 100).toFixed(1)) : 0,
        })),
      };
      downloadFile(
        JSON.stringify(payload, null, 2),
        `task-priority-${rangeKey}.json`,
        "application/json"
      );
      triggerToast("Exported as JSON");
      return;
    }

    if (format === "summary") {
      const lines = [
        `Task Priority Summary (${currentRange.label})`,
        `Total Tasks: ${totalTasks}`,
        ...items.map((i) => `- ${i.label}: ${i.count}`),
      ].join("\n");
      downloadFile(lines, `task-priority-${rangeKey}.txt`, "text/plain;charset=utf-8;");
      triggerToast("Exported summary report");
    }
  };

  const handleRefresh = () => {
    closeAllMenus();
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      triggerToast("Task priority data refreshed");
    }, 650);
  };

  const menuItemClass =
    "flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-normal text-slate-700 transition-colors hover:bg-[#e8f1fb] hover:text-[#1d6fd6]";

  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Task Priority</h3>
          <p className="text-sm text-slate-500">
            Distribution by priority level • {currentRange.label}
          </p>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => {
              setMenuOpen((prev) => {
                const next = !prev;
                if (!next) setSubMenu(null);
                return next;
              });
            }}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label="More options"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-[#e8f1fb] hover:text-[#1d6fd6]"
          >
            <span className="text-base leading-none tracking-widest">•••</span>
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 z-30 mt-2 w-52 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl"
            >

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  closeAllMenus();
                  setDetailsOpen(true);
                }}
                className={menuItemClass}
              >
                <span>View Details</span>
              </button>

              <div className="relative">
                <button
                  type="button"
                  role="menuitem"
                  aria-expanded={subMenu === "range"}
                  onClick={() =>
                    setSubMenu((prev) => (prev === "range" ? null : "range"))
                  }
                  className={`${menuItemClass} ${
                    subMenu === "range" ? "bg-[#e8f1fb] text-[#1d6fd6]" : ""
                  }`}
                >
                  <span>Change Date Range</span>
                  <span className="text-xs text-slate-400">‹</span>
                </button>

                {subMenu === "range" && (
                  <div
                    role="menu"
                    className="absolute top-0 right-full z-40 mr-2 w-44 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl"
                  >
                    {Object.entries(DATE_RANGES).map(([key, cfg]) => {
                      const isActive = key === rangeKey;
                      return (
                        <button
                          key={key}
                          type="button"
                          role="menuitemradio"
                          aria-checked={isActive}
                          onClick={() => handleSelectDateRange(key)}
                          className={`${menuItemClass} ${
                            isActive ? "bg-[#e8f1fb]/70 font-medium text-[#1d6fd6]" : ""
                          }`}
                        >
                          <span>{cfg.label}</span>
                          {isActive && <span className="text-xs font-semibold">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>


              <div className="relative">
                <button
                  type="button"
                  role="menuitem"
                  aria-expanded={subMenu === "export"}
                  onClick={() =>
                    setSubMenu((prev) => (prev === "export" ? null : "export"))
                  }
                  className={`${menuItemClass} ${
                    subMenu === "export" ? "bg-[#e8f1fb] text-[#1d6fd6]" : ""
                  }`}
                >
                  <span>Export</span>
                  <span className="text-xs text-slate-400">‹</span>
                </button>

                {subMenu === "export" && (
                  <div
                    role="menu"
                    className="absolute top-0 right-full z-40 mr-2 w-48 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleExportFormat("csv")}
                      className={menuItemClass}
                    >
                      <span>Export as CSV</span>
                      <span className="text-xs text-slate-400">.csv</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleExportFormat("json")}
                      className={menuItemClass}
                    >
                      <span>Export as JSON</span>
                      <span className="text-xs text-slate-400">.json</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleExportFormat("summary")}
                      className={menuItemClass}
                    >
                      <span>Summary Report</span>
                      <span className="text-xs text-slate-400">.txt</span>
                    </button>
                  </div>
                )}
              </div>

             /* Refresh */
              <button
                type="button"
                role="menuitem"
                onClick={handleRefresh}
                className={menuItemClass}
              >
                <span>Refresh</span>
              </button>
            </div>
          )}
        </div>
      </div>


      {(isRefreshing || toast) && (
        <div className="mt-3 flex items-center justify-between rounded-xl border border-[#1d6fd6]/20 bg-[#e8f1fb]/60 px-3 py-2 text-xs text-[#1d6fd6]">
          <span>{isRefreshing ? "Refreshing priority data..." : toast}</span>
          {isRefreshing && (
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#1d6fd6]/30 border-t-[#1d6fd6]" />
          )}
        </div>
      )}

  
      <div
        className={`my-6 flex justify-center transition-opacity ${
          isRefreshing ? "opacity-50" : "opacity-100"
        }`}
      >
        <DonutChart items={items} total={totalTasks} />
      </div>

      
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.key} className="flex items-center gap-2 text-sm">
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-slate-600">{item.label}:</span>
            <span className="font-semibold text-slate-900">{item.count}</span>
          </div>
        ))}
      </div>


      {detailsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
          onClick={() => setDetailsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="text-base font-semibold text-slate-900">
                  Task Priority Breakdown
                </h4>
                <p className="text-xs text-slate-500">{currentRange.label}</p>
              </div>
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                className="rounded-lg px-2 py-1 text-sm text-slate-500 transition-colors hover:bg-[#e8f1fb] hover:text-[#1d6fd6]"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {items.map((item) => {
                const pct =
                  totalTasks > 0 ? Math.round((item.count / totalTasks) * 100) : 0;

                return (
                  <div
                    key={item.key}
                    className="rounded-xl border border-slate-100 bg-slate-50/60 p-3"
                  >
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 font-medium text-slate-800">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.label}
                      </div>
                      <span className="font-semibold text-slate-900">
                        {item.count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-end gap-2">
  {onNavigateToTasks && (
    <button
      type="button"
      onClick={() => {
        setDetailsOpen(false);
        onNavigateToTasks();
      }}
      className="rounded-xl bg-[#1d6fd6] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1558b0]"
    >
      Open Tasks Page
    </button>
  )}
  <button
  type="button"
  onClick={() => setDetailsOpen(false)}
  className="rounded-2xl bg-[#1b64ab] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#15528c]"
>
  Close
</button>
</div>
          </div>
        </div>
      )}
    </div>
  );
}