import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails, getTVDetails, getImageUrl } from '../services/api';

const MovieDetails = () => {
  const { id, type } = useParams();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        let data;
        if (type === 'movie') {
          data = await getMovieDetails(id);
        } else {
          data = await getTVDetails(id);
        }
        setDetails(data);
      } catch (err) {
        setError('Failed to fetch details');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id, type]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center pt-20">
        <div className="w-16 h-16 border-4 border-amber-500/30 rounded-full animate-spin border-t-amber-500"></div>
      </div>
    );
  }

  if (error || !details) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center pt-20">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl text-white mb-2">Something went wrong</h2>
        <p className="text-gray-400">{error || 'Content not found'}</p>
      </div>
    );
  }

  const isMovie = type === 'movie';
  const title = isMovie ? details.title : details.name;
  const releaseDate = isMovie ? details.release_date : details.first_air_date;
  const runtime = isMovie 
    ? `${details.runtime} min` 
    : `${details.number_of_seasons} Season${details.number_of_seasons > 1 ? 's' : ''}`;
  
  const posterUrl = getImageUrl(details.poster_path, 'w500') || 
    'https://via.placeholder.com/400x600?text=No+Poster';
  const backdropUrl = getImageUrl(details.backdrop_path, 'original');

  // Get director/creator
  const director = isMovie 
    ? details.credits?.crew?.find(c => c.job === 'Director')?.name 
    : details.created_by?.map(c => c.name).join(', ');

  // Get cast
  const cast = details.credits?.cast?.slice(0, 6).map(c => c.name).join(', ');

  return (
    <main className="pt-20 pb-12 min-h-screen">
      {/* Backdrop */}
      {backdropUrl && (
        <div 
          className="absolute inset-0 h-[500px] opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/80 to-slate-900"></div>
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Poster */}
          <div className="flex-shrink-0">
            <img
              src={posterUrl}
              alt={title}
              className="w-full lg:w-80 rounded-2xl shadow-2xl cinematic-glow"
            />
          </div>

          {/* Details */}
          <div className="flex-1 text-white">
            {/* Title & Year */}
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              {title}
            </h1>
            
            {/* Tagline */}
            {details.tagline && (
              <p className="text-gray-400 italic text-lg mb-4">"{details.tagline}"</p>
            )}

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-amber-400 text-xl">{releaseDate?.split('-')[0]}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gray-500"></span>
              <span className="text-gray-300">{runtime}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gray-500"></span>
              <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                isMovie 
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                  : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
              }`}>
                {isMovie ? 'MOVIE' : 'TV SERIES'}
              </span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {details.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 bg-slate-700/50 rounded-full text-sm text-gray-300 border border-slate-600"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Ratings */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {details.vote_average > 0 && (
                <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
                  <div className="text-2xl font-bold text-amber-400">
                    ⭐ {details.vote_average.toFixed(1)}
                  </div>
                  <div className="text-sm text-gray-400">
                    TMDB ({details.vote_count?.toLocaleString()} votes)
                  </div>
                </div>
              )}
              {details.popularity && (
                <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
                  <div className="text-2xl font-bold text-green-400">
                    📈 {Math.round(details.popularity)}
                  </div>
                  <div className="text-sm text-gray-400">Popularity</div>
                </div>
              )}
              {details.status && (
                <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
                  <div className="text-2xl font-bold text-blue-400">
                    {details.status === 'Released' || details.status === 'Ended' ? '✅' : '🔄'}
                  </div>
                  <div className="text-sm text-gray-400">{details.status}</div>
                </div>
              )}
            </div>

            {/* Overview */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-3 text-amber-400">Overview</h2>
              <p className="text-gray-300 leading-relaxed text-lg">{details.overview}</p>
            </div>

            {/* Info Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {director && (
                <InfoBlock label={isMovie ? "Director" : "Created By"} value={director} />
              )}
              {cast && (
                <InfoBlock label="Cast" value={cast} />
              )}
              {details.original_language && (
                <InfoBlock label="Language" value={details.original_language.toUpperCase()} />
              )}
              {details.production_countries?.length > 0 && (
                <InfoBlock 
                  label="Country" 
                  value={details.production_countries.map(c => c.name).join(', ')} 
                />
              )}
              {details.budget > 0 && (
                <InfoBlock label="Budget" value={`$${details.budget.toLocaleString()}`} />
              )}
              {details.revenue > 0 && (
                <InfoBlock label="Revenue" value={`$${details.revenue.toLocaleString()}`} highlight />
              )}
              {!isMovie && details.number_of_episodes && (
                <InfoBlock label="Episodes" value={details.number_of_episodes} />
              )}
              {!isMovie && details.networks?.length > 0 && (
                <InfoBlock label="Network" value={details.networks.map(n => n.name).join(', ')} />
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

const InfoBlock = ({ label, value, highlight }) => (
  <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
    <div className="text-sm text-gray-500 mb-1">{label}</div>
    <div className={`${highlight ? 'text-amber-400' : 'text-gray-200'}`}>
      {value}
    </div>
  </div>
);

export default MovieDetails;
