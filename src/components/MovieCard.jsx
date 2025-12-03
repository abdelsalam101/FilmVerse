import { Link } from 'react-router-dom';
import { getImageUrl } from '../services/api';

const MovieCard = ({ item }) => {
  // Guard clause - return null if item is undefined
  if (!item) return null;

  // Determine if it's a movie based on media_type OR presence of 'title' (movies have title, TV has name)
  const isMovie = item.media_type === 'movie' || (item.title && !item.name);
  const title = item.title || item.name || 'Unknown Title';
  const releaseDate = item.release_date || item.first_air_date;
  const year = releaseDate ? releaseDate.split('-')[0] : 'N/A';
  const mediaType = isMovie ? 'movie' : 'tv';
  
  const posterUrl = getImageUrl(item.poster_path) || 
    'https://via.placeholder.com/300x450?text=No+Poster';

  return (
    <Link to={`/${mediaType}/${item.id}`}>
      <div className="group relative overflow-hidden rounded-xl bg-slate-800 card-hover transition-all duration-500 cursor-pointer">
        {/* Poster Image */}
        <div className="aspect-[2/3] overflow-hidden">
          <img
            src={posterUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        </div>

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
          <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            {/* Title */}
            <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
              {title}
            </h3>
            
            {/* Year & Type Badge */}
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-amber-400 font-medium">{year}</span>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                isMovie 
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                  : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
              }`}>
                {isMovie ? '🎥 Movie' : '📺 Series'}
              </span>
            </div>

            {/* Rating */}
            {item.vote_average > 0 && (
              <div className="flex items-center space-x-1 mb-3">
                <span className="text-yellow-400">⭐</span>
                <span className="text-white font-medium">
                  {item.vote_average.toFixed(1)}
                </span>
              </div>
            )}

            {/* View Details Button */}
            <div className="flex items-center text-amber-400 text-sm font-medium">
              <span>View Details</span>
              <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Type Badge (Always Visible) */}
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 text-xs font-bold rounded-md backdrop-blur-sm ${
            isMovie 
              ? 'bg-blue-500/80 text-white' 
              : 'bg-purple-500/80 text-white'
          }`}>
            {isMovie ? 'MOVIE' : 'TV'}
          </span>
        </div>

        {/* Rating Badge */}
        {item.vote_average > 0 && (
          <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 backdrop-blur-sm rounded-md">
            <span className="text-yellow-400 text-sm font-bold">
              ⭐ {item.vote_average.toFixed(1)}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default MovieCard;
