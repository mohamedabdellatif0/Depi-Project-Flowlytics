import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../firebase";

function calendarEventsCollection(workspaceId) {
  if (!workspaceId) {
    throw new Error("A workspace is required to access calendar events.");
  }
  return collection(db, "workspaces", workspaceId, "calendarEvents");
}

function timeToMinutes(time) {
  const match = /^(\d{1,2}):(\d{2})\s(AM|PM)$/i.exec(time);
  if (!match) return 0;

  const hour = Number(match[1]) % 12;
  return (hour + (match[3].toUpperCase() === "PM" ? 12 : 0)) * 60
    + Number(match[2]);
}

export function subscribeToCalendarEvents(workspaceId, onEvents, onError) {
  return onSnapshot(
    calendarEventsCollection(workspaceId),
    (snapshot) => {
      const events = snapshot.docs
        .map((eventDocument) => ({
          ...eventDocument.data(),
          id: eventDocument.id,
        }))
        .sort((left, right) =>
          left.date.localeCompare(right.date)
          || timeToMinutes(left.startTime) - timeToMinutes(right.startTime),
        );
      onEvents(events);
    },
    onError,
  );
}

export function createCalendarEvent(workspaceId, user, event) {
  if (!user?.uid) throw new Error("Sign in to add a calendar event.");

  return addDoc(calendarEventsCollection(workspaceId), {
    title: event.title.trim(),
    type: event.type,
    date: event.date,
    startTime: event.startTime,
    endTime: event.endTime,
    attendees: event.attendees,
    attendeeAvatars: event.attendeeAvatars,
    createdBy: user.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export function deleteCalendarEvent(workspaceId, eventId) {
  if (!workspaceId) {
    throw new Error("A workspace is required to delete calendar events.");
  }
  return deleteDoc(doc(db, "workspaces", workspaceId, "calendarEvents", eventId));
}

export const eventTypeConfig = {
  meeting: {
    label: "Meetings",
    color: "#2563EB",
    dotClass: "bg-blue-600",
    pillClass: "bg-blue-100/80 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-900",
    borderClass: "border-blue-600",
  },
  review: {
    label: "Reviews",
    color: "#8B5CF6",
    dotClass: "bg-purple-600",
    pillClass: "bg-purple-100/80 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-900",
    borderClass: "border-purple-600",
  },
  demo: {
    label: "Demos",
    color: "#10B981",
    dotClass: "bg-emerald-500",
    pillClass: "bg-emerald-100/80 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900",
    borderClass: "border-emerald-500",
  },
  deadline: {
    label: "Deadlines",
    color: "#E11D48",
    dotClass: "bg-rose-600",
    pillClass: "bg-rose-100/80 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-900",
    borderClass: "border-rose-600",
  },
  project: {
    label: "Project dates",
    color: "#7C3AED",
    dotClass: "bg-violet-600",
    pillClass: "bg-violet-100/80 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300 border-violet-200 dark:border-violet-900",
    borderClass: "border-violet-600",
  },
};
