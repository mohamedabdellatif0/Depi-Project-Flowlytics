import { useState, useRef, useEffect } from "react";

const DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

const INITIAL_HEATMAP = [
  { time: "10.00", values: [2, 1, 4, 2, 1, 2, 1] },
  { time: "09.30", values: [1, 4, 2, 1, 3, 2, 1] },
  { time: "09.00", values: [1, 4, 4, 3, 4, 4, 4] },
  { time: "08.30", values: [2, 4, 4, 4, 4, 1, 1] },
  { time: "08.00", values: [1, 4, 4, 3, 1, 1, 1] },
];

const LEVEL_STYLES = {
  1: "bg-[#dce7f5]",
  2: "bg-[#99c0df]",
  3: "bg-[#2c75b8]",
  4: "bg-[#1b64ab]",
};

const LEVEL_LABELS = {
  1: "Low (25%)",
  2: "Moderate (50%)",
  3: "High (75%)",
  4: "Peak (100%)",
};

export default function TeamActivity({ onRemoveWidget }) {
  const [percentage, setPercentage] = useState(63);
  const [growth, setGrowth] = useState(8);
  const [heatmap, setHeatmap] = useState(INITIAL_HEATMAP);

  const [menuOpen, setMenuOpen] = useState(false);
  const [exportSubOpen, setExportSubOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);
  const [toast, setToast] = useState(null);

  const menuRef = useRef(null);

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const closeMenus = () => {
    setMenuOpen(false);
    setExportSubOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        closeMenus();
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        closeMenus();
        setDetailsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleRefreshData = () => {
    closeMenus();
    setIsRefreshing(true);
    setTimeout(() => {
      setHeatmap((prev) =>
        prev.map((row) => ({
          ...row,
          values: row.values.map((v) =>
            Math.max(1, Math.min(4, v + (Math.random() > 0.5 ? 1 : -1)))
          ),
        }))
      );
      setPercentage((prev) => (prev === 63 ? 67 : 63));
      setGrowth((prev) => (prev === 8 ? 11 : 8));
      setIsRefreshing(false);
      triggerToast("Team activity data refreshed");
    }, 600);
  };

  const downloadFile = (content, filename, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExport = (format) => {
    closeMenus();
    if (format === "csv") {
      const header = ["Time", ...DAYS].join(",");
      const rows = heatmap.map((row) => [row.time, ...row.values].join(","));
      downloadFile(
        [header, ...rows].join("\n"),
        "team-activity.csv",
        "text/csv;charset=utf-8;"
      );
      triggerToast("Exported team-activity.csv");
    } else if (format === "json") {
      downloadFile(
        JSON.stringify({ percentage, growth: `${growth}%`, days: DAYS, heatmap }, null, 2),
        "team-activity.json",
        "application/json"
      );
      triggerToast("Exported team-activity.json");
    }
  };

  const handleRemoveWidget = () => {
    closeMenus();
    if (onRemoveWidget) {
      onRemoveWidget("team-activity");
    } else {
      setIsRemoved(true);
    }
  };

  if (isRemoved) {
    return (
      <div className="flex items-center justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600">
        <span>Team Activity widget hidden.</span>
        <button
          type="button"
          onClick={() => setIsRemoved(false)}
          className="rounded-xl bg-[#dce8f7] px-3 py-1.5 font-medium text-[#1b64ab] hover:opacity-90"
        >
          Restore widget
        </button>
      </div>
    );
  }

  const menuItemClass =
    "flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[15px] text-slate-700 transition-colors hover:bg-[#dce8f7] hover:text-[#1b64ab]";

  return (
    <div className="relative flex flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Team Activity</h3>
          <p className="mt-1 text-sm text-slate-500">
            Understand your team productive and workload.
          </p>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => {
              setMenuOpen((prev) => {
                const next = !prev;
                if (!next) setExportSubOpen(false);
                return next;
              });
            }}
            aria-label="Widget actions"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-[#dce8f7] hover:text-[#1b64ab]"
          >
            <span className="text-base tracking-widest">•••</span>
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 z-30 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
            >
              <div className="px-3.5 py-2 text-xs font-medium text-slate-400">
                Widget actions
              </div>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  closeMenus();
                  setDetailsOpen(true);
                }}
                className={menuItemClass}
              >
                <span>View details</span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={handleRefreshData}
                className={menuItemClass}
              >
                <span>Refresh data</span>
              </button>

              {/* Export data + قائمة جانبية */}
              <div className="relative">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => setExportSubOpen((prev) => !prev)}
                  className={`${menuItemClass} ${
                    exportSubOpen ? "bg-[#dce8f7] text-[#1b64ab]" : ""
                  }`}
                >
                  <span>Export data</span>
                  <span className="text-xs text-slate-400">‹</span>
                </button>

                {exportSubOpen && (
                  <div
                    role="menu"
                    className="absolute top-0 right-full z-40 mr-2 w-44 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleExport("csv")}
                      className={menuItemClass}
                    >
                      <span>Export CSV</span>
                      <span className="text-xs text-slate-400">.csv</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleExport("json")}
                      className={menuItemClass}
                    >
                      <span>Export JSON</span>
                      <span className="text-xs text-slate-400">.json</span>
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                role="menuitem"
                onClick={handleRemoveWidget}
                className={menuItemClass}
              >
                <span>Remove widget</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {(isRefreshing || toast) && (
        <div className="mt-3 flex items-center justify-between rounded-xl bg-[#dce8f7]/70 px-3 py-2 text-xs font-medium text-[#1b64ab]">
          <span>{isRefreshing ? "Refreshing workload data..." : toast}</span>
          {isRefreshing && (
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#1b64ab]/30 border-t-[#1b64ab]" />
          )}
        </div>
      )}

      <div className="mt-4 flex items-center gap-3">
        <span className="text-3xl font-bold text-slate-900">{percentage}%</span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
          ↗ {growth}%
        </span>
        <span className="text-sm text-slate-500">vs last week</span>
      </div>

      {/* Heatmap: بتتمدد وتملا باقي ارتفاع الكارت */}
      <div
        className={`mt-5 flex flex-1 flex-col transition-opacity ${
          isRefreshing ? "opacity-50" : "opacity-100"
        }`}
      >
        <div className="flex flex-1 flex-col gap-2.5">
          {heatmap.map((row) => (
            <div key={row.time} className="flex flex-1 gap-3">
              <span className="flex w-11 shrink-0 items-center text-xs font-medium text-slate-500">
                {row.time}
              </span>
              <div className="grid flex-1 grid-cols-7 gap-2">
                {row.values.map((level, idx) => (
                  <div
                    key={`${row.time}-${DAYS[idx]}`}
                    title={`${DAYS[idx]} at ${row.time}: ${LEVEL_LABELS[level]}`}
                    className={`min-h-9 rounded-lg transition-transform hover:scale-[1.03] ${LEVEL_STYLES[level]}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center gap-3">
          <span className="w-11 shrink-0" />
          <div className="grid flex-1 grid-cols-7 gap-2 text-center text-xs font-medium text-slate-500">
            {DAYS.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
        </div>
      </div>

      {detailsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setDetailsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="text-base font-semibold text-slate-900">
                  Team Workload Details
                </h4>
                <p className="text-xs text-slate-500">
                  Weekly productivity: {percentage}% (+{growth}% vs last week)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                className="rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-[#dce8f7] hover:text-[#1b64ab]"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-sm text-slate-700">
              <div className="flex justify-between rounded-xl bg-slate-50 p-3">
                <span>Peak Activity Hours</span>
                <span className="font-semibold text-slate-900">08.30 – 09.00</span>
              </div>
              <div className="flex justify-between rounded-xl bg-slate-50 p-3">
                <span>Most Productive Days</span>
                <span className="font-semibold text-slate-900">Sun, Mon, Tue</span>
              </div>
              <div className="flex justify-between rounded-xl bg-slate-50 p-3">
                <span>Lightest Workload Day</span>
                <span className="font-semibold text-slate-900">Saturday</span>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                className="rounded-xl bg-[#1b64ab] px-4 py-2 text-sm font-medium text-white hover:opacity-95"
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