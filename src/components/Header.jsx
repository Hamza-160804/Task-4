import React from 'react';

const Header = ({ onSearchChange }) => {
  return (
    <header className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6 shadow-lg relative overflow-hidden">
      <div className="absolute inset-0 bg-accent-500 opacity-10"></div>
      <div className="container mx-auto relative z-10 flex flex-col md:flex-row justify-between items-center">
        <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4 md:mb-0 animate-fade-in">My Personal Blog</h1>
        <input
          type="text"
          placeholder="Search posts by title..."
          onChange={(e) => onSearchChange(e.target.value)}
          className="px-6 py-3 rounded-full w-full md:w-80 bg-white/20 backdrop-blur-md text-white placeholder-gray-200 border border-white/30 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent transition-all duration-300"
        />
      </div>
    </header>
  );
};

export default Header;
