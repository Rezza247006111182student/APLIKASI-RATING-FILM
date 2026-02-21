const API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const TMDB_CONFIG = {
  image: {
    poster: (path: string) => `${IMAGE_BASE_URL}/w500${path}`,
    backdrop: (path: string) => `${IMAGE_BASE_URL}/original${path}`,
    thumbnail: (path: string) => `${IMAGE_BASE_URL}/w300${path}`,
  }
};

async function fetchTMDB<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const apiKey = process.env.TMDB_API_KEY?.trim();
  
  if (!apiKey) {
    throw new Error('TMDB_API_KEY is missing from environment variables');
  }

  const url = `${BASE_URL}${endpoint}${endpoint.includes('?') ? '&' : '?'}api_key=${apiKey}`;
  
  const response = await fetch(url, {
    ...options,
    next: { revalidate: 3600 }, // Cache for 1 hour by default (ISR)
  });

  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export const movieService = {
  getPopular: (page = 1) => fetchTMDB<any>(`/movie/popular?page=${page}`),
  getTrending: (timeWindow: 'day' | 'week' = 'day') => fetchTMDB<any>(`/trending/movie/${timeWindow}`),
  getMovieDetail: (id: string) => fetchTMDB<any>(`/movie/${id}`),
  searchMovies: (query: string, page = 1) => fetchTMDB<any>(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`),
  getGenres: () => fetchTMDB<{ genres: any[] }>('/genre/movie/list'),
};
