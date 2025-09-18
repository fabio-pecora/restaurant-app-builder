import { NextResponse } from 'next/server';
import { z } from 'zod';
import { register } from '@/lib/auth';
const bodySchema = z.object({ email: z.string().email(), password: z.string().min(6) });
export async function POST(req: Request) {
  const body = await req.json();
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Dati non validi' }, { status: 400 });
  try { await register(parsed.data.email, parsed.data.password); return NextResponse.json({ ok: true }); }
  catch (e: any) { return NextResponse.json({ error: e?.message || 'Errore' }, { status: 400 }); }
}
