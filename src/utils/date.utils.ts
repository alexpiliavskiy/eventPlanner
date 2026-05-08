import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import localizedFormat from 'dayjs/plugin/localizedFormat';

dayjs.extend(relativeTime);
dayjs.extend(localizedFormat);

export const formatDate = (date: string | Date, format = 'DD MMM YYYY') =>
  dayjs(date).format(format);

export const formatDateTime = (date: string | Date) =>
  dayjs(date).format('DD MMM YYYY, HH:mm');

export const fromNow = (date: string | Date) => dayjs(date).fromNow();

export const isToday = (date: string | Date) => dayjs(date).isSame(dayjs(), 'day');

export const isFuture = (date: string | Date) => dayjs(date).isAfter(dayjs());

export const toISOString = (date: string | Date) => dayjs(date).toISOString();