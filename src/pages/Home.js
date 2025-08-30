import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import SearchFilter from '../components/SearchFilter';
import { blogPosts } from '../data/blogData';

const Home = () => {
  const [filteredPosts, setFilteredPosts] = useState(blogPosts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  useEffect(() => {
    let filtered = blogPosts;

    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedTag) {
      filtered = filtered.filter(post => post.tags.includes(selectedTag));
    }

    setFilteredPosts(filtered);
  }, [searchTerm, selectedTag]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilter = (tag) => {
    setSelectedTag(tag);
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to BlogShowcase
        </h1>
        <p className="text-lg text-gray-600">
          Discover amazing blog posts about web development and technology
        </p>
      </div>

      <SearchFilter onSearch={handleSearch} onFilter={handleFilter} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map(post => (
          <Card key={post.id} post={post} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No blog posts found matching your criteria.
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;
