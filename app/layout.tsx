import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Remotes — Universal AC Remote Controls',
  description: 'Premium universal AC remote controls. Compatible with all major brands. Simple, reliable, and built to last.',
  keywords: 'AC remote, universal remote control, air conditioner remote, replacement remote',
  openGraph: {
    title: 'Remotes — Universal AC Remote Controls',
    description: 'Premium universal AC remote controls compatible with all major brands.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <header className="border-b border-brand-border bg-white sticky top-0 z-50">
          <div className="max-w-content mx-auto section-padding flex items-center justify-between h-16">
            <a href="/" className="text-xl font-semibold tracking-tight text-brand-primary">
              REMOTES
            </a>
            <nav className="hidden sm:flex items-center gap-8">
              <a href="/#products" className="text-sm text-brand-muted hover:text-brand-primary transition-colors">Products</a>
              <a href="/#compatibility" className="text-sm text-brand-muted hover:text-brand-primary transition-colors">Compatibility</a>
              <a href="/#contact" className="text-sm text-brand-muted hover:text-brand-primary transition-colors">Contact</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-brand-border mt-24">
          <div className="max-w-content mx-auto section-padding py-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-brand-muted">© {new Date().getFullYear()} Remotes. All rights reserved.</p>
            <p className="text-sm text-brand-muted">Reliable AC Remote Controls</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
