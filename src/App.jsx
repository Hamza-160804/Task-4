import { useState, useEffect } from 'react'
import { blogPosts } from './data/blogPosts'
import Header from './components/Header'
import BlogCard from './components/BlogCard'
import CategoryFilter from './components/CategoryFilter'
import LoadMoreButton from './components/LoadMoreButton'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredPosts = blogPosts.filter(post => 
    (selectedCategory === 'All' || post.category === selectedCategory) &&
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  useEffect(() => {
    setVisibleCount(6); // Reset visible count when filtering
  }, [selectedCategory, searchQuery]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-primary-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent-400/5"></div>
      <Header onSearchChange={handleSearchChange} />
      <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={handleCategoryChange} />
      <main className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {visiblePosts.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-neutral-500 font-medium">No posts found.</p>
            <p className="text-neutral-400 mt-2">Try adjusting your search or category filter.</p>
          </div>
        )}
      </main>
      <LoadMoreButton onLoadMore={handleLoadMore} hasMore={hasMore} />
    </div>
  );
}

export default App
