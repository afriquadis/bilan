import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { prisma } from '@/lib/prisma';
import { SECURITY_CONFIG, logSecurityEvent, sanitizeInput } from '@/lib/security';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();
    const normalizedEmail = sanitizeInput(String(email || '').trim().toLowerCase());

    if (!normalizedEmail) {
      return NextResponse.json({ error: 'Email requis' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });

    // Toujours répondre de façon neutre pour ne pas révéler l'existence du compte
    const genericResponse = NextResponse.json({ message: 'Si un compte existe, un email a été envoyé.' });

    if (!user) {
      logSecurityEvent('Password reset requested for non-existing email', { email: normalizedEmail }, 'warn');
      return genericResponse;
    }

    const token = jwt.sign(
      { uid: user.id, ts: Date.now() },
      SECURITY_CONFIG.JWT_SECRET,
      { expiresIn: '1h' }
    );

    const baseUrl = process.env.NEXTAUTH_URL || `${request.nextUrl.protocol}//${request.nextUrl.host}`;
    const resetUrl = `${baseUrl}/reset-password?token=${encodeURIComponent(token)}`;

    // Envoi email si SMTP configuré, sinon log
    try {
      const smtpHost = process.env.SMTP_HOST;
      if (smtpHost) {
        const nodemailer = await import('nodemailer');
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: false,
          auth: process.env.SMTP_USER && process.env.SMTP_PASSWORD ? {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD,
          } : undefined,
        });

        await transporter.sendMail({
          from: process.env.SMTP_USER || 'no-reply@afriquadis.com',
          to: normalizedEmail,
          subject: 'Réinitialisation du mot de passe',
          text: `Bonjour,\n\nPour réinitialiser votre mot de passe, cliquez sur le lien: ${resetUrl}\n\nCe lien expire dans 1 heure.`,
          html: `<p>Bonjour,</p><p>Pour réinitialiser votre mot de passe, cliquez sur le lien ci-dessous (valide 1h):</p><p><a href="${resetUrl}">${resetUrl}</a></p>`
        });
      } else {
        logSecurityEvent('Password reset email (dev mode)', { email: normalizedEmail, resetUrl }, 'info');
      }
    } catch (e) {
      logSecurityEvent('Password reset email sending failed', { email: normalizedEmail, error: String(e) }, 'error');
      // On continue de répondre de manière générique
    }

    return genericResponse;
  } catch (error) {
    logSecurityEvent('Forgot password error', { error: String(error) }, 'error');
    return NextResponse.json({ error: 'Erreur interne' }, { status: 500 });
  }
}


