'use client';

import React from 'react';

export const MovieGridSkeleton: React.FC = () => {
  return (
    <div className="movie-grid">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="movie-card flex flex-col gap-4">
          <div className="w-full aspect-[2/3] bg-slate-800 animate-pulse rounded-lg" />
          <div className="h-4 bg-slate-800 animate-pulse rounded w-3/4" />
          <div className="h-3 bg-slate-800 animate-pulse rounded w-1/2" />
        </div>
      ))}
    </div>
  );
};

export const HeroSkeleton: React.FC = () => {
  return (
    <div className="hero animate-pulse bg-slate-800 flex items-center p-8">
      <div className="max-w-2xl">
        <div className="h-12 bg-slate-700 rounded w-full mb-4" />
        <div className="h-4 bg-slate-700 rounded w-1/2" />
      </div>
    </div>
  );
};
