import React, { useState } from 'react';

const InterviewQuestionCard = ({ 
  question, 
  onStartPractice, 
  showPracticeButton = true,
  showDetails = true 
}) => {
  const [showAnswer, setShowAnswer] = useState(false);

  const getDifficultyColor = (difficulty) => {
    const colors = {
      'easy': 'bg-green-100 text-green-800 border-green-200',
      'medium': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'hard': 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[difficulty] || 'bg-gray-100 text-slate-200 border-gray-200';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'technical': '🔧',
      'behavioral': '🤝',
      'situational': '🎭',
      'company-specific': '🏢',
      'general': '💼'
    };
    return icons[category] || '❓';
  };

  const formatJobRole = (jobRole) => {
    return jobRole.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4 sm:p-6 mb-4 hover:shadow-xl transition-all duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 space-y-3 sm:space-y-0">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">{getCategoryIcon(question.category)}</span>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDifficultyColor(question.difficulty)}`}>
                {question.difficulty.toUpperCase()}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                {question.category.replace('-', ' ').toUpperCase()}
              </span>
            </div>
          </div>
          
          <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 leading-tight">
            {question.question}
          </h3>
        </div>
        
        <div className="flex flex-col items-start sm:items-end space-y-2 text-xs text-slate-400">
          <div className="flex items-center">
            <span className="mr-1">⏱️</span>
            {question.timeToAnswer} min
          </div>
          {question.experienceLevel && (
            <div className="flex items-center">
              <span className="mr-1">📊</span>
              {question.experienceLevel} level
            </div>
          )}
        </div>
      </div>

      {/* Details */}
      {showDetails && (
        <div className="space-y-3 mb-4">
          <div className="text-sm text-slate-400">
            <span className="font-medium">Target Role:</span> {formatJobRole(question.jobRole)}
          </div>
          
          {question.tags && question.tags.length > 0 && (
            <div>
              <span className="text-sm font-medium text-slate-300 mr-2">Skills:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {question.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-slate-300 rounded-md text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {question.answerFramework && (
            <div className="text-sm text-blue-600">
              <span className="font-medium">💡 Framework:</span> {question.answerFramework}
            </div>
          )}
        </div>
      )}

      {/* Sample Answer */}
      {question.suggestedAnswer && (
        <div className="mb-4">
          <button
            onClick={() => setShowAnswer(!showAnswer)}
            className="text-sm font-medium text-slate-400 hover:text-slate-200 flex items-center"
          >
            <span className="mr-1">{showAnswer ? '🔼' : '🔽'}</span>
            {showAnswer ? 'Hide' : 'Show'} Sample Answer
          </button>
          
          {showAnswer && (
            <div className="mt-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
              <p className="text-sm text-slate-200 leading-relaxed">
                {question.suggestedAnswer}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tips */}
      {question.tips && question.tips.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-slate-200 mb-2">💡 Tips:</h4>
          <ul className="text-sm text-slate-300 space-y-1">
            {question.tips.slice(0, 3).map((tip, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-2 text-blue-500 flex-shrink-0 mt-0.5">•</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action Button */}
      {showPracticeButton && (
        <div className="pt-4 border-t border-gray-100">
          <button
            onClick={() => onStartPractice && onStartPractice(question)}
            className="w-full sm:w-auto flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors duration-200"
          >
            <span className="mr-2">🎤</span>
            Practice This Question
          </button>
        </div>
      )}
    </div>
  );
};

export default InterviewQuestionCard;
