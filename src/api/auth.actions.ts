'use server';

import { AUTH_ERRORS } from '@/constants';
import type { ActionResult } from '@/types/auth.types';
import { findUserByEmail, createUser } from '@/services/auth.service';

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}): Promise<ActionResult> {
  try {
    const existing = await findUserByEmail(data.email);
    if (existing) {
      return { success: false, error: AUTH_ERRORS.EMAIL_EXISTS };
    }

    await createUser(data);
    return { success: true };
  } catch {
    return { success: false, error: AUTH_ERRORS.UNKNOWN };
  }
}