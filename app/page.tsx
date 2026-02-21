import React, { Suspense } from 'react';
import { movieService, TMDB_CONFIG } from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';
import { MovieGridSkeleton, HeroSkeleton } from '@/components/Skeletons';
import { Play } from 'lucide-react';

// Server-side fetching (ISR: Incremental Static Regeneration)
// This page will be statically generated at build time
// and revalidated every 1 hour (defined in lib/tmdb.ts).
async function Hero() {
  const trending = await movieService.getTrending('day');
  const featured = trending.results[0];

  return (
    <div 
      className="hero" 
      style={{ backgroundImage: `url(${TMDB_CONFIG.image.backdrop(featured.backdrop_path)})` }}
    >
      <div className="hero-content">
        <h1 className="hero-title">{featured.title}</h1>
        <p style={{ marginBottom: '1.5rem', color: '#cbd5e1' }}>{featured.overview.substring(0, 160)}...</p>
        <button 
          style={{ 
            padding: '0.75rem 1.5rem', 
            background: 'var(--primary)', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer'
          }}
        >
          <Play size={18} fill="white" /> Watch Trailer
        </button>
      </div>
    </div>
  );
}

async function TrendingList() {
  const trending = await movieService.getTrending('week');
  
  return (
    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.5rem' }}>Trending Movies</h2>
      </div>
      <div className="movie-grid">
        {trending.results.slice(0, 12).map((movie: any) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

async function PopularList() {
  const popular = await movieService.getPopular();

  return (
    <section style={{ marginTop: '3rem' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Popular Right Now</h2>
      <div className="movie-grid">
        {popular.results.slice(0, 12).map((movie: any) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div>
      <Suspense fallback={<HeroSkeleton />}>
        <Hero />
      </Suspense>
      
      <Suspense fallback={<MovieGridSkeleton />}>
        <TrendingList />
      </Suspense>

      <Suspense fallback={<MovieGridSkeleton />}>
        <PopularList />
      </Suspense>
    </div>
  );
}
