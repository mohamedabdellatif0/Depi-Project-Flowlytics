
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { eventTypeConfig } from "../calendarService";

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function CalendarGrid({
  events = [],
  projectMilestones = [],
  selectedDate = "",
  onSelectDate = () => {},
  onOpenAddModal = () => {},
  activeFilter = null,
}) {
  // Calendar month state
  const [currentYear, setCurrentYear] = useState(() => {
    if (!selectedDate) return new Date().getFullYear();
    return Number(selectedDate.split("-")[0]);
  });

  const [currentMonth, setCurrentMonth] = useState(() => {
    if (!selectedDate) return new Date().getMonth();
    return Number(selectedDate.split("-")[1]) - 1;
  });

  const [viewMode, setViewMode] = useState("Month");

  // Keep the displayed month synchronized with the selected date
  useEffect(() => {
    if (!selectedDate) return;

    const [year, month] = selectedDate.split("-").map(Number);

    if (
      !Number.isNaN(year) &&
      !Number.isNaN(month) &&
      month >= 1 &&
      month <= 12
    ) {
      setCurrentYear(year);
      setCurrentMonth(month - 1);
    }
  }, [selectedDate]);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const handlePrevMonth = () => {
    if (viewMode === "Month") {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear((year) => year - 1);
      } else {
        setCurrentMonth((month) => month - 1);
      }
    } else {
      const date = new Date(`${selectedDate}T12:00:00`);
      date.setDate(date.getDate() - (viewMode === "Week" ? 7 : 1));
      onSelectDate(formatDate(date));
    }
  };

  const handleNextMonth = () => {
    if (viewMode === "Month") {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear((year) => year + 1);
      } else {
        setCurrentMonth((month) => month + 1);
      }
    } else {
      const date = new Date(`${selectedDate}T12:00:00`);
      date.setDate(date.getDate() + (viewMode === "Week" ? 7 : 1));
      onSelectDate(formatDate(date));
    }
  };

  // Generate days for current month
  const daysInMonth = new Date(
    currentYear,
    currentMonth + 1,
    0
  ).getDate();

  const firstDayIndex = new Date(
    currentYear,
    currentMonth,
    1
  ).getDay();

  // Days array
  const calendarDays = [];

  // Empty slots for previous month
  for (let i = 0; i < firstDayIndex; i++) {
    calendarDays.push({
      empty: true,
      key: `empty-${i}`,
    });
  }

  // Days of current month
  for (let day = 1; day <= daysInMonth; day++) {
    const monthStr = String(currentMonth + 1).padStart(2, "0");
    const dayStr = String(day).padStart(2, "0");
    const dateStr = `${currentYear}-${monthStr}-${dayStr}`;

    calendarDays.push({
      empty: false,
      dayNumber: day,
      dateStr,
      key: dateStr,
    });
  }

  const selectedDateObj = new Date(`${selectedDate}T12:00:00`);

  // Determine which days should be displayed
  const displayDays =
    viewMode === "Month"
      ? calendarDays
      : viewMode === "Week"
        ? (() => {
            const startOfWeek = new Date(selectedDateObj);

            startOfWeek.setDate(
              startOfWeek.getDate() - startOfWeek.getDay()
            );

            return Array.from({ length: 7 }, (_, i) => {
              const date = new Date(startOfWeek);
              date.setDate(startOfWeek.getDate() + i);

              const dateStr = formatDate(date);

              return {
                empty: false,
                dayNumber: date.getDate(),
                dateStr,
                key: dateStr,
              };
            });
          })()
        : [
            {
              empty: false,
              dayNumber: selectedDateObj.getDate(),
              dateStr: selectedDate,
              key: selectedDate,
            },
          ];

  // Filter events if activeFilter is present
  const filteredEvents = activeFilter
    ? events.filter((event) => event.type === activeFilter)
    : events;

  // Get today's date dynamically
  const todayDate = formatDate(new Date());

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 dark:border-slate-800/80 dark:bg-[#111827]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
        {/* Month Navigation */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 active:scale-95 transition dark:border-slate-800 dark:bg-slate-850 dark:text-slate-300"
              title="Previous Month"
            >
              <ChevronLeft size={16} />
            </button>

            <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg min-w-36 text-center">
              {viewMode === "Month"
                ? `${monthNames[currentMonth]} ${currentYear}`
                : viewMode === "Week"
                  ? `Week of ${monthNames[selectedDateObj.getMonth()]} ${selectedDateObj.getDate()}`
                  : `${monthNames[selectedDateObj.getMonth()]} ${selectedDateObj.getDate()}, ${selectedDateObj.getFullYear()}`}
            </h2>

            <button
              type="button"
              onClick={handleNextMonth}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 active:scale-95 transition dark:border-slate-800 dark:bg-slate-850 dark:text-slate-300"
              title="Next Month"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* View Mode Segmented Control */}
          <div className="hidden sm:flex items-center rounded-xl bg-slate-100 p-0.5 dark:bg-slate-800/80">
            {["Month", "Week", "Day"].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewMode(mode)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                  viewMode === mode
                    ? "bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Add Event Button */}
        <button
          type="button"
          onClick={onOpenAddModal}
          className="flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 active:scale-98 transition duration-150"
        >
          <Plus size={16} />
          <span>Add Event</span>
        </button>
      </div>

      {/* Weekdays Header */}
      <div
        className={`mt-4 ${
          viewMode === "Day" ? "hidden" : "grid grid-cols-7"
        } text-center`}
      >
        {daysOfWeek.map((day) => (
          <div
            key={day}
            className="py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Monthly Grid */}
      <div
        className={`grid ${
          viewMode === "Day" ? "grid-cols-1" : "grid-cols-7"
        } border-t border-l border-slate-100 dark:border-slate-800/80`}
      >
        {displayDays.map((item) => {
          if (item.empty) {
            return (
              <div
                key={item.key}
                className="h-24 sm:h-28 border-r border-b border-slate-100 bg-slate-50/40 dark:border-slate-800/80 dark:bg-slate-900/30"
              />
            );
          }

          const isSelected = selectedDate === item.dateStr;
          const isTodayHighlight = item.dateStr === todayDate;

          const dayEvents = filteredEvents.filter(
            (event) => event.date === item.dateStr
          );
          const dayMilestones = (!activeFilter || activeFilter === "project")
            ? projectMilestones.filter((milestone) => milestone.date === item.dateStr)
            : [];
          const dayItems = [
            ...dayMilestones.map((milestone) => ({ ...milestone, source: "project" })),
            ...dayEvents.map((event) => ({ ...event, source: "event" })),
          ];

          return (
            <div
              key={item.key}
              onClick={() => onSelectDate(item.dateStr)}
              className={`group relative flex h-24 sm:h-28 flex-col justify-between border-r border-b border-slate-100 p-1.5 sm:p-2 cursor-pointer transition duration-150 dark:border-slate-800/80 ${
                isSelected
                  ? "bg-blue-50/50 dark:bg-blue-950/20 ring-1 ring-inset ring-blue-400/40"
                  : "hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
              }`}
            >
              {/* Day Number */}
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition ${
                    isTodayHighlight
                      ? "bg-blue-600 text-white shadow-xs font-bold"
                      : isSelected
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold"
                        : "text-slate-700 dark:text-slate-300 group-hover:text-blue-600"
                  }`}
                >
                  {item.dayNumber}
                </span>

                {dayItems.length > 2 && (
                  <span className="text-[10px] font-semibold text-slate-400">
                    +{dayItems.length - 2}
                  </span>
                )}
              </div>

              {/* Event Pills */}
              <div className="space-y-1 overflow-hidden">
                {dayItems.slice(0, 2).map((calendarItem) => {
                  if (calendarItem.source === "project") {
                    return (
                      <div
                        key={calendarItem.id}
                        className={`truncate rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${eventTypeConfig.project.pillClass}`}
                        title={`${calendarItem.kind === "start" ? "Project start" : "Project due"}: ${calendarItem.projectName}`}
                      >
                        {calendarItem.kind === "start" ? "Start" : "Due"}: {calendarItem.projectName}
                      </div>
                    );
                  }

                  const cfg = eventTypeConfig[calendarItem.type] || eventTypeConfig.meeting;

                  return (
                    <div
                      key={calendarItem.id}
                      className={`truncate rounded-md px-1.5 py-0.5 text-[10px] font-semibold border ${cfg.pillClass} transition hover:opacity-90`}
                      title={`${calendarItem.title} (${calendarItem.startTime})`}
                    >
                      {calendarItem.title}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
