import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/apiAuth';
export async function POST(req: Request) {
  try { requireAuth(req as any); return NextResponse.json({ paid: true, message: 'Pagamento test OK' }); }
  catch { return NextResponse.json({ error: 'Unauthorized' }, { status: 401 }); }
}
