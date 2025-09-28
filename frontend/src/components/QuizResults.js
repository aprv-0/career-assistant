import React from 'react';

const QuizResults = ({ results, onStartNew, onViewHistory }) => {
  const getMatchColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getTraitIcon = (trait) => {
    const icons = {
      'Collaborative': '🤝',
      'Technical': '💻',
      'Creative': '🎨',
      'Leadership': '👑',
      'Analytical': '📊',
      'Detail-oriented': '🔍'
    };
    return icons[trait] || '⭐';
  };

  const renderStars = (score) => {
    const stars = [];
    const fullStars = Math.floor(score);
    const hasHalfStar = score % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<span key={i} className="text-yellow-400">★</span>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<span key={i} className="text-yellow-400">☆</span>);
      } else {
        stars.push(<span key={i} className="text-slate-400">☆</span>);
      }
    }
    return stars;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-full p-6 mb-4 shadow-lg">
            <span className="text-6xl">🎉</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-200 mb-4">
            Your Career Quiz Results
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Based on your responses, here are your personalized career recommendations
          </p>
        </div>

        {/* Overall Confidence */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-6 mb-8 text-center">
          <div className="text-3xl font-bold mb-2">
            {results.overallConfidence}%
          </div>
          <div className="text-blue-100">
            Assessment Confidence Level
          </div>
        </div>

        {/* Top Career Matches */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-200 mb-6 flex items-center">
            <span className="mr-3">🎯</span>
            Your Top Career Matches
          </h2>
          
          <div className="space-y-4">
            {results.topCareers.map((career, index) => (
              <div key={career.careerRole} className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-2xl mr-2">
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅'}
                      </span>
                      <h3 className="text-xl font-semibold text-white">
                        #{index + 1} {career.title || career.careerRole || 'Career Match'}
                      </h3>
                    </div>
                    {/* Display career field */}
                    <div className="text-sm text-blue-600 font-medium mb-2">
                      {career.field && `Field: ${career.field.charAt(0).toUpperCase() + career.field.slice(1)}`}
                    </div>
                    <p className="text-slate-300 mb-3 leading-relaxed">
                      {career.description}
                    </p>
                    {/* Display salary if available */}
                    {career.averageSalary && (
                      <div className="text-green-600 font-medium text-sm mb-3">
                        💰 Average Salary: ₹{(career.averageSalary/100000).toFixed(1)}L per year
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-center sm:items-end ml-4">
                    <div className={`text-3xl font-bold px-4 py-2 rounded-lg ${getMatchColor(career.matchScore)}`}>
                      {career.matchScore}%
                    </div>
                    <div className="text-sm text-slate-400 mt-1">Match Score</div>
                  </div>
                </div>

                {/* Reasoning */}
                {career.reasoning && career.reasoning.length > 0 && (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-medium text-blue-800 mb-2">Why this matches you:</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      {career.reasoning.map((reason, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="mr-2 text-blue-500 flex-shrink-0 mt-0.5">•</span>
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Personality Profile */}
        {results.personalityProfile && results.personalityProfile.traits && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-200 mb-6 flex items-center">
              <span className="mr-3">🧠</span>
              Your Personality Profile
            </h2>
            
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {results.personalityProfile.traits.map((trait, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="text-3xl flex-shrink-0">
                      {getTraitIcon(trait.trait)}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-slate-200">{trait.trait}</span>
                        <div className="flex">
                          {renderStars(trait.score)}
                        </div>
                      </div>
                      <p className="text-sm text-slate-400">{trait.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Recommendations */}
        {results.recommendations && results.recommendations.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-200 mb-6 flex items-center">
              <span className="mr-3">💡</span>
              Next Steps & Recommendations
            </h2>
            
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
              <div className="space-y-3">
                {results.recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-2 flex-shrink-0">
                      <span className="text-sm font-bold">{index + 1}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{recommendation}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onStartNew}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200"
          >
            Take Another Quiz
          </button>
          <button
            onClick={onViewHistory}
            className="bg-gray-100 hover:bg-gray-200 text-slate-200 px-8 py-3 rounded-lg font-medium transition-colors duration-200"
          >
            View Quiz History
          </button>
        </div>

        {/* Share Results */}
        <div className="mt-8 text-center">
          <div className="bg-gray-50 rounded-lg p-4 inline-block">
            <p className="text-sm text-slate-400 mb-2">Found this helpful?</p>
            <div className="flex justify-center space-x-4">
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                📋 Save Results
              </button>
              <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                📧 Email Results
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;
