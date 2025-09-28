import React, { useState, useEffect } from 'react';
import { fetchJobCategories } from '../services/jobService';

const JobFilters = ({ onFiltersChange, currentFilters }) => {
  const [categories, setCategories] = useState([]);
  const [localFilters, setLocalFilters] = useState({
    query: '',
    location: '',
    category: '',
    ...currentFilters
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const categoryData = await fetchJobCategories();
      setCategories(categoryData);
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  const handleFilterChange = (filterName, value) => {
    const newFilters = { ...localFilters, [filterName]: value };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = { query: '', location: '', category: '' };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 p-4 sm:p-6 rounded-lg shadow-lg mb-4 sm:mb-6 mx-2 sm:mx-0">
      <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Search & Filter Jobs</h3>
      
      {/* Mobile: Stack vertically, Desktop: 4-column grid */}
      <div className="space-y-4 sm:space-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
        {/* Search Query - Full width on mobile, 2 columns on desktop */}
        <div className="sm:col-span-2 lg:col-span-2">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Search Keywords
          </label>
          <input
            type="text"
            placeholder="e.g., developer, engineer, manager"
            value={localFilters.query}
            onChange={(e) => handleFilterChange('query', e.target.value)}
            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400 text-sm sm:text-base"
          />
        </div>

        {/* Location Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Location
          </label>
          <input
            type="text"
            placeholder="e.g., Remote, NYC, London"
            value={localFilters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400 text-sm sm:text-base"
          />
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Category
          </label>
          <select
            value={localFilters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400 text-sm sm:text-base"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter Actions - Mobile Responsive */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
        <div className="text-sm text-slate-400">
          {(localFilters.query || localFilters.location || localFilters.category) && (
            <span>Active filters applied</span>
          )}
        </div>
        <button
          onClick={clearFilters}
          className="text-sm text-blue-400 hover:text-blue-300 font-medium text-center sm:text-right transition-colors"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
};

export default JobFilters;
