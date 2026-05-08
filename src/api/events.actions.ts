'use server';

import { auth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import {
  getEventsByUserId,
  createEvent,
  updateEvent,
  deleteEvent,
} from '@/services/events.service';
import { APP_ROUTES } from '@/constants';
import type { ActionResult } from '@/types/auth.types';
import type { Event, CreateEventDto, UpdateEventDto } from '@/types/event.types';

// Prisma повертає Date — конвертуємо в ISO strings (Redux потребує серіалізовані дані)
function serializeEvent(event: {
  id: string;
  title: string;
  description: string | null;
  date: Date;
  priority: 'NORMAL' | 'IMPORTANT' | 'CRITICAL';
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}): Event {
  return {
    ...event,
    date: event.date.toISOString(),
    createdAt: event.createdAt.toISOString(),
    updatedAt: event.updatedAt.toISOString(),
  };
}

async function requireAuth() {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Unauthorized');
  return session.user;
}

export async function getEventsAction(): Promise<ActionResult<Event[]>> {
  try {
    const user = await requireAuth();
    const events = await getEventsByUserId(user.id);
    return { success: true, data: events.map(serializeEvent) };
  } catch {
    return { success: false, error: 'Failed to fetch events' };
  }
}

export async function createEventAction(dto: CreateEventDto): Promise<ActionResult<Event>> {
  try {
    const user = await requireAuth();
    const event = await createEvent({
      title: dto.title,
      description: dto.description,
      date: new Date(dto.date),
      priority: dto.priority,
      userId: user.id,
    });
    revalidatePath(APP_ROUTES.EVENTS);
    return { success: true, data: serializeEvent(event) };
  } catch {
    return { success: false, error: 'Failed to create event' };
  }
}

export async function updateEventAction(
  id: string,
  dto: UpdateEventDto
): Promise<ActionResult<Event>> {
  try {
    const user = await requireAuth();
    const event = await updateEvent(id, user.id, {
      title: dto.title,
      description: dto.description,
      date: dto.date ? new Date(dto.date) : undefined,
      priority: dto.priority,
    });
    if (!event) return { success: false, error: 'Event not found' };
    revalidatePath(APP_ROUTES.EVENTS);
    return { success: true, data: serializeEvent(event) };
  } catch {
    return { success: false, error: 'Failed to update event' };
  }
}

export async function deleteEventAction(id: string): Promise<ActionResult> {
  try {
    const user = await requireAuth();
    const deleted = await deleteEvent(id, user.id);
    if (!deleted) return { success: false, error: 'Event not found' };
    revalidatePath(APP_ROUTES.EVENTS);
    return { success: true };
  } catch {
    return { success: false, error: 'Failed to delete event' };
  }
}