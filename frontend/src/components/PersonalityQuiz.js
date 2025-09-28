import React, { useState } from 'react';
import { personalityQuestions, careerMatches } from '../data/personalityQuiz';

const PersonalityQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnswer = (selectedOption) => {
    const newAnswers = [...answers, selectedOption];
    setAnswers(newAnswers);

    if (currentQuestion + 1 < personalityQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults(newAnswers);
    }
  };

  const calculateResults = (allAnswers) => {
    const scores = {
      analytical: 0,
      social: 0,
      leadership: 0,
      supportive: 0
    };

    allAnswers.forEach(answer => {
      scores[answer.trait] += answer.score;
    });

    const dominantTrait = Object.keys(scores).reduce((a, b) => 
      scores[a] > scores[b] ? a : b
    );

    setResults({
      scores,
      dominantTrait,
      profile: careerMatches[dominantTrait]
    });
    setShowResults(true);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
    setResults(null);
  };

  const progress = ((currentQuestion + 1) / personalityQuestions.length) * 100;

  if (showResults && results) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-200 mb-4">Your Personality Profile</h2>
            <div className="inline-block bg-blue-100 text-blue-800 px-6 py-3 rounded-full text-xl font-semibold">
              {results.profile.type}
            </div>
          </div>

          <div className="mb-8">
            <p className="text-lg text-slate-400 text-center leading-relaxed">
              {results.profile.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-green-800 mb-4">Your Strengths</h3>
              <ul className="space-y-2">
                {results.profile.strengths.map((strength, index) => (
                  <li key={index} className="flex items-center text-green-700">
                    <span className="text-green-500 mr-2">✓</span>
                    {strength}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-4">Recommended Careers</h3>
              <ul className="space-y-2">
                {results.profile.careers.map((career, index) => (
                  <li key={index} className="flex items-center text-blue-700">
                    <span className="text-blue-500 mr-2">•</span>
                    {career}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-slate-200 mb-4">Your Personality Breakdown</h3>
            <div className="space-y-3">
              {Object.entries(results.scores).map(([trait, score]) => (
                <div key={trait} className="flex items-center">
                  <div className="w-24 text-sm font-medium text-slate-300 capitalize">
                    {trait}
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3 mx-4">
                    <div 
                      className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${(score / 10) * 100}%` }}
                    />
                  </div>
                  <div className="w-12 text-sm text-slate-400">
                    {score}/10
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <button 
              onClick={resetQuiz}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Take Quiz Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-8">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-slate-300">
              Question {currentQuestion + 1} of {personalityQuestions.length}
            </span>
            <span className="text-sm font-medium text-slate-300">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-slate-200 mb-6">
            {personalityQuestions[currentQuestion].question}
          </h2>

          <div className="space-y-3">
            {personalityQuestions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className="w-full text-left p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
              >
                <span className="text-slate-200">{option.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalityQuiz;
