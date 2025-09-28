import React from 'react';
import EventCard from './EventCard';

const EventsList = ({ events, loading, error, pagination, onPageChange }) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, index) => (
          <div key={index} className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4 sm:p-6 animate-pulse">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="h-4 bg-gray-300 rounded w-24 mb-3"></div>
                <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-300 rounded w-1/2 mb-1"></div>
                <div className="h-3 bg-gray-300 rounded w-2/3"></div>
              </div>
              <div className="bg-gray-200 rounded-lg w-24 h-16"></div>
            </div>
            <div className="space-y-2">
              <div className="h-3 bg-gray-300 rounded w-full"></div>
              <div className="h-3 bg-gray-300 rounded w-5/6"></div>
              <div className="h-3 bg-gray-300 rounded w-4/6"></div>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-200">
              <div className="h-8 bg-gray-300 rounded w-32 ml-auto"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <div className="text-red-600 font-medium mb-2">Error Loading Events</div>
        <div className="text-red-500 text-sm mb-4">{error}</div>
        <button 
          onClick={() => window.location.reload()}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!events || events.length === 0) {
    return (
      <div className="bg-slate-800/30 border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-slate-500 text-4xl mb-4">🎪</div>
        <div className="text-slate-400 mb-2 font-medium">No networking events found</div>
        <div className="text-slate-400 text-sm">Try adjusting your search filters or check back later</div>
      </div>
    );
  }

  return (
    <div>
      {/* Events List */}
      <div className="space-y-4 mb-6">
        {events.map((event, index) => (
          <EventCard key={event.id || index} event={event} />
        ))}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4 mx-2 sm:mx-0">
          <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-400 text-center sm:text-left">
              Showing {((pagination.currentPage - 1) * 20) + 1} to {Math.min(pagination.currentPage * 20, pagination.totalEvents)} of {pagination.totalEvents} events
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

export default EventsList;
