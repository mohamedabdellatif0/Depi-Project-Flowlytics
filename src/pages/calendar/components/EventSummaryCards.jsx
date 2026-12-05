import { eventTypeConfig } from "../calendarService";

export default function EventSummaryCards({
  counts = { meeting: 0, review: 0, demo: 0, deadline: 0 },
  activeFilter = null,
  onSelectFilter = () => {},
}) {
 const cards = [
  {
    key: "meeting",
    ...eventTypeConfig.meeting,
    count: counts.meeting ?? 0,
  },
  {
    key: "review",
    ...eventTypeConfig.review,
    count: counts.review ?? 0,
  },
  {
    key: "demo",
    ...eventTypeConfig.demo,
    count: counts.demo ?? 0,
  },
  {
    key: "deadline",
    ...eventTypeConfig.deadline,
    count: counts.deadline ?? 0,
  },
  {
    key: "project",
    ...eventTypeConfig.project,
    count: counts.project ?? 0,
  },
];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
      {cards.map((card) => {
        const isSelected = activeFilter === card.key;
        return (
          <div
            key={card.key}
            onClick={() => onSelectFilter(isSelected ? null : card.key)}
            className={`group relative overflow-hidden rounded-2xl border bg-white p-4.5 shadow-xs transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:shadow-md dark:bg-[#111827] ${
              isSelected
                ? "border-blue-500 ring-2 ring-blue-500/20 dark:border-blue-400"
                : "border-slate-200/80 dark:border-slate-800"
            }`}
          >
            {/* Type Header with Colored Dot */}
            <div className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${card.dotClass}`} />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                {card.label}
              </span>
            </div>

            {/* Big Count */}
            <div className="mt-3">
              <span className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-white">
                {card.count}
              </span>
            </div>

            {/* Bottom Colored Accent Line */}
            <div
              className="absolute bottom-0 left-0 h-1 w-12 rounded-tr-full transition-all duration-300 group-hover:w-full"
              style={{ backgroundColor: card.color }}
            />
          </div>
        );
      })}
    </div>
  );
}
