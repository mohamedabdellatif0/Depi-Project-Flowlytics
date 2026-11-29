
import React, { useState, useEffect } from "react";
import EventSummaryCards from "./components/EventSummaryCards";
import CalendarGrid from "./components/CalendarGrid";
import TodayEvents from "./components/TodayEvents";
import EventTypesLegend from "./components/EventTypesLegend";
import MeetingLinkCard from "./components/MeetingLinkCard";
import AddEventModal from "./components/AddEventModal";
import { initialEvents } from "./calendarService";

export default function Calendar() {
  // Load saved events from localStorage
  const [events, setEvents] = useState(() => {
    try {
      const savedEvents = localStorage.getItem("flowlytics-events");

      return savedEvents ? JSON.parse(savedEvents) : initialEvents;
    } catch (error) {
      console.error("Failed to load events:", error);
      return initialEvents;
    }
  });

  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  });

  const [activeFilter, setActiveFilter] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Save events whenever they change
  useEffect(() => {
    try {
      localStorage.setItem("flowlytics-events", JSON.stringify(events));
    } catch (error) {
      console.error("Failed to save events:", error);
    }
  }, [events]);

  // Compute live counts
  const counts = {
    meeting: events.filter((e) => e.type === "meeting").length,
    review: events.filter((e) => e.type === "review").length,
    demo: events.filter((e) => e.type === "demo").length,
    deadline: events.filter((e) => e.type === "deadline").length,
  };

  // Add event handler
  const handleAddEvent = (newEvent) => {
    setEvents((prev) => [newEvent, ...prev]);
    setSelectedDate(newEvent.date);
  };

  // Delete event handler
  const handleDeleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  // Filter events for selected day
  const selectedDayEvents = events.filter((e) => {
    const matchesDate = e.date === selectedDate;
    const matchesFilter = activeFilter ? e.type === activeFilter : true;

    return matchesDate && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* 4 Top Summary Badges */}
      <section>
        <EventSummaryCards
          counts={counts}
          activeFilter={activeFilter}
          onSelectFilter={setActiveFilter}
        />
      </section>

      {/* Main Grid: Calendar on Left, Details & Actions on Right */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Calendar Grid (8 cols) */}
        <div className="lg:col-span-8">
          <CalendarGrid
            events={events}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            onOpenAddModal={() => setIsModalOpen(true)}
            activeFilter={activeFilter}
          />
        </div>

        {/* Right Side Column (4 cols) */}
        <div className="space-y-6 lg:col-span-4">
          {/* Today's Events */}
          <TodayEvents
            events={selectedDayEvents}
            selectedDate={selectedDate}
            onDeleteEvent={handleDeleteEvent}
          />

          {/* Event Types Legend */}
          <EventTypesLegend
            activeFilter={activeFilter}
            onSelectFilter={setActiveFilter}
          />

          {/* Meeting Link Card */}
          <MeetingLinkCard />
        </div>
      </section>

      {/* Add Event Modal */}
      <AddEventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddEvent={handleAddEvent}
        initialDate={selectedDate}
      />
    </div>
  );
}
