import React from 'react';
import { movieService, TMDB_CONFIG } from '@/lib/tmdb';
import Image from 'next/image';
import { Star, Calendar, Clock, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

// Server-side fetching for detailed page (SSR)
export default async function MovieDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  try {
    const movie = await movieService.getMovieDetail(id);

    return (
      <div style={{ paddingTop: '2rem' }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--primary)' }}>
          <ChevronLeft size={20} /> Back to Movies
        </Link>
        
        <div style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', minHeight: '500px', display: 'flex', alignItems: 'flex-end' }}>
          {/* Backdrop with Overlay */}
          <div 
            style={{ 
              position: 'absolute', 
              inset: 0, 
              backgroundImage: `url(${TMDB_CONFIG.image.backdrop(movie.backdrop_path)})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              zIndex: 1
            }} 
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #032541, transparent)', zIndex: 2 }} />
          
          <div style={{ position: 'relative', zIndex: 3, padding: '3rem', display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
            {/* Poster */}
            <div style={{ flexShrink: 0, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', borderRadius: '12px', overflow: 'hidden' }}>
              <Image 
                src={TMDB_CONFIG.image.poster(movie.poster_path)} 
                alt={movie.title} 
                width={300} 
                height={450}
                style={{ display: 'block' }}
              />
            </div>

            {/* Content */}
            <div style={{ flex: '1 1 500px' }}>
              <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                {movie.title} <span style={{ fontWeight: 400, opacity: 0.7 }}>({new Date(movie.release_date).getFullYear()})</span>
              </h1>
              
              <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', fontSize: '1rem', color: '#cbd5e1' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Calendar size={18} /> {movie.release_date}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Clock size={18} /> {movie.runtime} min
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--secondary)', fontWeight: 'bold' }}>
                  <Star size={18} fill="currentColor" /> {movie.vote_average.toFixed(1)} / 10
                </span>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', opacity: 0.9 }}>Overview</h3>
                <p style={{ fontSize: '1.1rem', lineHeight: 1.7, maxWidth: '800px' }}>{movie.overview}</p>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                {movie.genres.map((genre: any) => (
                  <span key={genre.id} style={{ padding: '0.5rem 1rem', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '2rem', fontSize: '0.875rem' }}>
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Movie Not Found</h1>
        <p>Sorry, we couldn't find the movie details you're looking for.</p>
        <Link href="/" style={{ color: 'var(--primary)', marginTop: '2rem', display: 'block' }}>Return to Homepage</Link>
      </div>
    );
  }
}
