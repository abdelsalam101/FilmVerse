import axios from 'axios';

// Use environment variable - Vite requires VITE_ prefix
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || 'b26c5b9e5e6979f18b02d477883199c2';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Debug: Check if API key is loaded (remove in production)
console.log('API Key loaded:', API_KEY ? 'Yes' : 'No');

// Image URL helper
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

// Search movies
export const searchMovies = async (query, page = 1) => {
  try {
    const response = await tmdbApi.get('/search/movie', {
      params: { query, page },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching movies:', error);
    throw error;
  }
};

// Search TV shows
export const searchTVShows = async (query, page = 1) => {
  try {
    const response = await tmdbApi.get('/search/tv', {
      params: { query, page },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching TV shows:', error);
    throw error;
  }
};

// Search both movies and TV
export const searchMulti = async (query, page = 1) => {
  try {
    const response = await tmdbApi.get('/search/multi', {
      params: { query, page },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching:', error);
    throw error;
  }
};

// Get popular movies
export const getPopularMovies = async (page = 1) => {
  try {
    const response = await tmdbApi.get('/movie/popular', {
      params: { page },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    throw error;
  }
};

// Get popular TV shows
export const getPopularTVShows = async (page = 1) => {
  try {
    const response = await tmdbApi.get('/tv/popular', {
      params: { page },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching popular TV shows:', error);
    throw error;
  }
};

// Get trending (movies + TV)
export const getTrending = async (timeWindow = 'week', page = 1) => {
  try {
    const response = await tmdbApi.get(`/trending/all/${timeWindow}`, {
      params: { page },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching trending:', error);
    throw error;
  }
};


// Get movie details
export const getMovieDetails = async (movieId) => {
  try {
    const response = await tmdbApi.get(`/movie/${movieId}`, {
      params: { append_to_response: 'credits,videos,similar' },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
};

// Get TV show details
export const getTVDetails = async (tvId) => {
  try {
    const response = await tmdbApi.get(`/tv/${tvId}`, {
      params: { append_to_response: 'credits,videos,similar' },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching TV details:', error);
    throw error;
  }
};

export default tmdbApi;
