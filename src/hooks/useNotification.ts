'use client';

import { useAppDispatch } from './useAppDispatch';
import { showNotification } from '@/store/slices/notificationsSlice';

type Severity = 'success' | 'error' | 'info' | 'warning';

export function useNotification() {
  const dispatch = useAppDispatch();

  const show = (message: string, severity: Severity = 'success') => {
    dispatch(showNotification({ message, severity }));
  };

  return { show };
}