import { prisma } from '@/lib/prisma';
import type { Priority } from '@/types/event.types';

export async function getEventsByUserId(userId: string) {
  return prisma.event.findMany({
    where: { userId },
    orderBy: { date: 'asc' },
  });
}

export async function createEvent(data: {
  title: string;
  description?: string;
  date: Date;
  priority: Priority;
  userId: string;
}) {
  return prisma.event.create({ data });
}

export async function updateEvent(
  id: string,
  userId: string,
  data: Partial<{ title: string; description: string; date: Date; priority: Priority }>
) {
  const result = await prisma.event.updateMany({
    where: { id, userId },
    data,
  });

  if (result.count === 0) return null;

  return prisma.event.findUnique({ where: { id } });
}

export async function deleteEvent(id: string, userId: string) {
  const result = await prisma.event.deleteMany({
    where: { id, userId },
  });

  return result.count > 0;
}