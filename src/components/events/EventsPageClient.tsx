'use client';

import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import { EventCard } from './EventCard';
import { EventForm } from './EventForm';
import { EventSearchBar } from './EventSearchBar';
import { EventFilters } from './EventFilters';
import { EventSortSelect } from './EventSortSelect';
import { EventCardSkeleton } from './EventCardSkeleton';
import { useEvents } from '@/hooks/useEvents';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { resetFilters } from '@/store/slices/eventsSlice';
import type { Event } from '@/types/event.types';
import type { EventFormValues } from '@/utils/validators/event.schema';

interface Props {
  initialEvents: Event[];
}

const SKELETON_COUNT = 6;

export function EventsPageClient({ initialEvents }: Props) {
  const dispatch = useAppDispatch();
  const {
    events,
    filters,
    sort,
    isFormOpen,
    selectedEvent,
    openCreateForm,
    openEditForm,
    closeForm,
    handleCreate,
    handleUpdate,
    handleDelete,
    setEvents,
    setSearch,
    setPriorityFilter,
    setSort,
  } = useEvents();

  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    setEvents(initialEvents);
    setInitialized(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFormSubmit = async (data: EventFormValues) => {
    if (selectedEvent) {
      await handleUpdate(selectedEvent.id, data);
    } else {
      await handleCreate(data);
    }
  };

  const hasActiveFilters = filters.search !== '' || filters.priority !== 'ALL';

  const handleClearFilters = () => {
    dispatch(resetFilters());
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            My Events
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {initialized
              ? `${events.length} event${events.length !== 1 ? 's' : ''}${hasActiveFilters ? ' found' : ' total'}`
              : 'Loading...'}
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openCreateForm}
          sx={{ display: { xs: 'none', sm: 'flex' } }}
        >
          Add Event
        </Button>
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          alignItems: 'center',
          mb: 3,
          p: 2,
          bgcolor: 'background.paper',
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <EventSearchBar value={filters.search} onChange={setSearch} />
        <EventFilters
          value={filters.priority}
          onChange={setPriorityFilter}
          onClear={handleClearFilters}
        />
        <Box sx={{ ml: 'auto' }}>
          <EventSortSelect value={sort} onChange={setSort} />
        </Box>
      </Box>

      {!initialized ? (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: 2,
          }}
        >
          {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
            <EventCardSkeleton key={i} />
          ))}
        </Box>
      ) : events.length === 0 ? (
        <EmptyState hasFilters={hasActiveFilters} onAddEvent={openCreateForm} onClear={handleClearFilters} />
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: 2,
          }}
        >
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onEdit={openEditForm}
              onDelete={handleDelete}
            />
          ))}
        </Box>
      )}

      <Fab
        color="primary"
        onClick={openCreateForm}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          display: { sm: 'none' },
        }}
      >
        <AddIcon />
      </Fab>

      <EventForm
        open={isFormOpen}
        onClose={closeForm}
        onSubmit={handleFormSubmit}
        editEvent={selectedEvent}
      />
    </Box>
  );
}

function EmptyState({
  hasFilters,
  onAddEvent,
  onClear,
}: {
  hasFilters: boolean;
  onAddEvent: () => void;
  onClear: () => void;
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 10,
        color: 'text.secondary',
        textAlign: 'center',
      }}
    >
      <EventBusyIcon sx={{ fontSize: 56, mb: 2, opacity: 0.3 }} />
      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
        {hasFilters ? 'No events found' : 'No events yet'}
      </Typography>
      <Typography variant="body2" sx={{ mb: 3 }}>
        {hasFilters
          ? 'Try changing your search or filter.'
          : 'Create your first event to get started.'}
      </Typography>
      {hasFilters ? (
        <Button variant="outlined" onClick={onClear}>
          Clear filters
        </Button>
      ) : (
        <Button variant="contained" startIcon={<AddIcon />} onClick={onAddEvent}>
          Add Event
        </Button>
      )}
    </Box>
  );
}