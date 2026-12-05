
import { useState } from "react";
import { X } from "lucide-react";

export default function AddEventModal({
  isOpen = false,
  onClose = () => {},
  onAddEvent = () => {},
  initialDate = "2026-02-10",
}) {
  const [eventName, setEventName] = useState("");
  const [eventType, setEventType] = useState("meeting");
  const [eventDate, setEventDate] = useState(initialDate);
  const [startTime, setStartTime] = useState("09:30");
  const [endTime, setEndTime] = useState("10:30");
  const [participants, setParticipants] = useState("");
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  if (!isOpen) return null;

  // Convert 24-hour time to 12-hour format.
  const formatTime = (time) => {
    const [hours, minutes] = time.split(":").map(Number);

    const period = hours >= 12 ? "PM" : "AM";
    const formattedHour = hours % 12 || 12;

    return `${String(formattedHour).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")} ${period}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate event name.
    if (!eventName.trim()) {
      alert("Please enter an event name.");
      return;
    }

    // Validate event date.
    if (!eventDate) {
      alert("Please select an event date.");
      return;
    }

    // Validate selected times.
    if (!startTime || !endTime) {
      alert("Please select both start and end times.");
      return;
    }

    // Ensure end time is later than start time.
    if (endTime <= startTime) {
      alert("End time must be later than start time.");
      return;
    }

    // Convert times to the format used by the calendar.
    const formattedStartTime = formatTime(startTime);
    const formattedEndTime = formatTime(endTime);

    // Convert participants input into an array of names.
    const participantNames = participants
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name.length > 0);

    // Generate participant avatars.
    const avatarColors = ["dark", "blue", "green"];

    const attendeeAvatars = participantNames
      .slice(0, 3)
      .map((name, index) => {
        const initials = name
          .split(/\s+/)
          .filter(Boolean)
          .map((part) => part[0].toUpperCase())
          .slice(0, 2)
          .join("");

        return {
          initials,
          color: avatarColors[index % avatarColors.length],
        };
      });

    // Create the new event.
    const newEvent = {
      title: eventName.trim(),
      type: eventType,
      date: eventDate,
      startTime: formattedStartTime,
      endTime: formattedEndTime,
      attendees: participantNames.length,
      attendeeAvatars,
    };

    setSaving(true);
    setSubmitError("");
    try {
      await onAddEvent(newEvent);
      onClose();
    } catch (error) {
      setSubmitError(error.message || "Unable to save the calendar event.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={saving ? undefined : onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xl backdrop-blur-2xl dark:border-slate-800 dark:bg-[#111827] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Add Event
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Schedule a meeting, review, demo, or deadline
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Event Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Event name
            </label>

            <input
              type="text"
              value={eventName}
              maxLength={100}
              onChange={(e) => setEventName(e.target.value)}
              placeholder="e.g. Product review"
              autoFocus
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-xs font-medium text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-blue-500"
            />
          </div>

          {/* Event Type */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Event type
            </label>

            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-xs font-medium text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-blue-500 cursor-pointer"
            >
              <option value="meeting">Meeting</option>
              <option value="review">Review</option>
              <option value="demo">Demo</option>
              <option value="deadline">Deadline</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Date
            </label>

            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-xs font-medium text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-blue-500"
            />
          </div>

          {/* Start and end time */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Start and end time
            </label>

            <div className="mt-1.5 grid grid-cols-2 gap-3">
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-xs font-medium text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-blue-500"
              />

              <input
                type="time"
                value={endTime}
                min={startTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-xs font-medium text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-blue-500"
              />
            </div>
          </div>

          {/* Participants */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Participants
            </label>

            <input
              type="text"
              value={participants}
              maxLength={1000}
              onChange={(e) => setParticipants(e.target.value)}
              placeholder="Select team members"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-xs font-medium text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-blue-500"
            />
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            {submitError && (
              <p role="alert" className="mr-auto text-xs text-rose-600">
                {submitError}
              </p>
            )}
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 active:scale-95 transition dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 active:scale-95 transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Add Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
