import React from 'react';

const JobCard = ({ job }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const getCategoryColor = (category) => {
    const colors = {
      'remote': 'bg-green-100 text-green-800',
      'startup': 'bg-purple-100 text-purple-800',
      'general': 'bg-blue-100 text-blue-800',
      'tech': 'bg-indigo-100 text-indigo-800'
    };
    return colors[category] || 'bg-gray-100 text-slate-200';
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4 sm:p-6 mb-4 hover:shadow-xl transition-all duration-200 hover:border-blue-400/50">
      {/* Header - Mobile Responsive */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 space-y-2 sm:space-y-0">
        <div className="flex-1 min-w-0"> {/* min-w-0 prevents text overflow */}
          <h3 className="text-base sm:text-lg font-semibold text-white mb-2 leading-tight break-words">
            {job.title}
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-center text-slate-400 mb-2 space-y-1 sm:space-y-0">
            <span className="font-medium text-sm sm:text-base">{job.company}</span>
            <span className="hidden sm:inline mx-2">•</span>
            <span className="text-sm sm:text-base">{job.location}</span>
          </div>
        </div>
        <div className="flex flex-row sm:flex-col items-start sm:items-end space-x-2 sm:space-x-0 sm:space-y-2">
          <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(job.category)}`}>
            {job.category}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-slate-300 text-sm mb-4 line-clamp-3">
        {job.description.length > 120 
          ? `${job.description.substring(0, 120)}...` 
          : job.description
        }
      </p>

      {/* Footer - Mobile Responsive */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-2 text-xs text-slate-400">
          <span>{formatDate(job.pubDate)}</span>
          <span>•</span>
          <span className="truncate">{job.source}</span>
        </div>
        
        <a
          href={job.link}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 text-center w-full sm:w-auto"
        >
          View Job
        </a>
      </div>
    </div>
  );
};

export default JobCard;
