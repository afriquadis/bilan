import { NextResponse } from 'next/server';
import Ably from 'ably/promises';

export async function GET() {
  try {
    const apiKey = process.env.ABLY_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'ABLY_API_KEY not configured' }, { status: 500 });
    }

    const client = new Ably.Rest(apiKey);
    const tokenRequest = await client.auth.createTokenRequest({ clientId: 'afriquadis-user' });
    return NextResponse.json(tokenRequest);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Ably token error' }, { status: 500 });
  }
}


