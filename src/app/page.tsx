import { redirect } from 'next/navigation';
import { APP_ROUTES } from '@/constants';

export default function RootPage() {
  redirect(APP_ROUTES.EVENTS);
}