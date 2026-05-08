import { auth } from '@/lib/auth';
import { APP_ROUTES } from '@/constants';
import { NextResponse } from 'next/server';

const PUBLIC_ROUTES = [APP_ROUTES.LOGIN, APP_ROUTES.REGISTER];
const AUTH_REDIRECT_ROUTE = APP_ROUTES.EVENTS;
const LOGIN_ROUTE = APP_ROUTES.LOGIN;

export default auth((req) => {
  const { nextUrl, auth: session } = req;
  const isLoggedIn = !!session;
  const isPublicRoute = PUBLIC_ROUTES.includes(nextUrl.pathname as '/login' | '/register');

  if (isLoggedIn && isPublicRoute) {
    return NextResponse.redirect(new URL(AUTH_REDIRECT_ROUTE, nextUrl));
  }

  if (!isLoggedIn && !isPublicRoute) {
    const loginUrl = new URL(LOGIN_ROUTE, nextUrl);
    loginUrl.searchParams.set('callbackUrl', nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};