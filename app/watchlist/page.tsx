'use client';

import React from 'react';
import { useWatchlist } from '@/context/WatchlistContext';
import MovieCard from '@/components/MovieCard';
import Link from 'next/link';
import { Star } from 'lucide-react';

export default function WatchlistPage() {
  const { watchlist } = useWatchlist();

  return (
    <div style={{ paddingTop: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Star size={32} fill="var(--secondary)" className="text-secondary" />
        <h1 style={{ fontSize: '2rem' }}>My Watchlist</h1>
        <span style={{ padding: '0.2rem 0.8rem', background: 'rgba(255,255,255,0.1)', borderRadius: '1rem', fontSize: '0.9rem' }}>
          {watchlist.length} Movies
        </span>
      </div>

      {watchlist.length === 0 ? (
        <div style={{ padding: '8rem 0', textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '20px' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Your watchlist is empty</h2>
          <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Start adding movies you want to watch later!</p>
          <Link href="/" style={{ padding: '0.75rem 2rem', background: 'var(--primary)', color: 'white', borderRadius: '4px', fontWeight: 'bold' }}>
            Discover Movies
          </Link>
        </div>
      ) : (
        <div className="movie-grid">
          {watchlist.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
