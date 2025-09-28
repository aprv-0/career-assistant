import React, { useState, useEffect } from 'react';
import { fetchCareerCategories } from '../services/careerService';

const CareerFilters = ({ onFiltersChange, currentFilters }) => {
  const [categories, setCategories] = useState([]);
  const [localFilters, setLocalFilters] = useState({
    category: '',
    level: '',
    remoteAvailable: '',
    ...currentFilters
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const categoryData = await fetchCareerCategories();
      setCategories(categoryData);
    } catch (error) {
      console.error('Failed to load career categories:', error);
    }
  };

  const handleFilterChange = (filterName, value) => {
    const newFilters = { ...localFilters, [filterName]: value };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = { category: '', level: '', remoteAvailable: '' };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const careerLevels = [
    { value: 'entry', label: 'Entry Level', icon: '🌱' },
    { value: 'mid', label: 'Mid Level', icon: '🚀' },
    { value: 'senior', label: 'Senior Level', icon: '⭐' },
    { value: 'lead', label: 'Lead', icon: '👑' },
    { value: 'executive', label: 'Executive', icon: '🎯' }
  ];

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 p-4 sm:p-6 rounded-lg shadow-lg mb-4 sm:mb-6 mx-2 sm:mx-0">
      <div className="flex items-center mb-3 sm:mb-4">
        <span className="text-2xl mr-3">🎯</span>
        <h3 className="text-base sm:text-lg font-semibold text-white">
          Find Your Career Path
        </h3>
      </div>
      
      {/* Filter Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        
        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <span className="flex items-center">
              <span className="mr-2">💼</span>
              Career Category
            </span>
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

        {/* Level Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <span className="flex items-center">
              <span className="mr-2">📊</span>
              Experience Level
            </span>
          </label>
          <select
            value={localFilters.level}
            onChange={(e) => handleFilterChange('level', e.target.value)}
            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400 text-sm sm:text-base"
          >
            <option value="">All Levels</option>
            {careerLevels.map(level => (
              <option key={level.value} value={level.value}>
                {level.icon} {level.label}
              </option>
            ))}
          </select>
        </div>

        {/* Remote Work Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <span className="flex items-center">
              <span className="mr-2">🌐</span>
              Work Style
            </span>
          </label>
          <select
            value={localFilters.remoteAvailable}
            onChange={(e) => handleFilterChange('remoteAvailable', e.target.value)}
            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400 text-sm sm:text-base"
          >
            <option value="">All Work Styles</option>
            <option value="true">Remote Available</option>
            <option value="false">Office Only</option>
          </select>
        </div>
      </div>

      {/* Quick Filter Buttons */}
      <div className="mb-4">
        <div className="text-xs font-medium text-slate-300 mb-2 uppercase tracking-wide">Popular Filters:</div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleFilterChange('category', 'development')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              localFilters.category === 'development'
                ? 'bg-blue-100 text-blue-800 border border-blue-200'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
            }`}
          >
            💻 Development
          </button>
          <button
            onClick={() => handleFilterChange('category', 'data')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              localFilters.category === 'data'
                ? 'bg-purple-100 text-purple-800 border border-purple-200'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
            }`}
          >
            📊 Data Science
          </button>
          <button
            onClick={() => handleFilterChange('level', 'entry')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              localFilters.level === 'entry'
                ? 'bg-green-100 text-green-800 border border-green-200'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🌱 Entry Level
          </button>
          <button
            onClick={() => handleFilterChange('remoteAvailable', 'true')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              localFilters.remoteAvailable === 'true'
                ? 'bg-green-100 text-green-800 border border-green-200'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🌐 Remote OK
          </button>
        </div>
      </div>

      {/* Filter Status and Clear */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
        <div className="text-sm text-slate-400">
          {(localFilters.category || localFilters.level || localFilters.remoteAvailable) ? (
            <span className="flex items-center">
              <span className="mr-2">✨</span>
              Filters applied - showing matching roles
            </span>
          ) : (
            <span className="flex items-center text-slate-400">
              <span className="mr-2">📋</span>
              Showing all career roles
            </span>
          )}
        </div>
        
        {(localFilters.category || localFilters.level || localFilters.remoteAvailable) && (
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

export default CareerFilters;
