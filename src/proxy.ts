import { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const handleLocale = createMiddleware(routing);

function withoutBrowserLanguage(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.delete('accept-language');

  return new NextRequest(request, { headers });
}

export function proxy(request: NextRequest) {
  return handleLocale(withoutBrowserLanguage(request));
}

export const config = {
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
