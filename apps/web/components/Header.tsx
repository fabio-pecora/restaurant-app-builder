'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const active = (p: string) => pathname?.startsWith(p) ? 'font-semibold' : '';
  return (
    <header className="border-b bg-white">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-semibold">Restaurant App Factory</Link>
        <nav className="flex gap-4">
          <Link href="/builder" className={active('/builder')}>Builder</Link>
          <Link href="/profile" className={active('/profile')}>Profilo</Link>
          <Link href="/auth/login" className={active('/auth/login')}>Accedi</Link>
          <Link href="/auth/register" className={active('/auth/register')}>Registrati</Link>
        </nav>
      </div>
    </header>
  );
}
