import React from 'react';
import JobCard from './JobCard';

const JobsList = ({ jobs, loading, error, pagination, onPageChange }) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, index) => (
          <div key={index} className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-6 animate-pulse">
            <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2 mb-4"></div>
            <div className="h-3 bg-gray-300 rounded w-full mb-2"></div>
            <div className="h-3 bg-gray-300 rounded w-5/6"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <div className="text-red-600 font-medium mb-2">Error Loading Jobs</div>
        <div className="text-red-500 text-sm">{error}</div>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!jobs || jobs.length === 0) {
    return (
      <div className="bg-slate-800/30 border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-slate-400 mb-2">No jobs found</div>
        <div className="text-slate-400 text-sm">Try adjusting your search filters</div>
      </div>
    );
  }

  return (
    <div>
      {/* Jobs List */}
      <div className="space-y-4 mb-6">
        {jobs.map((job, index) => (
          <JobCard key={job.id || index} job={job} />
        ))}
      </div>

      {/* Pagination - Mobile Responsive */}
      {pagination && pagination.totalPages > 1 && (
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4 mx-2 sm:mx-0">
          <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-400 text-center sm:text-left">
              Showing {((pagination.currentPage - 1) * 20) + 1} to {Math.min(pagination.currentPage * 20, pagination.totalJobs)} of {pagination.totalJobs} jobs
            </div>
            
            <div className="flex items-center justify-center space-x-2">
              <button
                onClick={() => onPageChange(pagination.currentPage - 1)}
                disabled={!pagination.hasPrev}
                className={`px-3 py-2 rounded-md text-sm ${
                  pagination.hasPrev 
                    ? 'bg-slate-800/50 hover:bg-slate-700 text-slate-300' 
                    : 'bg-slate-800/30 text-slate-500 cursor-not-allowed'
                }`}
              >
                Previous
              </button>
              
              <span className="px-3 py-2 text-sm text-slate-400 whitespace-nowrap">
                Page {pagination.currentPage} of {pagination.totalPages}
              </span>
              
              <button
                onClick={() => onPageChange(pagination.currentPage + 1)}
                disabled={!pagination.hasNext}
                className={`px-3 py-2 rounded-md text-sm ${
                  pagination.hasNext 
                    ? 'bg-slate-800/50 hover:bg-slate-700 text-slate-300' 
                    : 'bg-slate-800/30 text-slate-500 cursor-not-allowed'
                }`}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobsList;
