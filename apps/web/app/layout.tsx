import './globals.css';
import Header from '../components/Header';
export const metadata = {
  title: 'Restaurant App Factory',
  description: 'Crea la tua app per ristorante in pochi minuti',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it"><body><Header /><main className="container my-8">{children}</main></body></html>
  );
}
