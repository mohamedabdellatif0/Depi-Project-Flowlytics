import React, { useState, useRef, useEffect } from "react";
import {
  Ellipsis,
  FileSpreadsheet,
  Image as ImageIcon,
  CalendarRange,
  Eye,
  Trash2,
} from "lucide-react";
import { toPng } from "html-to-image";

export default function ChartCard({
  title,
  subtitle,
  children,
  data = null,
  onRemove = null,
   onDateRangeChange = null,
  className = "",
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const menuRef = useRef(null);
  const cardRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Export CSV handler
  const handleExportCSV = () => {
    if (!data || !Array.isArray(data) || data.length === 0) {
      alert("No data available to export.");
      setMenuOpen(false);
      return;
    }

    const headers = Object.keys(data[0]).join(",");
    const rows = data.map((row) =>
      Object.values(row)
        .map((val) => (typeof val === "string" ? `"${val}"` : val))
        .join(",")
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${title.toLowerCase().replace(/\s+/g, "_")}_data.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setMenuOpen(false);
  };
  // Download the chart card as a PNG image
  const handleDownloadPNG = async () => {
    setMenuOpen(false);

    if (!cardRef.current) return;

    try {
      // Convert the card to an image (data URL)
      const dataUrl = await toPng(cardRef.current, {
        backgroundColor: "#ffffff",
        pixelRatio: 2,
        filter: (node) => node.getAttribute?.("data-export-ignore") !== "true",
      });

      // Create a temporary link and click it to start the download
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `${title.toLowerCase().replace(/\s+/g, "_")}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("PNG export failed:", error);
      alert("Could not download the image. Please try again.");
    }
  };
  return (
    <div
      ref={cardRef}
      className={`relative rounded-2xl border border-slate-200/80 bg-white p-5.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 dark:border-slate-800/80 dark:bg-[#111827] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)] ${className}`}
    >
      {/* Top Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          )}
        </div>

        {/* Three Dots Menu Button */}
        <div className="relative" ref={menuRef} data-export-ignore="true">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900 active:scale-95 transition dark:border-slate-800 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
            title="Chart actions"
          >
            <Ellipsis size={16} />
          </button>

          {/* Chart Actions Context Menu */}
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-slate-200/90 bg-white/95 p-1.5 shadow-xl backdrop-blur-xl dark:border-slate-800 dark:bg-[#111827]/95 z-40 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Chart actions
              </div>
              <button
                type="button"
                onClick={() => {
                  setDetailsOpen(true);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer transition"
              >
                <Eye size={15} className="text-slate-400" />
                <span>View chart details</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const choice = window.prompt("Show last 3 or 6 months? Enter 3 or 6");

                  if (choice === "3" || choice === "6") {
                    onDateRangeChange?.(Number(choice));
                  }

                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer transition"
              >
                <CalendarRange size={15} className="text-slate-400" />
                <span>Change date range</span>
              </button>
              <button
                type="button"
                onClick={handleExportCSV}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer transition"
              >
                <FileSpreadsheet size={15} className="text-slate-400" />
                <span>Export CSV</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPNG}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer transition"
              >
                <ImageIcon size={15} className="text-slate-400" />
                <span>Download PNG</span>
              </button>
              <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
              <button
                type="button"
                onClick={() => {
                  if (onRemove) onRemove();
                  else alert("Chart reset to default view.");
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40 cursor-pointer transition"
              >
                <Trash2 size={15} />
                <span>Remove chart</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Chart Content */}
      <div className="mt-4">{children}</div>

      {/* Details Modal */}
      {detailsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          data-export-ignore="true"
          onClick={() => setDetailsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#111827]"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              {title} Details
            </h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
            <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-900">
              <p className="font-semibold text-slate-700 dark:text-slate-300">
                Summary Metrics:
              </p>
              <p className="mt-1 text-slate-500 dark:text-slate-400">
                Data points collected over the 6-month evaluation cycle. Velocity peaked in April with high completion efficiency.
              </p>
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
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
