'use client';

import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { CalendarView } from './CalendarView';
import { EventForm } from './EventForm';
import { useEvents } from '@/hooks/useEvents';
import type { Event } from '@/types/event.types';
import type { EventFormValues } from '@/utils/validators/event.schema';

interface Props {
  initialEvents: Event[];
}

interface FormState {
  open: boolean;
  editEvent: Event | null;
  defaultDate: string | null;
}

const CLOSED_FORM: FormState = { open: false, editEvent: null, defaultDate: null };

export function CalendarPageClient({ initialEvents }: Props) {
  const { allEvents, handleCreate, handleUpdate, setEvents } = useEvents();
  const [formState, setFormState] = useState<FormState>(CLOSED_FORM);

  useEffect(() => {
    setEvents(initialEvents);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDateClick = (isoDate: string) => {
    setFormState({ open: true, editEvent: null, defaultDate: isoDate });
  };

  const handleEventClick = (event: Event) => {
    setFormState({ open: true, editEvent: event, defaultDate: null });
  };

  const handleFormSubmit = async (data: EventFormValues) => {
    if (formState.editEvent) {
      await handleUpdate(formState.editEvent.id, data);
    } else {
      await handleCreate(data);
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Calendar
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Click a date to add an event · Click an event to edit it
        </Typography>
      </Box>

      <Paper
        variant="outlined"
        sx={{ p: { xs: 1.5, sm: 2.5 }, borderRadius: 2 }}
      >
        <CalendarView
          events={allEvents}
          onDateClick={handleDateClick}
          onEventClick={handleEventClick}
        />
      </Paper>

      <EventForm
        open={formState.open}
        onClose={() => setFormState(CLOSED_FORM)}
        onSubmit={handleFormSubmit}
        editEvent={formState.editEvent}
        defaultDate={formState.defaultDate}
      />
    </Box>
  );
}