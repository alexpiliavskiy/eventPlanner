'use client';

import { useRef } from 'react';
import { Provider } from 'react-redux';
import { SessionProvider } from 'next-auth/react';
import { store } from './index';

// Єдиний провайдер для Redux + NextAuth сесії
export function Providers({ children }: { children: React.ReactNode }) {
  const storeRef = useRef(store);

  return (
    <SessionProvider>
      <Provider store={storeRef.current}>{children}</Provider>
    </SessionProvider>
  );
}