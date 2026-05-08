'use client';

import { useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useAppDispatch } from './useAppDispatch';
import { useAppSelector } from './useAppSelector';
import { setUser, logout as logoutAction } from '@/store/slices/authSlice';
import { APP_ROUTES } from '@/constants';

export function useAuth() {
  const { data: session, status } = useSession();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    if (status === 'authenticated' && session?.user?.id) {
      dispatch(
        setUser({
          id: session.user.id,
          email: session.user.email!,
          name: session.user.name ?? null,
          image: session.user.image ?? null,
        })
      );
    } else if (status === 'unauthenticated') {
      dispatch(logoutAction());
    }
  }, [session, status, dispatch]);

  const handleSignOut = () => {
    dispatch(logoutAction());
    signOut({ callbackUrl: APP_ROUTES.LOGIN });
  };

  return {
    user,
    isLoading: status === 'loading',
    isAuthenticated: status === 'authenticated',
    signOut: handleSignOut,
  };
}