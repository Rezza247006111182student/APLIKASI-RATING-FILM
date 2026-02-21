'use client';

import React, { useState, useEffect, useCallback } from 'react';
import useSWR from 'swr';
import MovieCard from '@/components/MovieCard';
import { MovieGridSkeleton } from '@/components/Skeletons';
import { Search as SearchIcon } from 'lucide-react';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Manual debounce implementation for performance optimization
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500); // 500ms delay

    return () => clearTimeout(timer);
  }, [query]);

  // Client-side fetching with SWR (Caching, Revalidation)
  const { data, error, isLoading } = useSWR(
    debouncedQuery ? `/api/search?q=${encodeURIComponent(debouncedQuery)}` : null,
    fetcher
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  return (
    <div style={{ paddingTop: '3rem' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto 3rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem', textAlign: 'center' }}>Search Movies</h1>
        <div style={{ position: 'relative' }}>
          <SearchIcon style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={20} />
          <input
            type="text"
            placeholder="Search for movies, actors, etc..."
            value={query}
            onChange={handleInputChange}
            style={{
              width: '100%',
              padding: '0.8rem 1rem 0.8rem 3rem',
              borderRadius: '2rem',
              border: 'none',
              backgroundColor: '#1e293b',
              color: 'white',
              fontSize: '1rem',
              outline: 'none',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          />
        </div>
      </div>

      {isLoading && <MovieGridSkeleton />}
      
      {data && data.results && data.results.length > 0 ? (
        <div className="movie-grid">
          {data.results.map((movie: any) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : debouncedQuery && !isLoading ? (
        <p style={{ textAlign: 'center', color: '#94a3b8' }}>No results found for "{debouncedQuery}".</p>
      ) : null}
      
      {error && <p style={{ color: '#ef4444', textAlign: 'center' }}>Error fetching search results. Please try again.</p>}
    </div>
  );
}
