import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser, setAuthCookie, getClientIP } from '@/lib/auth';
import { setSecurityHeaders, VALIDATION_SCHEMAS, logSecurityEvent } from '@/lib/security';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parseResult = VALIDATION_SCHEMAS.LOGIN.safeParse(body);

    if (!parseResult.success) {
      const message = parseResult.error.errors[0]?.message || 'Données invalides';
      const response = NextResponse.json({ error: message }, { status: 400 });
      return setSecurityHeaders(response);
    }

    const { email, password } = parseResult.data;
    const ip = getClientIP(request);

    const auth = await authenticateUser(email, password, ip);
    if (!auth) {
      logSecurityEvent('Login failed', { email, ip }, 'warn');
      const response = NextResponse.json(
        { error: 'Email ou mot de passe incorrect' },
        { status: 401 }
      );
      return setSecurityHeaders(response);
    }

    const { user, token } = auth;

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        isAdmin: user.email === 'admin@afriquadis.com'
      }
    });

    setAuthCookie(response, token);
    logSecurityEvent('Login success', { userId: user.id, email: user.email, ip }, 'info');
    return setSecurityHeaders(response);

  } catch (error: any) {
    logSecurityEvent('Login exception', { error: error?.message }, 'error');
    const response = NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
    return setSecurityHeaders(response);
  }
}