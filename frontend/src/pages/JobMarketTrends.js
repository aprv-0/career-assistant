import React, { useState, useEffect } from 'react';
import { fetchJobs, fetchTrendingJobs } from '../services/jobService';
import JobFilters from '../components/JobFilters';
import JobsList from '../components/JobsList';

const JobMarketTrends = () => {
  const [jobs, setJobs] = useState([]);
  const [trendingJobs, setTrendingJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({});
  const [pagination, setPagination] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'trending'

  useEffect(() => {
    if (activeTab === 'all') {
      loadJobs();
    } else {
      loadTrendingJobs();
    }
  }, [filters, activeTab]);

  const loadJobs = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      const searchParams = { ...filters, page, limit: 20 };
      const response = await fetchJobs(searchParams);
      
      setJobs(response.jobs || []);
      setPagination({
        currentPage: response.currentPage,
        totalPages: response.totalPages,
        totalJobs: response.totalJobs,
        hasNext: response.hasNext,
        hasPrev: response.hasPrev
      });
    } catch (err) {
      setError('Failed to load jobs. Please try again.');
      console.error('Error loading jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadTrendingJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetchTrendingJobs();
      setTrendingJobs(response.jobs || []);
      setPagination(null); // No pagination for trending
    } catch (err) {
      setError('Failed to load trending jobs. Please try again.');
      console.error('Error loading trending jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (newPage) => {
    if (activeTab === 'all') {
      loadJobs(newPage);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setError(null);
  };

  return (
    <div className="min-h-screen py-4 px-2 sm:py-8 sm:px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header - Mobile Optimized */}
        <div className="text-center mb-6 sm:mb-8 px-2">
          <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2 sm:mb-4">
            Job Market Trends
          </h1>
          <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Discover the latest job opportunities from top job boards and stay updated 
            with current market trends in the tech industry.
          </p>
        </div>

        {/* Tabs - Mobile Responsive */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg p-1 shadow-lg border border-slate-700/50 w-full max-w-sm sm:w-auto">
            <button
              onClick={() => handleTabChange('all')}
              className={`w-1/2 sm:w-auto px-4 sm:px-6 py-2 rounded-md font-medium transition-all duration-300 text-sm sm:text-base ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              All Jobs
            </button>
            <button
              onClick={() => handleTabChange('trending')}
              className={`w-1/2 sm:w-auto px-4 sm:px-6 py-2 rounded-md font-medium transition-all duration-300 text-sm sm:text-base ${
                activeTab === 'trending'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              Trending
            </button>
          </div>
        </div>

        {/* Filters - Mobile Responsive */}
        {activeTab === 'all' && (
          <JobFilters 
            onFiltersChange={handleFiltersChange} 
            currentFilters={filters}
          />
        )}

        {/* Stats - Mobile Responsive */}
        {!loading && !error && (
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg shadow-lg border border-slate-700/50 p-3 sm:p-4 mb-4 sm:mb-6 mx-2 sm:mx-0">
            <div className="text-center">
              <span className="text-xl sm:text-2xl font-bold text-blue-400">
                {activeTab === 'all' 
                  ? (pagination?.totalJobs || jobs.length)
                  : trendingJobs.length
                }
              </span>
              <span className="text-slate-300 ml-2 text-sm sm:text-base">
                {activeTab === 'all' ? 'jobs available' : 'trending jobs'}
              </span>
            </div>
          </div>
        )}

        {/* Jobs List */}
        <div className="mx-2 sm:mx-0">
          <JobsList 
            jobs={activeTab === 'all' ? jobs : trendingJobs}
            loading={loading}
            error={error}
            pagination={activeTab === 'all' ? pagination : null}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default JobMarketTrends;