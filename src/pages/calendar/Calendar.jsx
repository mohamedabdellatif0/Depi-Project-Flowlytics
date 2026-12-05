import { useEffect, useState } from "react";
import QueryState from "../../components/ui/QueryState";
import useAuth from "../../contexts/useAuth";
import {
  createCalendarEvent,
  deleteCalendarEvent,
  subscribeToCalendarEvents,
} from "./calendarService";
import { subscribeToProjects } from "../../services/projects";
import EventSummaryCards from "./components/EventSummaryCards";
import CalendarGrid from "./components/CalendarGrid";
import TodayEvents from "./components/TodayEvents";
import EventTypesLegend from "./components/EventTypesLegend";
import MeetingLinkCard from "./components/MeetingLinkCard";
import AddEventModal from "./components/AddEventModal";
import ProjectDetails from "../Projects/components/ProjectDetails";
import Header from "../../components/layout/Header";


function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function Calendar() {
  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [eventsError, setEventsError] = useState("");
  const [actionError, setActionError] = useState("");
  const [subscriptionAttempt, setSubscriptionAttempt] = useState(0);
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState("");
  const [projectsSubscriptionAttempt, setProjectsSubscriptionAttempt] = useState(0);
  const [selectedDate, setSelectedDate] = useState(getTodayDate);
  const [activeFilter, setActiveFilter] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const { user } = useAuth();

  useEffect(() => subscribeToCalendarEvents(
    user.workspaceId,
    (nextEvents) => {
      setEvents(nextEvents);
      setEventsLoading(false);
      setEventsError("");
    },
    (error) => {
      setEventsError(error.message || "Unable to load calendar events.");
      setEventsLoading(false);
    },
  ), [user?.workspaceId, subscriptionAttempt]);

  useEffect(() => subscribeToProjects(
    user.workspaceId,
    (nextProjects) => {
      setProjects(nextProjects);
      setProjectsLoading(false);
      setProjectsError("");
    },
    (error) => {
      setProjectsError(error.message || "Unable to load project dates.");
      setProjectsLoading(false);
    },
  ), [user?.workspaceId, projectsSubscriptionAttempt]);

  const projectMilestones = projects.flatMap((project) => [
    ...(project.startDate
      ? [{
          id: `${project.id}-start`,
          projectId: project.id,
          projectName: project.name,
          date: project.startDate,
          kind: "start",
        }]
      : []),
    ...(project.dueDate
      ? [{
          id: `${project.id}-due`,
          projectId: project.id,
          projectName: project.name,
          date: project.dueDate,
          kind: "due",
        }]
      : []),
  ]);
  const selectedProject = projects.find((project) => project.id === selectedProjectId);

  const counts = {
    meeting: events.filter((event) => event.type === "meeting").length,
    review: events.filter((event) => event.type === "review").length,
    demo: events.filter((event) => event.type === "demo").length,
    deadline: events.filter((event) => event.type === "deadline").length,
    project: projectMilestones.length,
  };

  const handleAddEvent = async (event) => {
    await createCalendarEvent(user.workspaceId, user, event);
    setSelectedDate(event.date);
  };

  const handleDeleteEvent = async (eventId) => {
    setActionError("");
    try {
      await deleteCalendarEvent(user.workspaceId, eventId);
    } catch (error) {
      setActionError(error.message || "Unable to delete the calendar event.");
    }
  };

  const handleRetry = () => {
    setEventsLoading(true);
    setEventsError("");
    setSubscriptionAttempt((attempt) => attempt + 1);
  };

  const handleRetryProjects = () => {
    setProjectsLoading(true);
    setProjectsError("");
    setProjectsSubscriptionAttempt((attempt) => attempt + 1);
  };

  const selectedDayMilestones =
    !activeFilter || activeFilter === "project"
      ? projectMilestones.filter((milestone) => milestone.date === selectedDate)
      : [];

  const selectedDayEvents = events.filter((event) => {
    const matchesDate = event.date === selectedDate;
    const matchesFilter = activeFilter ? event.type === activeFilter : true;
    return matchesDate && matchesFilter;
  });

  return (
    <div className="space-y-6">
        <Header title="Calendar" subtitle="Plan your schedule and deadlines" />
      {actionError && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {actionError}
        </p>
      )}
      {projectsError && (
        <p role="alert" className="flex items-center justify-between gap-3 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <span>{projectsError}</span>
          <button type="button" onClick={handleRetryProjects} className="font-medium underline">
            Retry project dates
          </button>
        </p>
      )}
      {projectsLoading && (
        <p role="status" className="text-xs text-slate-500">
          Loading project dates...
        </p>
      )}

      <section>
        <EventSummaryCards
          counts={counts}
          activeFilter={activeFilter}
          onSelectFilter={setActiveFilter}
        />
      </section>

      <QueryState
        loading={eventsLoading}
        error={eventsError}
        onRetry={handleRetry}
        className="min-h-72"
      >
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <CalendarGrid
              events={events}
              projectMilestones={projectMilestones}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              onOpenAddModal={() => setIsModalOpen(true)}
              activeFilter={activeFilter}
            />
          </div>

          <div className="space-y-6 lg:col-span-4">
            <TodayEvents
              events={selectedDayEvents}
              onDeleteEvent={handleDeleteEvent}
              milestones={selectedDayMilestones}
              onViewProject={setSelectedProjectId}
            />

            <EventTypesLegend
              activeFilter={activeFilter}
              onSelectFilter={setActiveFilter}
            />

            <MeetingLinkCard />
          </div>
        </section>
      </QueryState>

      {isModalOpen && (
        <AddEventModal
          isOpen
          onClose={() => setIsModalOpen(false)}
          onAddEvent={handleAddEvent}
          initialDate={selectedDate}
        />
      )}

      <ProjectDetails
        open={Boolean(selectedProject)}
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />
    </div>
  );
}
