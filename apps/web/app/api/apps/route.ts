import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/apiAuth';
export async function POST(req: Request) {
  try {
    const s = requireAuth(req as any);
    const b = await req.json();
    const app = await prisma.app.create({ data: { ownerId: s.userId, name: b.name, template: b.template, configJson: b.configJson } });
    return NextResponse.json({ id: app.id });
  } catch (e:any) { return NextResponse.json({ error: e?.message || 'Errore' }, { status: 400 }); }
}
