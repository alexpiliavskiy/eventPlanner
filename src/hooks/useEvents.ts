'use client';

import { useState } from 'react';
import { useAppDispatch } from './useAppDispatch';
import { useAppSelector } from './useAppSelector';
import { useNotification } from './useNotification';
import {
  setEvents,
  addEvent,
  updateEvent as updateEventInStore,
  removeEvent,
  setSearch,
  setPriorityFilter,
  setSelectedEvent,
  setSort,
} from '@/store/slices/eventsSlice';
import {
  createEventAction,
  updateEventAction,
  deleteEventAction,
} from '@/api/events.actions';
import { PRIORITY_ORDER } from '@/constants';
import type { Event, CreateEventDto, UpdateEventDto, EventSort, Priority } from '@/types/event.types';

export function useEvents() {
  const dispatch = useAppDispatch();
  const { list, filters, sort, isLoading, selectedEvent } = useAppSelector((s) => s.events);
  const { show } = useNotification();

  const [isFormOpen, setIsFormOpen] = useState(false);

  const filteredEvents = list
    .filter((event) => {
      const q = filters.search.toLowerCase();
      const matchSearch =
        event.title.toLowerCase().includes(q) ||
        (event.description?.toLowerCase().includes(q) ?? false);
      const matchPriority = filters.priority === 'ALL' || event.priority === filters.priority;
      return matchSearch && matchPriority;
    })
    .sort((a, b) => {
      const dir = sort.direction === 'asc' ? 1 : -1;
      if (sort.field === 'priority') {
        return (PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]) * dir;
      }
      // date та createdAt — ISO рядки, лексикографічне порівняння коректне
      return a[sort.field] < b[sort.field] ? -1 * dir : a[sort.field] > b[sort.field] ? 1 * dir : 0;
    });

  const openCreateForm = () => {
    dispatch(setSelectedEvent(null));
    setIsFormOpen(true);
  };

  const openEditForm = (event: Event) => {
    dispatch(setSelectedEvent(event));
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    dispatch(setSelectedEvent(null));
  };

  const handleCreate = async (dto: CreateEventDto) => {
    const result = await createEventAction(dto);
    if (result.success && result.data) {
      dispatch(addEvent(result.data));
      show('Event created successfully');
    } else {
      show(result.error ?? 'Failed to create event', 'error');
    }
    return result;
  };

  const handleUpdate = async (id: string, dto: UpdateEventDto) => {
    const result = await updateEventAction(id, dto);
    if (result.success && result.data) {
      dispatch(updateEventInStore(result.data));
      show('Event updated successfully');
    } else {
      show(result.error ?? 'Failed to update event', 'error');
    }
    return result;
  };

  const handleDelete = async (id: string) => {
    const result = await deleteEventAction(id);
    if (result.success) {
      dispatch(removeEvent(id));
      show('Event deleted');
    } else {
      show(result.error ?? 'Failed to delete event', 'error');
    }
    return result;
  };

  return {
    events: filteredEvents,
    allEvents: list,
    filters,
    sort,
    isLoading,
    isFormOpen,
    selectedEvent,
    openCreateForm,
    openEditForm,
    closeForm,
    handleCreate,
    handleUpdate,
    handleDelete,
    setEvents: (events: Event[]) => dispatch(setEvents(events)),
    setSearch: (search: string) => dispatch(setSearch(search)),
    setPriorityFilter: (priority: Priority | 'ALL') => dispatch(setPriorityFilter(priority)),
    setSort: (sort: EventSort) => dispatch(setSort(sort)),
  };
}