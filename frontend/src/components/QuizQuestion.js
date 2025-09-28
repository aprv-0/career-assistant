import React, { useState, useEffect } from 'react';

const QuizQuestion = ({ 
  question, 
  currentIndex, 
  totalQuestions, 
  onAnswer, 
  onNext, 
  onPrevious,
  initialAnswer = null
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState(initialAnswer?.selectedOption || '');
  const [ratingValues, setRatingValues] = useState(initialAnswer?.value || {});
  const [timeSpent, setTimeSpent] = useState(0);

  const startTime = React.useRef(Date.now());

  useEffect(() => {
    startTime.current = Date.now();
    setTimeSpent(0);
  }, [question.questionId]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpent(Math.floor((Date.now() - startTime.current) / 1000));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAnswerSelect = (optionId) => {
    setSelectedAnswer(optionId);
    
    const responseData = {
      selectedOption: optionId,
      value: question.type === 'rating-scale' ? ratingValues : null,
      timeSpent
    };

    onAnswer(question.questionId, responseData);
  };

  const handleRatingChange = (optionId, rating) => {
    const newRatingValues = { ...ratingValues, [optionId]: rating };
    setRatingValues(newRatingValues);

    const responseData = {
      selectedOption: selectedAnswer || 'rating-response',
      value: newRatingValues,
      timeSpent
    };

    onAnswer(question.questionId, responseData);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'personality': '🧠',
      'interests': '❤️',
      'work-style': '💼',
      'skills': '🛠️',
      'preferences': '⚙️',
      'values': '🎯'
    };
    return icons[category] || '❓';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'personality': 'bg-purple-100 text-purple-800 border-purple-200',
      'interests': 'bg-red-100 text-red-800 border-red-200',
      'work-style': 'bg-blue-100 text-blue-800 border-blue-200',
      'skills': 'bg-green-100 text-green-800 border-green-200',
      'preferences': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'values': 'bg-indigo-100 text-indigo-800 border-indigo-200'
    };
    return colors[category] || 'bg-slate-800/50 text-slate-200 border-gray-200';
  };

  const renderMultipleChoice = () => (
    <div className="space-y-3">
      {question.options.map((option, index) => (
        <button
          key={option.optionId}
          onClick={() => handleAnswerSelect(option.optionId)}
          className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
            selectedAnswer === option.optionId
              ? 'border-blue-500 bg-blue-50 shadow-md'
              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
          }`}
        >
          <div className="flex items-center">
            <div className={`w-4 h-4 rounded-full border-2 mr-3 flex-shrink-0 ${
              selectedAnswer === option.optionId
                ? 'border-blue-500 bg-blue-500'
                : 'border-gray-300'
            }`}>
              {selectedAnswer === option.optionId && (
                <div className="w-2 h-2 bg-slate-300 rounded-full m-auto mt-0.5"></div>
              )}
            </div>
            <span className="text-slate-200 text-sm sm:text-base leading-relaxed">
              {option.text}
            </span>
          </div>
        </button>
      ))}
    </div>
  );

  const renderRatingScale = () => (
    <div className="space-y-6">
      <div className="text-sm text-slate-400 mb-4">
        Rate each item from 1 (not interested) to 5 (very interested):
      </div>
      
      {question.options.map((option) => (
        <div key={option.optionId} className="bg-gray-50 rounded-lg p-4">
          <div className="mb-3">
            <span className="font-medium text-slate-200 text-sm sm:text-base">
              {option.text}
            </span>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-4">
            <span className="text-xs text-slate-400 w-16">Not interested</span>
            
            <div className="flex space-x-1 sm:space-x-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => handleRatingChange(option.optionId, rating)}
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 transition-all duration-200 font-medium text-sm ${
                    ratingValues[option.optionId] === rating
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-gray-300 hover:border-gray-400 text-slate-400'
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
            
            <span className="text-xs text-slate-400 w-16">Very interested</span>
          </div>
        </div>
      ))}
    </div>
  );

  const isAnswered = () => {
    if (question.type === 'rating-scale') {
      return Object.keys(ratingValues).length >= question.options.length;
    }
    return selectedAnswer !== '';
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-slate-400 mb-2">
          <span>Question {currentIndex + 1} of {totalQuestions}</span>
          <span>{Math.round(((currentIndex + 1) / totalQuestions) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6 sm:p-8 mb-6">
        {/* Category Badge */}
        <div className="flex items-center mb-4">
          <span className="text-2xl mr-3">{getCategoryIcon(question.category)}</span>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getCategoryColor(question.category)}`}>
            {question.category.charAt(0).toUpperCase() + question.category.slice(1)}
          </span>
        </div>

        {/* Question */}
        <h2 className="text-xl sm:text-2xl font-semibold text-white mb-6 leading-tight">
          {question.question}
        </h2>

        {/* Answer Options */}
        {question.type === 'multiple-choice' && renderMultipleChoice()}
        {question.type === 'rating-scale' && renderRatingScale()}
        {question.type === 'yes-no' && renderMultipleChoice()}
        {question.type === 'ranking' && renderMultipleChoice()}
      </div>

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        <button
          onClick={onPrevious}
          disabled={currentIndex === 0}
          className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
            currentIndex === 0
              ? 'bg-slate-800/50 text-slate-500 cursor-not-allowed'
              : 'bg-gray-200 text-slate-300 hover:bg-gray-300'
          }`}
        >
          ← Previous
        </button>

        <div className="text-sm text-slate-400">
          Time spent: {Math.floor(timeSpent / 60)}m {timeSpent % 60}s
        </div>

        <button
          onClick={onNext}
          disabled={!isAnswered()}
          className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
            isAnswered()
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-slate-800/50 text-slate-500 cursor-not-allowed'
          }`}
        >
          {currentIndex === totalQuestions - 1 ? 'Complete Quiz →' : 'Next →'}
        </button>
      </div>
    </div>
  );
};

export default QuizQuestion;
