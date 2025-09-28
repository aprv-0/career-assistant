import React, { useState, useEffect } from 'react';
import { fetchEventCategories } from '../services/eventService';

const EventFilters = ({ onFiltersChange, currentFilters }) => {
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
      const categoryData = await fetchEventCategories();
      setCategories(categoryData);
    } catch (error) {
      console.error('Failed to load event categories:', error);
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

  // Common location suggestions based on your events
  const locationSuggestions = [
    'Online',
    'Mumbai', 
    'Delhi',
    'Bangalore',
    'Hyderabad',
    'Chennai',
    'Pune',
    'Virtual'
  ];

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 p-4 sm:p-6 rounded-lg shadow-lg mb-4 sm:mb-6 mx-2 sm:mx-0">
      <div className="flex items-center mb-3 sm:mb-4">
        <span className="text-2xl mr-3">🎯</span>
        <h3 className="text-base sm:text-lg font-semibold text-white">
          Find Networking Events
        </h3>
      </div>
      
      {/* Mobile: Stack vertically, Desktop: 3-column grid */}
      <div className="space-y-4 sm:space-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
        
        {/* Search Query - Full width on mobile, spans 2 columns on desktop */}
        <div className="sm:col-span-2 lg:col-span-1">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <span className="flex items-center">
              <span className="mr-2">🔍</span>
              Search Events
            </span>
          </label>
          <input
            type="text"
            placeholder="networking, workshop, career fair..."
            value={localFilters.query}
            onChange={(e) => handleFilterChange('query', e.target.value)}
            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400 text-sm sm:text-base"
          />
        </div>

        {/* Location Filter with Suggestions */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <span className="flex items-center">
              <span className="mr-2">📍</span>
              Location
            </span>
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Mumbai, Online, Delhi..."
              value={localFilters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400 text-sm sm:text-base"
              list="location-suggestions"
            />
            <datalist id="location-suggestions">
              {locationSuggestions.map(location => (
                <option key={location} value={location} />
              ))}
            </datalist>
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <span className="flex items-center">
              <span className="mr-2">🏷️</span>
              Category
            </span>
          </label>
          <select
            value={localFilters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400 text-sm sm:text-base"
          >
            <option value="">All Event Types</option>
            {categories.map(category => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Filter Buttons */}
      <div className="mt-4 sm:mt-6">
        <div className="text-xs font-medium text-slate-300 mb-2 uppercase tracking-wide">Quick Filters:</div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleFilterChange('location', 'Online')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              localFilters.location === 'Online'
                ? 'bg-blue-100 text-blue-800 border border-blue-200'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🌐 Online Events
          </button>
          <button
            onClick={() => handleFilterChange('location', 'Mumbai')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              localFilters.location === 'Mumbai'
                ? 'bg-blue-100 text-blue-800 border border-blue-200'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🏙️ Mumbai
          </button>
          <button
            onClick={() => handleFilterChange('category', 'networking')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              localFilters.category === 'networking'
                ? 'bg-purple-100 text-purple-800 border border-purple-200'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🤝 Networking
          </button>
          <button
            onClick={() => handleFilterChange('category', 'tech-meetup')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              localFilters.category === 'tech-meetup'
                ? 'bg-purple-100 text-purple-800 border border-purple-200'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
            }`}
          >
            💻 Tech Meetup
          </button>
        </div>
      </div>

      {/* Filter Status and Clear Button */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
        <div className="text-sm text-slate-400">
          {(localFilters.query || localFilters.location || localFilters.category) ? (
            <span className="flex items-center">
              <span className="mr-2">✨</span>
              Filters applied - showing filtered results
            </span>
          ) : (
            <span className="flex items-center text-slate-400">
              <span className="mr-2">📋</span>
              Showing all events
            </span>
          )}
        </div>
        
        {(localFilters.query || localFilters.location || localFilters.category) && (
          <button
            onClick={clearFilters}
            className="flex items-center text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            <span className="mr-1">🗑️</span>
            Clear All Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default EventFilters;
