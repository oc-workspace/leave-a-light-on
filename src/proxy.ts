import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from './i18n/routing';
import { isAuthorized } from './lib/access';

const handleLocale = createMiddleware(routing);
const ACCESS_USER = 'lamp';

export default function proxy(request: NextRequest) {
  // 设置了 SITE_PASSWORD 时，整站（含静态资源）都需要密码。正式公开时不设即可。
  const password = process.env.SITE_PASSWORD;
  if (password && !isAuthorized(request.headers.get('authorization'), ACCESS_USER, password)) {
    return new NextResponse('Authentication required', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="leave-a-light-on", charset="UTF-8"', 'Cache-Control': 'no-store' },
    });
  }
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/_next') || pathname.includes('.')) return NextResponse.next();
  return handleLocale(request);
}

export const config = { matcher: '/:path*' };
