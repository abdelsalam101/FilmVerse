import { Link, useLocation, useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';

const Navbar = ({ onSearch, activeFilter, setActiveFilter }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const handleLogoClick = () => {
    // Reset search and filters when clicking logo
    if (onSearch) onSearch('');
    if (setActiveFilter) setActiveFilter('');
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900/95 via-slate-800/95 to-slate-900/95 backdrop-blur-md border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Clickable to go home */}
          <button 
            onClick={handleLogoClick}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <div className="text-3xl">🎬</div>
            <span className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent tracking-wider">
              FilmVerse
            </span>
          </button>

          {/* Search & Filters - Only show on home */}
          {isHome && (
            <div className="flex items-center space-x-4">
              <SearchBar onSearch={onSearch} />
              
              {/* Filter Buttons */}
              <div className="flex space-x-2">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeFilter === 'all'
                      ? 'bg-amber-500 text-slate-900'
                      : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveFilter('movie')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeFilter === 'movie'
                      ? 'bg-amber-500 text-slate-900'
                      : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50'
                  }`}
                >
                  🎥 Movies
                </button>
                <button
                  onClick={() => setActiveFilter('tv')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeFilter === 'tv'
                      ? 'bg-amber-500 text-slate-900'
                      : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50'
                  }`}
                >
                  📺 Series
                </button>
              </div>
            </div>
          )}

          {/* Back button for details page */}
          {!isHome && (
            <Link
              to="/"
              className="px-4 py-2 bg-amber-500 text-slate-900 rounded-full font-medium hover:bg-amber-400 transition-all duration-300"
            >
              ← Back to Home
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
