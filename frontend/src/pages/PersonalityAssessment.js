import React from 'react';
import PersonalityQuiz from '../components/PersonalityQuiz';

const PersonalityAssessment = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Personality Assessment
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Discover your career personality and get personalized career recommendations 
            based on your preferences and work style.
          </p>
        </div>
        
        <PersonalityQuiz />
      </div>
    </div>
  );
};

export default PersonalityAssessment;
