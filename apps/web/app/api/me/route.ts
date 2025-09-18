import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/apiAuth';
export async function GET(req: Request) {
  try { const s = requireAuth(req as any); const u = await prisma.user.findUnique({ where: { id: s.userId } }); if (!u) return NextResponse.json({ error: 'Not found' }, { status: 404 }); return NextResponse.json({ id: u.id, email: u.email, business: u.business, payment: u.payment }); }
  catch { return NextResponse.json({ error: 'Unauthorized' }, { status: 401 }); }
}
export async function PUT(req: Request) {
  try { const s = requireAuth(req as any); const b = await req.json(); await prisma.user.update({ where: { id: s.userId }, data: { business: b.business, payment: b.payment }}); return NextResponse.json({ ok: true }); }
  catch { return NextResponse.json({ error: 'Unauthorized' }, { status: 401 }); }
}
