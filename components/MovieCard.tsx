'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TMDB_CONFIG } from '@/lib/tmdb';
import { Movie } from '@/types/movie';
import { Star, Plus, Check } from 'lucide-react';
import { useWatchlist } from '@/context/WatchlistContext';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const inWatchlist = isInWatchlist(movie.id);

  const toggleWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <Link href={`/movie/${movie.id}`} className="movie-card">
      <div className="relative">
        <Image
          src={TMDB_CONFIG.image.poster(movie.poster_path)}
          alt={movie.title}
          width={200}
          height={300}
          priority={false}
          className="rounded-t-lg transition-opacity duration-300"
          loading="lazy"
        />
        <div className="rating-badge">
          <Star size={12} fill="currentColor" /> {movie.vote_average.toFixed(1)}
        </div>
        <button 
          onClick={toggleWatchlist}
          className="absolute top-2 left-2 p-1.5 bg-black/50 hover:bg-black/80 rounded-full transition-colors z-10"
        >
          {inWatchlist ? <Check size={16} className="text-secondary" /> : <Plus size={16} />}
        </button>
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.title}</h3>
        <p className="movie-card-date">
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
        </p>
      </div>
    </Link>
  );
};

// Memoize the component to prevent re-renders when parent state changes
// but the movie data remains the same.
export default React.memo(MovieCard);
