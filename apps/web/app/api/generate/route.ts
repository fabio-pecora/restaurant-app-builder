import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/apiAuth';
import { writeFile } from 'fs/promises';
import path from 'path';
export async function POST(req: Request) {
  try {
    requireAuth(req as any);
    const body = await req.json();
    const config = body.config;
    const slug = (config.name || 'restaurant-app').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
    const genDir = path.join(process.cwd(), '../../packages/generator');
    await writeFile(path.join(genDir, 'input.json'), JSON.stringify({ slug, config }, null, 2), 'utf-8');
    return NextResponse.json({ ok: true, slug });
  } catch (e:any) { return NextResponse.json({ error: e?.message || 'Errore' }, { status: 400 }); }
}
