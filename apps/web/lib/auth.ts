import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { prisma } from './prisma';
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
export type Session = { userId: string, email: string };

export async function register(email: string, password: string) {
  const hash = await bcrypt.hash(password, 10);
  return prisma.user.create({ data: { email, password: hash } });
}
export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error('Credenziali non valide');
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw new Error('Credenziali non valide');
  const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
  return { token, user };
}
export function verifyToken(token: string): Session | null {
  try { return jwt.verify(token, JWT_SECRET) as Session; } catch { return null; }
}
