import { useState, useEffect } from 'react';
import MovieGrid from '../components/MovieGrid';
import Pagination from '../components/Pagination';
import { 
  searchMovies, 
  searchTVShows, 
  searchMulti,
  getPopularMovies, 
  getPopularTVShows,
  getTrending 
} from '../services/api';

const Home = ({ searchQuery, activeFilter }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentSearch, setCurrentSearch] = useState('');
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Reset to page 1 when search or filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeFilter]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        let data;

        if (searchQuery) {
          // Search mode
          if (activeFilter === 'movie') {
            data = await searchMovies(searchQuery, currentPage);
            setItems(data.results.map(item => ({ ...item, media_type: 'movie' })));
          } else if (activeFilter === 'tv') {
            data = await searchTVShows(searchQuery, currentPage);
            setItems(data.results.map(item => ({ ...item, media_type: 'tv' })));
          } else {
            data = await searchMulti(searchQuery, currentPage);
            // Filter out people from results
            setItems(data.results.filter(item => item.media_type !== 'person'));
          }
          setCurrentSearch(searchQuery);
        } else {
          // Default/Browse mode
          if (activeFilter === 'movie') {
            data = await getPopularMovies(currentPage);
            setItems(data.results.map(item => ({ ...item, media_type: 'movie' })));
            setCurrentSearch('Popular Movies');
          } else if (activeFilter === 'tv') {
            data = await getPopularTVShows(currentPage);
            setItems(data.results.map(item => ({ ...item, media_type: 'tv' })));
            setCurrentSearch('Popular TV Shows');
          } else {
            data = await getTrending('week', currentPage);
            setItems(data.results.filter(item => item.media_type !== 'person'));
            setCurrentSearch('Trending');
          }
        }

        // Set total pages (TMDB limits to 500 pages max)
        setTotalPages(Math.min(data.total_pages || 1, 500));
      } catch (err) {
        setError('Failed to fetch content');
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [searchQuery, activeFilter, currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Discover Your Next
          <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent"> Favorite </span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Explore thousands of movies and TV series. Find ratings, cast, plot details and more.
        </p>
      </div>

      {/* Results Section */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            {searchQuery ? `Results for "${currentSearch}"` : currentSearch}
            {activeFilter && activeFilter !== 'all' && (
              <span className="ml-2 text-amber-400 text-lg">
                ({activeFilter === 'movie' ? 'Movies' : 'TV Shows'})
              </span>
            )}
          </h2>
          {items.length > 0 && (
            <span className="text-gray-400">{items.length} results</span>
          )}
        </div>

        <MovieGrid movies={items} loading={loading} error={error} />

        {/* Pagination */}
        {!loading && !error && items.length > 0 && (
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </section>
    </main>
  );
};

export default Home;
