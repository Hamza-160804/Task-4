import React from 'react';

const BlogCard = ({ post }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 transform group animate-slide-up">
      <div className="relative">
        <img src={post.image} alt={post.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="inline-block bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-medium">{post.category}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-serif font-bold mb-3 text-neutral-800 leading-tight">{post.title}</h3>
        <p className="text-neutral-600 mb-4 line-clamp-2 leading-relaxed">{post.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-neutral-500 font-medium">{post.date}</span>
          <button className="text-primary-600 hover:text-primary-700 font-medium transition-colors">Read More →</button>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
