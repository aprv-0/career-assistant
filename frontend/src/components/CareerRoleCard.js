import React from 'react';

const CareerRoleCard = ({ role, onAnalyzeSkills, showActions = true }) => {
  const formatSalary = (salary) => {
    if (!salary) return 'Not specified';
    return `₹${(salary / 100000).toFixed(1)}L per year`;
  };

  const getLevelColor = (level) => {
    const colors = {
      'entry': 'bg-lightPink/20 text-lightPink border-lightPink/30',
      'mid': 'bg-lightPink/20 text-lightPink border-lightPink/30',
      'senior': 'bg-lightPink/20 text-lightPink border-lightPink/30',
      'lead': 'bg-lightPink/20 text-lightPink border-lightPink/30',
      'executive': 'bg-lightPink/20 text-lightPink border-lightPink/30'
    };
    return colors[level] || 'bg-dark/20 text-lightPink border-gray-200';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'development': '💻',
      'design': '🎨',
      'data': '📊',
      'product': '🚀',
      'management': '👥',
      'devops': '⚙️',
      'security': '🔒'
    };
    return icons[category] || '💼';
  };

  const getSkillProficiencyColor = (proficiency) => {
    const colors = {
      'beginner': 'bg-dark/30',
      'intermediate': 'bg-lightPink/30',
      'advanced': 'bg-lightPink/30',
      'expert': 'bg-lightPink/30'
    };
    return colors[proficiency] || 'bg-dark/30';
  };

  const getTimeToAdvance = () => {
    if (!role.careerProgression?.timeToAdvance) return null;
    const months = role.careerProgression.timeToAdvance;
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    
    if (years === 0) return `${months} months`;
    if (remainingMonths === 0) return `${years} year${years > 1 ? 's' : ''}`;
    return `${years}y ${remainingMonths}m`;
  };

  return (
    <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg p-4 sm:p-6 mb-4 hover:shadow-xl transition-all duration-200 hover:border-lightPink/50">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 space-y-3 sm:space-y-0">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">{getCategoryIcon(role.category)}</span>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-white leading-tight">
                {role.title}
              </h3>
              <div className="flex items-center space-x-2 mt-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getLevelColor(role.level)}`}>
                  {role.level.toUpperCase()}
                </span>
                {role.remoteAvailable && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-dark/50 text-green-700 border border-lightPink/30">
                    🌐 Remote OK
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <p className="text-lightPink text-sm leading-relaxed mb-3">
            {role.description}
          </p>
          
          <div className="text-lg font-semibold text-lightPink mb-3">
            💰 {formatSalary(role.averageSalary)}
          </div>
        </div>
      </div>

      {/* Required Skills */}
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-lightPink mb-2 flex items-center">
          <span className="mr-2">🎯</span>
          Required Skills
        </h4>
        <div className="flex flex-wrap gap-2">
          {role.requiredSkills?.slice(0, 6).map((skill, index) => (
            <span
              key={index}
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-lightPink ${getSkillProficiencyColor(skill.proficiency)} border`}
              title={`${skill.skill} - ${skill.proficiency} level required`}
            >
              {skill.skill}
              <span className="ml-1 text-xs opacity-75">
                ({skill.proficiency})
              </span>
            </span>
          ))}
          {role.requiredSkills?.length > 6 && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-lightPink bg-dark/20 border">
              +{role.requiredSkills.length - 6} more
            </span>
          )}
        </div>
      </div>

      {/* Key Responsibilities */}
      {role.responsibilities && role.responsibilities.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-lightPink mb-2 flex items-center">
            <span className="mr-2">📋</span>
            Key Responsibilities
          </h4>
          <ul className="text-sm text-lightPink space-y-1">
            {role.responsibilities.slice(0, 3).map((responsibility, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-2 text-lightPink flex-shrink-0 mt-0.5">•</span>
                {responsibility}
              </li>
            ))}
            {role.responsibilities.length > 3 && (
              <li className="text-lightPink text-xs italic">
                +{role.responsibilities.length - 3} more responsibilities
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Career Progression */}
      {role.careerProgression && (
        <div className="mb-4 bg-blue-50 rounded-lg p-3">
          <h4 className="text-sm font-semibold text-lightPink mb-2 flex items-center">
            <span className="mr-2">📈</span>
            Career Growth
          </h4>
          <div className="text-sm space-y-2">
            {getTimeToAdvance() && (
              <div className="flex items-center text-lightPink">
                <span className="mr-2">⏰</span>
                Time to advance: <strong className="ml-1">{getTimeToAdvance()}</strong>
              </div>
            )}
            {role.careerProgression.nextRoles && role.careerProgression.nextRoles.length > 0 && (
              <div className="flex items-start text-lightPink">
                <span className="mr-2 mt-0.5">🎯</span>
                <div>
                  Next roles: 
                  <div className="mt-1 flex flex-wrap gap-1">
                    {role.careerProgression.nextRoles.map((nextRole, index) => (
                      <span key={index} className="inline-block px-2 py-0.5 text-xs bg-lightPink/20 text-lightPink rounded border border-lightPink/30">
                        {nextRole.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Action Button - Only Analyze Skills Gap */}
      {showActions && (
        <div className="pt-4 border-t border-deepPurple/50">
          <button
            onClick={() => onAnalyzeSkills && onAnalyzeSkills(role.roleId)}
            className="w-full sm:w-auto flex items-center justify-center bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors duration-200"
          >
            <span className="mr-2">🔍</span>
            Analyze Skills Gap
          </button>
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-4 pt-3 border-t border-deepPurple/50 flex flex-wrap justify-between items-center text-xs text-lightPink">
        <div className="flex items-center space-x-4">
          {role.industry && role.industry.length > 0 && (
            <span className="flex items-center">
              <span className="mr-1">🏢</span>
              {role.industry.slice(0, 2).join(', ')}
              {role.industry.length > 2 && ` +${role.industry.length - 2}`}
            </span>
          )}
        </div>
        <div className="flex items-center">
          <span className="mr-1">💼</span>
          {role.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
        </div>
      </div>
    </div>
  );
};

export default CareerRoleCard;
