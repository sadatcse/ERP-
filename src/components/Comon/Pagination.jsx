import React from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';

const Pagination = ({ 
  currentPage, 
  totalPages, 
  totalItems, 
  itemsPerPage, 
  onPageChange,
  variant = 'classic' 
}) => {
  if (totalPages <= 1 || totalItems === 0) return null;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  // Helper for Pills ellipsis truncation
  const getPillPages = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      if (start > 2) {
        pages.push('left-ellipsis');
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (end < totalPages - 1) {
        pages.push('right-ellipsis');
      }

      pages.push(totalPages);
    }
    return pages;
  };

  const renderPaginationContent = () => {
    switch (variant) {
      case 'pills': {
        return (
          <ul className="flex items-center gap-1.5">
            <li>
              <button 
                onClick={() => onPageChange(currentPage - 1)} 
                disabled={currentPage === 1} 
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-brand-primary/10 transition disabled:opacity-40 border border-brand-beige/50 dark:border-brand-dark-grey/50 bg-white dark:bg-brand-dark-grey text-brand-charcoal dark:text-brand-offwhite cursor-pointer"
                aria-label="Previous"
              >
                <HiChevronLeft className="w-4 h-4" />
              </button>
            </li>
            {getPillPages().map((page, idx) => {
              if (page === 'left-ellipsis' || page === 'right-ellipsis') {
                return (
                  <li key={`ellipsis-${idx}`} className="px-1.5 text-brand-sage font-black text-sm tracking-wide select-none">
                    ...
                  </li>
                );
              }
              return (
                <li key={page}>
                  <button 
                    onClick={() => onPageChange(page)} 
                    className={`w-9 h-9 flex items-center justify-center rounded-full transition font-semibold text-sm cursor-pointer ${
                      currentPage === page 
                        ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20' 
                        : 'hover:bg-brand-primary/10 bg-white dark:bg-brand-dark-grey border border-brand-beige/50 dark:border-brand-dark-grey/50 text-brand-charcoal dark:text-brand-offwhite'
                    }`}
                  >
                    {page}
                  </button>
                </li>
              );
            })}
            <li>
              <button 
                onClick={() => onPageChange(currentPage + 1)} 
                disabled={currentPage === totalPages} 
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-brand-primary/10 transition disabled:opacity-40 border border-brand-beige/50 dark:border-brand-dark-grey/50 bg-white dark:bg-brand-dark-grey text-brand-charcoal dark:text-brand-offwhite cursor-pointer"
                aria-label="Next"
              >
                <HiChevronRight className="w-4 h-4" />
              </button>
            </li>
          </ul>
        );
      }

      case 'dots': {
        return (
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onPageChange(currentPage - 1)} 
              disabled={currentPage === 1} 
              className="p-1 disabled:opacity-40 text-brand-sage hover:text-brand-primary transition cursor-pointer"
              aria-label="Previous"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div className="flex items-center gap-2.5">
              {pageNumbers.map(number => (
                <button
                  key={number}
                  onClick={() => onPageChange(number)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentPage === number 
                      ? 'bg-brand-primary scale-125 shadow-sm shadow-brand-primary/25' 
                      : 'bg-brand-beige dark:bg-brand-dark-grey hover:bg-brand-sage'
                  }`}
                  aria-label={`Page ${number}`}
                />
              ))}
            </div>
            <button 
              onClick={() => onPageChange(currentPage + 1)} 
              disabled={currentPage === totalPages} 
              className="p-1 disabled:opacity-40 text-brand-sage hover:text-brand-primary transition cursor-pointer"
              aria-label="Next"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        );
      }

      case 'bordered': {
        return (
          <div className="flex items-center gap-2">
            <button 
              onClick={() => onPageChange(currentPage - 1)} 
              disabled={currentPage === 1} 
              className="w-10 h-10 flex items-center justify-center border border-brand-beige dark:border-brand-beige/20 hover:border-brand-primary hover:bg-brand-primary/5 rounded-lg disabled:opacity-40 text-brand-charcoal dark:text-brand-offwhite transition cursor-pointer"
              aria-label="Previous"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
            </button>
            {pageNumbers.map(number => (
              <button 
                key={number} 
                onClick={() => onPageChange(number)} 
                className={`w-10 h-10 rounded-lg border font-bold text-sm transition-all duration-300 cursor-pointer ${
                  currentPage === number 
                    ? 'border-brand-primary bg-brand-primary text-white shadow-sm shadow-brand-primary/10' 
                    : 'border-brand-beige dark:border-brand-beige/20 hover:border-brand-primary hover:bg-brand-primary/5 text-brand-charcoal dark:text-brand-offwhite'
                }`}
              >
                {number}
              </button>
            ))}
            <button 
              onClick={() => onPageChange(currentPage + 1)} 
              disabled={currentPage === totalPages} 
              className="w-10 h-10 flex items-center justify-center border border-brand-beige dark:border-brand-beige/20 hover:border-brand-primary hover:bg-brand-primary/5 rounded-lg disabled:opacity-40 text-brand-charcoal dark:text-brand-offwhite transition cursor-pointer"
              aria-label="Next"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        );
      }

      case 'track': {
        return (
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onPageChange(currentPage - 1)} 
              disabled={currentPage === 1} 
              className="w-8 h-8 flex items-center justify-center border border-brand-beige dark:border-brand-beige/20 rounded-full hover:bg-brand-primary/10 transition disabled:opacity-40 text-brand-charcoal dark:text-brand-offwhite cursor-pointer"
              aria-label="Previous"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div className="relative w-44 py-2">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-brand-beige dark:bg-brand-dark-grey rounded-full transform -translate-y-1/2" />
              <div 
                className="absolute top-1/2 left-0 h-1 bg-brand-primary rounded-full transform -translate-y-1/2 transition-all duration-300"
                style={{ width: `${((currentPage - 1) / (totalPages - 1 || 1)) * 100}%` }}
              />
              <div className="relative flex justify-between">
                {pageNumbers.map(number => (
                  <button
                    key={number}
                    onClick={() => onPageChange(number)}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-black transition-all duration-300 cursor-pointer ${
                      currentPage === number 
                        ? 'border-brand-primary bg-white dark:bg-brand-charcoal text-brand-primary scale-125 z-10' 
                        : 'border-transparent bg-brand-beige dark:bg-brand-dark-grey hover:bg-brand-sage text-brand-sage'
                    }`}
                  >
                    {number}
                  </button>
                ))}
              </div>
            </div>
            <button 
              onClick={() => onPageChange(currentPage + 1)} 
              disabled={currentPage === totalPages} 
              className="w-8 h-8 flex items-center justify-center border border-brand-beige dark:border-brand-beige/20 rounded-full hover:bg-brand-primary/10 transition disabled:opacity-40 text-brand-charcoal dark:text-brand-offwhite cursor-pointer"
              aria-label="Next"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        );
      }

      case 'compact': {
        return (
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onPageChange(currentPage - 1)} 
              disabled={currentPage === 1} 
              className="w-8 h-8 flex items-center justify-center border border-brand-beige dark:border-brand-beige/20 rounded-lg hover:bg-brand-primary/10 transition disabled:opacity-40 text-brand-charcoal dark:text-brand-offwhite cursor-pointer"
              aria-label="Previous"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div className="flex items-center gap-1.5 font-bold font-mono text-sm select-none">
              <span className="text-brand-primary">{currentPage}</span>
              <span className="text-brand-sage opacity-70">/</span>
              <span className="text-brand-sage">{totalPages}</span>
            </div>
            <button 
              onClick={() => onPageChange(currentPage + 1)} 
              disabled={currentPage === totalPages} 
              className="w-8 h-8 flex items-center justify-center border border-brand-beige dark:border-brand-beige/20 rounded-lg hover:bg-brand-primary/10 transition disabled:opacity-40 text-brand-charcoal dark:text-brand-offwhite cursor-pointer"
              aria-label="Next"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        );
      }

      case 'progress': {
        return (
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => onPageChange(currentPage - 1)} 
                disabled={currentPage === 1} 
                className="w-8 h-8 flex items-center justify-center border border-brand-beige dark:border-brand-beige/20 rounded-lg hover:bg-brand-primary/10 transition disabled:opacity-40 text-brand-charcoal dark:text-brand-offwhite cursor-pointer"
                aria-label="Previous"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <div className="text-xs font-bold font-mono uppercase tracking-widest text-brand-sage select-none">
                Page {currentPage} of {totalPages}
              </div>
              <button 
                onClick={() => onPageChange(currentPage + 1)} 
                disabled={currentPage === totalPages} 
                className="w-8 h-8 flex items-center justify-center border border-brand-beige dark:border-brand-beige/20 rounded-lg hover:bg-brand-primary/10 transition disabled:opacity-40 text-brand-charcoal dark:text-brand-offwhite cursor-pointer"
                aria-label="Next"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            </div>
            <div className="w-44 bg-brand-beige dark:bg-brand-dark-grey h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-brand-primary h-full rounded-full transition-all duration-300"
                style={{ width: `${(currentPage / totalPages) * 100}%` }}
              />
            </div>
          </div>
        );
      }

      case 'steps': {
        return (
          <div className="relative flex items-center justify-center w-full py-4 max-w-xs mx-auto">
            <div className="absolute top-1/2 left-3 right-3 h-0.5 bg-brand-beige dark:bg-brand-dark-grey transform -translate-y-1/2" />
            <div 
              className="absolute top-1/2 left-3 h-0.5 bg-brand-primary transform -translate-y-1/2 transition-all duration-300"
              style={{ width: `calc(${((currentPage - 1) / (totalPages - 1 || 1)) * 100}% - 1.5rem)` }}
            />
            <div className="relative flex justify-between w-full">
              {pageNumbers.map(number => {
                const isActive = currentPage === number;
                const isCompleted = number < currentPage;
                return (
                  <button
                    key={number}
                    onClick={() => onPageChange(number)}
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 z-10 cursor-pointer ${
                      isActive 
                        ? 'border-brand-primary bg-white dark:bg-brand-charcoal text-brand-primary scale-110 shadow-md shadow-brand-primary/10'
                        : isCompleted
                          ? 'border-brand-primary bg-brand-primary text-white'
                          : 'border-brand-beige dark:border-brand-beige/20 bg-white dark:bg-brand-dark-grey text-brand-sage'
                    }`}
                  >
                    {number}
                  </button>
                );
              })}
            </div>
          </div>
        );
      }

      case 'classic':
      default: {
        return (
          <ul className="flex items-center gap-1">
            <li>
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1.5 bg-brand-white dark:bg-brand-dark-grey border border-brand-beige/50 dark:border-brand-dark-grey/50 rounded-s-lg hover:bg-brand-offwhite disabled:opacity-50 text-brand-charcoal dark:text-brand-offwhite cursor-pointer flex items-center justify-center"
                aria-label="Previous"
              >
                <HiChevronLeft className="w-5 h-5" />
              </button>
            </li>
            {pageNumbers.map(number => (
              <li key={number}>
                <button
                  onClick={() => onPageChange(number)}
                  className={`px-3.5 py-1.5 border font-semibold text-sm transition-all duration-200 cursor-pointer ${
                    currentPage === number 
                      ? 'bg-brand-primary text-brand-white border-brand-primary font-bold' 
                      : 'bg-brand-white dark:bg-brand-dark-grey border-brand-beige/50 dark:border-brand-dark-grey/50 text-brand-charcoal dark:text-brand-offwhite hover:bg-brand-primary/10 hover:text-brand-primary'
                  }`}
                >
                  {number}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 bg-brand-white dark:bg-brand-dark-grey border border-brand-beige/50 dark:border-brand-dark-grey/50 rounded-e-lg hover:bg-brand-offwhite disabled:opacity-50 text-brand-charcoal dark:text-brand-offwhite cursor-pointer flex items-center justify-center"
                aria-label="Next"
              >
                <HiChevronRight className="w-5 h-5" />
              </button>
            </li>
          </ul>
        );
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between mt-6 gap-4 animate-fade-in w-full">
      <div className="text-xs font-bold text-brand-sage uppercase tracking-widest select-none">
        Showing <span className="font-mono">{startItem}</span> to <span className="font-mono">{endItem}</span> of <span className="font-mono">{totalItems}</span> entries
      </div>
      <nav aria-label="Pagination Navigation">
        {renderPaginationContent()}
      </nav>
    </div>
  );
};

export default Pagination;