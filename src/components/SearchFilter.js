import React, { useState } from 'react';

const SearchFilter = ({ onSearch, onFilter }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    onSearch(term);
  };

  const handleFilter = (e) => {
    const tag = e.target.value;
    setSelectedTag(tag);
    onFilter(tag);
  };

  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search blog posts..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="md:w-48">
          <select
            value={selectedTag}
            onChange={handleFilter}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Tags</option>
            <option value="React">React</option>
            <option value="JavaScript">JavaScript</option>
            <option value="CSS">CSS</option>
            <option value="Tailwind">Tailwind</option>
            <option value="Design">Design</option>
            <option value="State">State</option>
            <option value="Routing">Routing</option>
            <option value="SPA">SPA</option>
            <option value="Redux">Redux</option>
            <option value="Responsive">Responsive</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
