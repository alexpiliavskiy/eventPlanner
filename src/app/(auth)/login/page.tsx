import { Suspense } from 'react';
import type { Metadata } from 'next';
import { LoginForm } from '@/components/auth/LoginForm';
import { AppLoader } from '@/components/ui/AppLoader/AppLoader';

export const metadata: Metadata = {
  title: 'Sign In | Event Planner',
};

export default function LoginPage() {
  return (
    <Suspense fallback={<AppLoader />}>
      <LoginForm />
    </Suspense>
  );
}