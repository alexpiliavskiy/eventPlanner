import { DefaultSession } from 'next-auth';

// Розширюємо типи NextAuth — додаємо id до session.user
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
    } & DefaultSession['user'];
  }
}