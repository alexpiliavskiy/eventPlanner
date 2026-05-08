import { Priority } from '@/types/event.types';

export const PRIORITY_CONFIG: Record<
  Priority,
  { label: string; color: 'default' | 'primary' | 'warning' | 'error' }
> = {
  NORMAL: { label: 'Normal', color: 'default' },
  IMPORTANT: { label: 'Important', color: 'warning' },
  CRITICAL: { label: 'Critical', color: 'error' },
};

export const PRIORITY_OPTIONS = [
  { value: 'NORMAL' as Priority, label: 'Normal' },
  { value: 'IMPORTANT' as Priority, label: 'Important' },
  { value: 'CRITICAL' as Priority, label: 'Critical' },
];

export const PRIORITY_ORDER: Record<Priority, number> = {
  NORMAL: 0,
  IMPORTANT: 1,
  CRITICAL: 2,
};