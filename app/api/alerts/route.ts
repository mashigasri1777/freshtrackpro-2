import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { generateAlerts, acknowledgeAlert } from '@/lib/store';

async function authenticate(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  if (!token) return null;
  return await verifyToken(token);
}

export async function GET(request: NextRequest) {
  const user = await authenticate(request);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const alerts = await generateAlerts();
  return NextResponse.json({ alerts });
}

export async function POST(request: NextRequest) {
  const user = await authenticate(request);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { alertId } = await request.json();
  await acknowledgeAlert(alertId);
  return NextResponse.json({ success: true });
}
