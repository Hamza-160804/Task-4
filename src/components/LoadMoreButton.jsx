import React from 'react';

const LoadMoreButton = ({ onLoadMore, hasMore }) => {
  if (!hasMore) return null;

  return (
    <div className="container mx-auto px-4 py-12 text-center">
      <button
        onClick={onLoadMore}
        className="bg-gradient-to-r from-accent-500 to-accent-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-glow hover:from-accent-600 hover:to-accent-700 transform hover:scale-105 transition-all duration-300 animate-pulse-slow"
      >
        Load More Posts →
      </button>
    </div>
  );
};

export default LoadMoreButton;
