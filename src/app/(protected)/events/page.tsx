import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { getEventsByUserId } from '@/services/events.service';
import { EventsPageClient } from '@/components/events/EventsPageClient';
import { APP_ROUTES } from '@/constants';
import type { Event } from '@/types/event.types';

export const metadata: Metadata = {
  title: 'Events | Event Planner',
};

export default async function EventsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect(APP_ROUTES.LOGIN);

  const rawEvents = await getEventsByUserId(session.user.id);

  const events: Event[] = rawEvents.map((e) => ({
    ...e,
    date: e.date.toISOString(),
    createdAt: e.createdAt.toISOString(),
    updatedAt: e.updatedAt.toISOString(),
  }));

  return <EventsPageClient initialEvents={events} />;
}