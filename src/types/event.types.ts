export type Priority = 'NORMAL' | 'IMPORTANT' | 'CRITICAL';

export interface Event {
  id: string;
  title: string;
  description: string | null;
  date: string; // ISO string — dayjs compatible
  priority: Priority;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEventDto {
  title: string;
  description?: string;
  date: string;
  priority: Priority;
}

export interface UpdateEventDto extends Partial<CreateEventDto> {}

export interface EventFilters {
  search: string;
  priority: Priority | 'ALL';
}

export type SortField = 'date' | 'priority' | 'createdAt';
export type SortDirection = 'asc' | 'desc';

export interface EventSort {
  field: SortField;
  direction: SortDirection;
}