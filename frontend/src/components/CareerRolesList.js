import React from 'react';
import CareerRoleCard from './CareerRoleCard';

const CareerRolesList = ({ 
  roles, 
  loading, 
  error, 
  onAnalyzeSkills, 
  onViewRoleDetails,
  emptyStateMessage = "No career roles found",
  emptyStateSubtext = "Try adjusting your search filters"
}) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, index) => (
          <div key={index} className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4 sm:p-6 animate-pulse">
            <div className="flex items-start space-x-4 mb-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div className="flex-1">
                <div className="h-5 bg-gray-300 rounded w-2/3 mb-2"></div>
                <div className="flex space-x-2">
                  <div className="h-4 bg-gray-300 rounded w-16"></div>
                  <div className="h-4 bg-gray-300 rounded w-20"></div>
                </div>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="h-3 bg-gray-300 rounded w-full"></div>
              <div className="h-3 bg-gray-300 rounded w-5/6"></div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-6 bg-gray-300 rounded w-16"></div>
              ))}
            </div>
            <div className="flex space-x-3">
              <div className="h-8 bg-gray-300 rounded w-32"></div>
              <div className="h-8 bg-gray-300 rounded w-24"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <div className="text-red-600 font-medium mb-2">Error Loading Career Roles</div>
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

  if (!roles || roles.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-slate-500 text-4xl mb-4">🎯</div>
        <div className="text-slate-400 mb-2 font-medium">{emptyStateMessage}</div>
        <div className="text-slate-400 text-sm">{emptyStateSubtext}</div>
      </div>
    );
  }

  return (
    <div>
      {/* Results Summary */}
      <div className="mb-4 text-sm text-slate-400">
        Found <strong>{roles.length}</strong> career role{roles.length !== 1 ? 's' : ''}
      </div>

      {/* Roles List */}
      <div className="space-y-4">
        {roles.map((role, index) => (
          <CareerRoleCard
            key={role.roleId || index}
            role={role}
            onAnalyzeSkills={onAnalyzeSkills}
            onViewDetails={onViewRoleDetails}
            showActions={true}
          />
        ))}
      </div>
    </div>
  );
};

export default CareerRolesList;
