import MovieCard from './MovieCard';

const MovieGrid = ({ movies, loading, error }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-amber-500/30 rounded-full animate-spin border-t-amber-500"></div>
          <div className="mt-4 text-gray-400 text-center">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[400px] text-center">
        <div className="text-6xl mb-4">🎬</div>
        <h3 className="text-xl text-gray-300 mb-2">No results found</h3>
        <p className="text-gray-500">Try searching for something else</p>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[400px] text-center">
        <div className="text-6xl mb-4">🍿</div>
        <h3 className="text-xl text-gray-300 mb-2">Start exploring</h3>
        <p className="text-gray-500">Search for your favorite movies and series</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
      {movies.map((movie) => (
        // Added key prop using movie.id which is unique from TMDB
        <MovieCard key={movie.id} item={movie} />
      ))}
    </div>
  );
};

export default MovieGrid;
