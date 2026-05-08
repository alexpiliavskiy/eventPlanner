export const APP_ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  EVENTS: '/events',
  EVENT_DETAIL: (id: string) => `/events/${id}`,
  CALENDAR: '/calendar',
} as const;