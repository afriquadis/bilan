import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const isAdmin = request.cookies.get('admin_auth')?.value === '1';
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Données factices pour le tableau de bord
    const stats = {
      totalUsers: 42,
      newUsersToday: 3,
      totalDiagnostics: 127,
      totalOrders: 12,
    };

    return NextResponse.json({ stats }, { status: 200 });
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
