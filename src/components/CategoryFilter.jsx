import React from 'react';

const categories = ['All', 'Tech', 'Travel', 'Food'];

const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-md ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-glow animate-pulse-slow'
                : 'bg-white/80 backdrop-blur-sm text-neutral-800 hover:bg-primary-50 border border-primary-200 hover:border-primary-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
