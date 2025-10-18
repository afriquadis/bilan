import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const isAdmin = request.cookies.get('admin_auth')?.value === '1';
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Données factices; en prod, interroger la base via Prisma
    const users = [
      { id: '1', name: 'Admin AFRIQUADIS', email: 'admin@afriquadis.com', phone: '+228 92543376', createdAt: new Date().toISOString(), lastLogin: new Date().toISOString() },
      { id: '2', name: 'Utilisateur Test', email: 'test@afriquadis.com', phone: '+228 12345678', createdAt: new Date().toISOString(), lastLogin: new Date().toISOString() },
    ];

    return NextResponse.json({ users }, { status: 200 });
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
