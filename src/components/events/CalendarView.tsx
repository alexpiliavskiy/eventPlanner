'use client';

import { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin, { type DateClickArg } from '@fullcalendar/interaction';
import type { EventClickArg } from '@fullcalendar/core';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import type { Event } from '@/types/event.types';

const PRIORITY_COLORS: Record<Event['priority'], { bg: string; border: string }> = {
  NORMAL: { bg: '#6366f1', border: '#4f46e5' },
  IMPORTANT: { bg: '#f97316', border: '#ea580c' },
  CRITICAL: { bg: '#ef4444', border: '#dc2626' },
};

interface Props {
  events: Event[];
  onDateClick: (isoDate: string) => void;
  onEventClick: (event: Event) => void;
}

export function CalendarView({ events, onDateClick, onEventClick }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const calendarEvents = events.map((event) => ({
    id: event.id,
    title: event.title,
    start: event.date,
    backgroundColor: PRIORITY_COLORS[event.priority].bg,
    borderColor: PRIORITY_COLORS[event.priority].border,
    textColor: '#ffffff',
    extendedProps: { originalEvent: event },
  }));

  const handleDateClick = (info: DateClickArg) => {
    onDateClick(info.date.toISOString());
  };

  const handleEventClick = (info: EventClickArg) => {
    onEventClick(info.event.extendedProps.originalEvent as Event);
  };

  if (!mounted) {
    return <Skeleton variant="rectangular" height={600} sx={{ borderRadius: 2 }} />;
  }

  return (
    <Box
      sx={{
        '--fc-button-bg-color': '#6366f1',
        '--fc-button-border-color': '#4f46e5',
        '--fc-button-hover-bg-color': '#4f46e5',
        '--fc-button-hover-border-color': '#4338ca',
        '--fc-button-active-bg-color': '#4338ca',
        '--fc-button-active-border-color': '#4338ca',
        '--fc-today-bg-color': 'rgba(99, 102, 241, 0.07)',
        '--fc-page-bg-color': '#ffffff',
        '--fc-border-color': '#e2e8f0',
        '--fc-neutral-bg-color': '#f8fafc',

        '& .fc': { fontFamily: 'inherit', fontSize: 14 },
        '& .fc-button': { textTransform: 'none', fontWeight: 500, '&:focus': { boxShadow: 'none !important' } },
        '& .fc-toolbar-title': { fontSize: '1.1rem', fontWeight: 700 },
        '& .fc-col-header-cell-cushion': { fontWeight: 600, color: 'text.secondary', textDecoration: 'none' },
        '& .fc-daygrid-day-number': { fontWeight: 500, textDecoration: 'none', color: 'inherit' },
        '& .fc-event': { cursor: 'pointer', borderRadius: '4px' },
        '& .fc-event-title': { fontSize: 12, fontWeight: 500, overflow: 'hidden' },
        '& .fc-button-active': { bgcolor: '#4338ca !important' },
      }}
    >
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay',
        }}
        buttonText={{ today: 'Today', month: 'Month', week: 'Week', day: 'Day' }}
        events={calendarEvents}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        eventTimeFormat={{ hour: '2-digit', minute: '2-digit', meridiem: false }}
        height="auto"
        aspectRatio={1.8}
        dayMaxEvents={3}
      />
    </Box>
  );
}