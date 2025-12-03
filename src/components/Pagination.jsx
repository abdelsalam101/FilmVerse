const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  // Don't show pagination if only 1 page
  if (totalPages <= 1) return null;

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    
    // Adjust start if we're near the end
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      {/* Previous Button - Hidden on first page */}
      {currentPage > 1 && (
        <button
          onClick={handlePrevious}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-gray-300 hover:bg-slate-700 hover:border-amber-500/50 hover:text-amber-400 transition-all duration-300"
        >
          <svg 
            className="w-5 h-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M15 19l-7-7 7-7" 
            />
          </svg>
          <span className="hidden sm:inline">Previous</span>
        </button>
      )}

      {/* First page + ellipsis */}
      {getPageNumbers()[0] > 1 && (
        <>
          <button
            onClick={() => {
              onPageChange(1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 text-gray-300 hover:bg-slate-700 hover:border-amber-500/50 hover:text-amber-400 transition-all duration-300"
          >
            1
          </button>
          {getPageNumbers()[0] > 2 && (
            <span className="text-gray-500 px-2">...</span>
          )}
        </>
      )}

      {/* Page Numbers */}
      {getPageNumbers().map((page) => (
        <button
          key={page}
          onClick={() => {
            onPageChange(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`w-10 h-10 rounded-lg font-medium transition-all duration-300 ${
            currentPage === page
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900 shadow-lg shadow-amber-500/25'
              : 'bg-slate-800 border border-slate-700 text-gray-300 hover:bg-slate-700 hover:border-amber-500/50 hover:text-amber-400'
          }`}
        >
          {page}
        </button>
      ))}

      {/* Last page + ellipsis */}
      {getPageNumbers()[getPageNumbers().length - 1] < totalPages && (
        <>
          {getPageNumbers()[getPageNumbers().length - 1] < totalPages - 1 && (
            <span className="text-gray-500 px-2">...</span>
          )}
          <button
            onClick={() => {
              onPageChange(totalPages);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 text-gray-300 hover:bg-slate-700 hover:border-amber-500/50 hover:text-amber-400 transition-all duration-300"
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next Button - Hidden on last page */}
      {currentPage < totalPages && (
        <button
          onClick={handleNext}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-gray-300 hover:bg-slate-700 hover:border-amber-500/50 hover:text-amber-400 transition-all duration-300"
        >
          <span className="hidden sm:inline">Next</span>
          <svg 
            className="w-5 h-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        </button>
      )}

      {/* Page Info */}
      <div className="hidden md:flex items-center ml-4 px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
        <span className="text-gray-400 text-sm">
          Page <span className="text-amber-400 font-medium">{currentPage}</span> of{' '}
          <span className="text-white font-medium">{totalPages}</span>
        </span>
      </div>
    </div>
  );
};

export default Pagination;
