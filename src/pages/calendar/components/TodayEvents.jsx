
import { Trash2 } from "lucide-react";
import Avatar from "../../../components/ui/Avatar";
import { eventTypeConfig } from "../calendarService";

export default function TodayEvents({
  events = [],
  onDeleteEvent = () => {},
  milestones = [],
  onViewProject = () => {},
}) {
  // Extract hour and AM/PM from the event time
  const getTimeBadge = (startTime) => {
    if (!startTime) return "09 AM";

    const match = startTime.match(/^(\d{1,2})(?::\d{2})?\s*(AM|PM)?$/i);

    if (!match) return startTime;

    const hour = match[1].padStart(2, "0");
    const ampm = match[2]?.toUpperCase() || "";

    return `${hour} ${ampm}`.trim();
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 dark:border-slate-800/80 dark:bg-[#111827]">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
        <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
          Events
        </h3>
        <span className="text-xs font-medium text-slate-400">
          {events.length} {events.length === 1 ? "Event" : "Events"}
        </span>
      </div>

      <div className="mt-4 space-y-3.5">
        {events.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400">
            No events scheduled for this day. Click "+ Add Event" to create one.
          </div>
        ) : (
          events.map((event) => {
            const cfg = eventTypeConfig[event.type] || eventTypeConfig.meeting;
            const timeBadge = getTimeBadge(event.startTime);

            return (
              <div
                key={event.id}
                className="group relative flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 transition-all hover:bg-slate-100/80 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900/60 dark:hover:bg-slate-850"
              >
                {/* Time Badge */}
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-full bg-blue-600 text-white shadow-xs">
                  <span className="text-[11px] font-bold uppercase leading-none">
                    {timeBadge}
                  </span>
                </div>

                {/* Event Details */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="truncate text-xs font-bold text-slate-900 dark:text-white">
                      {event.title}
                    </h4>
                    <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotClass}`} />
                  </div>

                  <p className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {event.startTime} - {event.endTime}
                  </p>

                  {/* Attendees avatar stack */}
                  <div className="mt-2 flex items-center gap-2">
                    {event.attendeeAvatars?.length > 0 && (
                      <div className="flex -space-x-1.5 overflow-hidden">
                        {event.attendeeAvatars.map((att, i) => (
                          <Avatar
                            key={i}
                            initials={att.initials}
                            color={att.color}
                            size="xs"
                          />
                        ))}
                      </div>
                    )}

                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                      {event.attendees ?? 0} attendees
                    </span>
                  </div>
                </div>

                {/* Delete Event Button */}
                <button
                  type="button"
                  onClick={() => onDeleteEvent(event.id)}
                  title="Remove Event"
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition cursor-pointer"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            );
          })
        )}
      </div>

      {milestones.length > 0 && (
        <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Project dates
          </h4>
          <div className="space-y-2">
            {milestones.map((milestone) => (
              <button
                key={milestone.id}
                type="button"
                onClick={() => onViewProject(milestone.projectId)}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-xs hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <span className="shrink-0 rounded-full bg-violet-100 px-2 py-1 font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                  {milestone.kind === "start" ? "Start" : "Due"}
                </span>
                <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                  {milestone.projectName}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
