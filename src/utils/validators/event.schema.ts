import { z } from 'zod';

export const eventSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title is too long'),
  description: z.string().max(500, 'Description is too long').optional(),
  date: z.string().min(1, 'Date is required'),
  priority: z.enum(['NORMAL', 'IMPORTANT', 'CRITICAL']),
});

export type EventFormValues = z.infer<typeof eventSchema>;