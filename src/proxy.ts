import { NextRequest, NextResponse } from 'next/server';

const rotasPublicas = ['/login', '/registro'];

export function proxy(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const pathname = request.nextUrl.pathname;

  const ehRotaPublica = rotasPublicas.some((rota) =>
    pathname.startsWith(rota)
  );

  if (!token && !ehRotaPublica) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (token && ehRotaPublica) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};