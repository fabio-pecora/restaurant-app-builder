import { NextRequest } from 'next/server';
import { verifyToken } from './auth';
export function requireAuth(req: NextRequest) {
  const header = req.headers.get('authorization');
  const token = header?.startsWith('Bearer ') ? header.slice(7) : null;
  const session = token ? verifyToken(token) : null;
  if (!session) throw new Error('Unauthorized');
  return session;
}
