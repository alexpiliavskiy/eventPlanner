import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { APP_ROUTES } from '@/constants';
import { AppLayout } from '@/components/layout/AppLayout';

// Server Component — перевіряємо сесію на сервері перед рендером
export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect(APP_ROUTES.LOGIN);
  }

  return <AppLayout>{children}</AppLayout>;
}