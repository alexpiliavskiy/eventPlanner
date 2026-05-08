import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Event, EventFilters, EventSort, Priority } from '@/types/event.types';

interface EventsState {
  list: Event[];
  filters: EventFilters;
  sort: EventSort;
  isLoading: boolean;
  selectedEvent: Event | null;
}

const initialState: EventsState = {
  list: [],
  filters: {
    search: '',
    priority: 'ALL',
  },
  sort: {
    field: 'date',
    direction: 'asc',
  },
  isLoading: false,
  selectedEvent: null,
};

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    setEvents(state, action: PayloadAction<Event[]>) {
      state.list = action.payload;
    },
    addEvent(state, action: PayloadAction<Event>) {
      state.list.unshift(action.payload); // нова подія на початок списку
    },
    updateEvent(state, action: PayloadAction<Event>) {
      const idx = state.list.findIndex((e) => e.id === action.payload.id);
      if (idx !== -1) state.list[idx] = action.payload;
    },
    removeEvent(state, action: PayloadAction<string>) {
      state.list = state.list.filter((e) => e.id !== action.payload);
    },
    setSearch(state, action: PayloadAction<string>) {
      state.filters.search = action.payload;
    },
    setPriorityFilter(state, action: PayloadAction<Priority | 'ALL'>) {
      state.filters.priority = action.payload;
    },
    resetFilters(state) {
      state.filters = initialState.filters;
    },
    setSelectedEvent(state, action: PayloadAction<Event | null>) {
      state.selectedEvent = action.payload;
    },
    setSort(state, action: PayloadAction<EventSort>) {
      state.sort = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
  },
});

export const {
  setEvents,
  addEvent,
  updateEvent,
  removeEvent,
  setSearch,
  setPriorityFilter,
  resetFilters,
  setSelectedEvent,
  setSort,
  setLoading,
} = eventsSlice.actions;

export default eventsSlice.reducer;