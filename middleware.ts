import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Rotas públicas que não precisam de autenticação
  const publicRoutes = ['/login', '/api/auth', '/api/readings', '/api/status', '/api/musics/suggestions', '/api/workflow', '/api/mass-suggestions'];
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));

  // Rotas de API que precisam de autenticação
  const protectedApiRoutes = ['/api/musics', '/api/musicians'];
  const isProtectedApiRoute = protectedApiRoutes.some(route => pathname.startsWith(route));

  // Rotas de páginas que precisam de autenticação
  const protectedPageRoutes = ['/musicas', '/repertorio', '/usuarios', '/relatorios', '/configuracoes'];
  const isProtectedPageRoute = protectedPageRoutes.some(route => pathname.startsWith(route));

  // Se é rota pública, permitir acesso
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Verificar token JWT
  const token = await getToken({ 
    req: request, 
    secret: process.env.NEXTAUTH_SECRET 
  });

  // Se não tem token e é rota protegida, redirecionar para login
  if (!token && (isProtectedApiRoute || isProtectedPageRoute)) {
    if (isProtectedApiRoute) {
      return NextResponse.json(
        { error: 'Unauthorized', message: 'Token de autenticação necessário' },
        { status: 401 }
      );
    } else {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Adicionar headers de segurança
  const response = NextResponse.next();
  
  // Security Headers
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  
  // Content Security Policy
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:;"
  );

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
};
