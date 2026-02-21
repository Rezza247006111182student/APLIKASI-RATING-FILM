import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { WatchlistProvider } from '@/context/WatchlistContext';
import Link from 'next/link';
import { Film, Star, Home, Search } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MovieRate - TMDB Inspired App',
  description: 'A modern movie rating application with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <WatchlistProvider>
          <header>
            <div className="container nav-container">
              <Link href="/" className="logo">MOVIERATE</Link>
              <nav style={{ display: 'flex', gap: '2rem' }}>
                <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Home size={18} /> Home
                </Link>
                <Link href="/watchlist" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Star size={18} /> Watchlist
                </Link>
                <Link href="/search" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Search size={18} /> Search
                </Link>
              </nav>
            </div>
          </header>
          <main className="container">
            {children}
          </main>
          <footer style={{ padding: '4rem 0', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '4rem' }}>
            <p>&copy; 2026 MovieRate. Powered by TMDB API.</p>
          </footer>
        </WatchlistProvider>
      </body>
    </html>
  );
}
