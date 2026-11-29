import { useState, useRef, useEffect } from "react";

const TIME_RANGES = {
  "30d": {
    label: "Last 30 Days",
    statuses: [
      {
        key: "in-progress",
        label: "In Progress",
        percent: 67,
        dotColor: "#1d6fd6",
        lineColor: "#1d6fd6",
        boxClass: "bg-slate-200/75",
      },
      {
        key: "completed",
        label: "Completed",
        percent: 24,
        dotColor: "#059669",
        lineColor: "#059669",
        boxClass: "bg-emerald-100/70",
      },
      {
        key: "overdue",
        label: "Overdue",
        percent: 9,
        dotColor: "#9a3412",
        lineColor: "#9a3412",
        boxClass: "bg-amber-100/70",
      },
    ],
  },
  "7d": {
    label: "Last 7 Days",
    statuses: [
      {
        key: "in-progress",
        label: "In Progress",
        percent: 61,
        dotColor: "#1d6fd6",
        lineColor: "#1d6fd6",
        boxClass: "bg-slate-200/75",
      },
      {
        key: "completed",
        label: "Completed",
        percent: 31,
        dotColor: "#059669",
        lineColor: "#059669",
        boxClass: "bg-emerald-100/70",
      },
      {
        key: "overdue",
        label: "Overdue",
        percent: 8,
        dotColor: "#9a3412",
        lineColor: "#9a3412",
        boxClass: "bg-amber-100/70",
      },
    ],
  },
  "90d": {
    label: "Last 90 Days",
    statuses: [
      {
        key: "in-progress",
        label: "In Progress",
        percent: 54,
        dotColor: "#1d6fd6",
        lineColor: "#1d6fd6",
        boxClass: "bg-slate-200/75",
      },
      {
        key: "completed",
        label: "Completed",
        percent: 38,
        dotColor: "#059669",
        lineColor: "#059669",
        boxClass: "bg-emerald-100/70",
      },
      {
        key: "overdue",
        label: "Overdue",
        percent: 8,
        dotColor: "#9a3412",
        lineColor: "#9a3412",
        boxClass: "bg-amber-100/70",
      },
    ],
  },
};

export default function TaskStatus() {
  const [rangeKey, setRangeKey] = useState("30d");
  const [menuOpen, setMenuOpen] = useState(false);
  const [subMenu, setSubMenu] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toast, setToast] = useState(null);

  const menuRef = useRef(null);

  const currentRange = TIME_RANGES[rangeKey];
  const statuses = currentRange.statuses;

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const closeAllMenus = () => {
    setMenuOpen(false);
    setSubMenu(null);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        closeAllMenus();
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        closeAllMenus();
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

  const handleSelectTimeRange = (nextKey) => {
    setRangeKey(nextKey);
    closeAllMenus();
    triggerToast(`Time range changed to ${TIME_RANGES[nextKey].label}`);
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

  const handleDownload = (format) => {
    closeAllMenus();
    if (format === "csv") {
      const rows = [
        ["Status", "Percentage", "Time Range"],
        ...statuses.map((s) => [s.label, `${s.percent}%`, currentRange.label]),
      ];
      downloadFile(
        rows.map((r) => r.join(",")).join("\n"),
        `task-status-${rangeKey}.csv`,
        "text/csv;charset=utf-8;"
      );
      triggerToast("Downloaded task-status.csv");
    } else if (format === "json") {
      downloadFile(
        JSON.stringify(
          { timeRange: currentRange.label, distribution: statuses },
          null,
          2
        ),
        `task-status-${rangeKey}.json`,
        "application/json"
      );
      triggerToast("Downloaded task-status.json");
    }
  };

  const handleRefresh = () => {
    closeAllMenus();
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      triggerToast("Task status data refreshed");
    }, 600);
  };

  const menuItemClass =
    "flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-[15px] text-slate-700 transition-colors hover:bg-[#dce8f7] hover:text-[#1b64ab]";

  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-bold text-slate-900">Task Status Distribution</h3>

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
            aria-label="Task status options"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-[#dce8f7] hover:text-[#1b64ab]"
          >
            <span className="text-base tracking-widest">•••</span>
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 z-30 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
            >
              /* View Details */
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
                  onClick={() =>
                    setSubMenu((prev) => (prev === "range" ? null : "range"))
                  }
                  className={`${menuItemClass} ${
                    subMenu === "range" ? "bg-[#dce8f7] text-[#1b64ab]" : ""
                  }`}
                >
                  <span>Change Time Range</span>
                  <span className="text-xs text-slate-400">‹</span>
                </button>

                {subMenu === "range" && (
                  <div
                    role="menu"
                    className="absolute top-0 right-full z-40 mr-2 w-44 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl"
                  >
                    {Object.entries(TIME_RANGES).map(([key, cfg]) => {
                      const active = key === rangeKey;
                      return (
                        <button
                          key={key}
                          type="button"
                          role="menuitemradio"
                          aria-checked={active}
                          onClick={() => handleSelectTimeRange(key)}
                          className={`${menuItemClass} ${
                            active ? "bg-[#dce8f7]/70 font-medium text-[#1b64ab]" : ""
                          }`}
                        >
                          <span>{cfg.label}</span>
                          {active && <span className="text-xs font-semibold">✓</span>}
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
                  onClick={() =>
                    setSubMenu((prev) => (prev === "download" ? null : "download"))
                  }
                  className={`${menuItemClass} ${
                    subMenu === "download" ? "bg-[#dce8f7] text-[#1b64ab]" : ""
                  }`}
                >
                  <span>Download</span>
                  <span className="text-xs text-slate-400">‹</span>
                </button>

                {subMenu === "download" && (
                  <div
                    role="menu"
                    className="absolute top-0 right-full z-40 mr-2 w-44 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleDownload("csv")}
                      className={menuItemClass}
                    >
                      <span>Download CSV</span>
                      <span className="text-xs text-slate-400">.csv</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleDownload("json")}
                      className={menuItemClass}
                    >
                      <span>Download JSON</span>
                      <span className="text-xs text-slate-400">.json</span>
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
        <div className="mt-3 flex items-center justify-between rounded-xl bg-[#dce8f7]/70 px-3 py-2 text-xs font-medium text-[#1b64ab]">
          <span>{isRefreshing ? "Refreshing task status..." : toast}</span>
          {isRefreshing && (
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#1b64ab]/30 border-t-[#1b64ab]" />
          )}
        </div>
      )}


      <div
        className={`mt-6 grid grid-cols-1 gap-6 transition-opacity sm:grid-cols-3 ${
          isRefreshing ? "opacity-50" : "opacity-100"
        }`}
      >
        {statuses.map((item) => (
          <div key={item.key} className="relative pl-5">

            <span
              className="absolute top-1.5 left-0 h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: item.dotColor }}
            />
            <span
              className="absolute top-4 bottom-0 left-[4px] w-[2px] rounded-full"
              style={{ backgroundColor: item.lineColor }}
            />

            <div className="text-[15px] text-slate-500">{item.label}</div>
            <div className="mt-1 text-2xl font-bold text-slate-900">
              {item.percent}%
            </div>
            <div className={`mt-3 h-14 w-full rounded-xl ${item.boxClass}`} />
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
                <h4 className="text-lg font-bold text-slate-900">
                  Task Status Details
                </h4>
                <p className="text-xs text-slate-500">{currentRange.label}</p>
              </div>
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                className="rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-[#dce8f7] hover:text-[#1b64ab]"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-sm">
              {statuses.map((s) => (
                <div
                  key={s.key}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"
                >
                  <div className="flex items-center gap-2.5 font-medium text-slate-800">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: s.dotColor }}
                    />
                    {s.label}
                  </div>
                  <span className="font-bold text-slate-900">{s.percent}%</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-end">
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