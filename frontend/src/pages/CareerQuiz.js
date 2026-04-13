import React, { useState, useEffect } from 'react';
import { 
  fetchQuizTemplates, 
  startQuizSession, 
  saveQuizResponse, 
  completeQuiz,
  fetchQuizHistory 
} from '../services/quizService';
import QuizQuestion from '../components/QuizQuestion';
import QuizResults from '../components/QuizResults';

const CareerQuiz = () => {
  const [currentView, setCurrentView] = useState('templates'); // 'templates', 'quiz', 'results', 'history'
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [quizSession, setQuizSession] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState({});
  const [results, setResults] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      setLoading(true);
      const response = await fetchQuizTemplates();
      setTemplates(response.templates || []);
    } catch (err) {
      setError('Failed to load quiz templates');
      console.error('Error loading templates:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadHistory = async () => {
    try {
      setLoading(true);
      const response = await fetchQuizHistory();
      setHistory(response.sessions || []);
    } catch (err) {
      setError('Failed to load quiz history');
      console.error('Error loading history:', err);
    } finally {
      setLoading(false);
    }
  };

  const startQuiz = async (templateId) => {
    try {
      setLoading(true);
      setError(null);
      
      const session = await startQuizSession(templateId);
      setQuizSession(session);
      setQuestions(session.questions);
      setCurrentQuestionIndex(0);
      setResponses({});
      setCurrentView('quiz');
    } catch (err) {
      setError('Failed to start quiz. Please try again.');
      console.error('Error starting quiz:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (questionId, responseData) => {
    try {
      // Save locally first
      setResponses(prev => ({ ...prev, [questionId]: responseData }));
      
      // Save to backend
      await saveQuizResponse(quizSession.sessionId, questionId, responseData);
    } catch (err) {
      console.error('Error saving response:', err);
      // Continue with local storage for better UX
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const finishQuiz = async () => {
    try {
      setLoading(true);
      const response = await completeQuiz(quizSession.sessionId);
      setResults(response.results);
      setCurrentView('results');
    } catch (err) {
      setError('Failed to complete quiz. Please try again.');
      console.error('Error completing quiz:', err);
    } finally {
      setLoading(false);
    }
  };

  const resetQuiz = () => {
    setCurrentView('templates');
    setQuizSession(null);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setResponses({});
    setResults(null);
    setError(null);
  };

  const showHistory = () => {
    loadHistory();
    setCurrentView('history');
  };

  // Template Selection View
  const renderTemplateSelection = () => (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-full p-6 mb-4 shadow-lg">
            <span className="text-6xl">🧠</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-lightPink to-secondary bg-clip-text text-transparent mb-4">
            Career Quiz
          </h1>
          <p className="text-lg text-lightPink max-w-2xl mx-auto leading-relaxed">
            Discover your ideal career path through our AI-powered assessment. 
            Answer questions about your personality, interests, and preferences.
          </p>
        </div>

        {/* Quiz Templates */}
        {loading ? (
          <div className="flex justify-center items-center min-h-64">
            <div className="text-lg text-lightPink">Loading quiz templates...</div>
          </div>
        ) : error ? (
          <div className="bg-deepPurple/20 border border-deepPink/30 rounded-lg p-6 text-center">
            <div className="text-lightPink font-medium mb-2">Error</div>
            <div className="text-lightPink text-sm mb-4">{error}</div>
            <button 
              onClick={loadTemplates}
              className="bg-gradient-to-r from-deepPink to-richPurple hover:from-deepPink/90 hover:to-richPurple/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {templates.map(template => (
              <div key={template.templateId} className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">
                    {template.templateId === 'comprehensive-career-quiz' ? '🎯' : '⚡'}
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    {template.name}
                  </h3>
                </div>
                
                <p className="text-lightPink mb-4 leading-relaxed">
                  {template.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-lightPink mb-6">
                  <span className="flex items-center">
                    <span className="mr-1">⏱️</span>
                    ~{template.duration} minutes
                  </span>
                  <span className="flex items-center">
                    <span className="mr-1">📝</span>
                    {template.questionCount} questions
                  </span>
                </div>

                <button
                  onClick={() => startQuiz(template.templateId)}
                  className="w-full bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Start Quiz
                </button>
              </div>
            ))}
          </div>
        )}

        {/* History Button */}
        <div className="text-center mt-8">
          <button
            onClick={showHistory}
            className="text-lightPink hover:text-lightPink font-medium px-4 py-2 rounded-lg border border-deepPurple/50 hover:bg-deepPurple/50"
          >
            📊 View Previous Results
          </button>
        </div>
      </div>
    </div>
  );

  // Quiz Taking View
  const renderQuiz = () => {
    if (!quizSession || !questions.length) {
      return (
        <div className="flex justify-center items-center min-h-screen">
          <div className="text-lg text-lightPink">Loading quiz...</div>
        </div>
      );
    }

    const currentQuestion = questions[currentQuestionIndex];
    const existingAnswer = responses[currentQuestion.questionId];

    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white py-8">
        {/* Quiz Header */}
        <div className="max-w-4xl mx-auto px-4 mb-4">
          <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
              <div>
                <h1 className="text-xl font-bold text-lightPink mb-1">
                  {quizSession.template.name}
                </h1>
                <p className="text-sm text-lightPink">
                  {quizSession.template.description}
                </p>
              </div>
              <button
                onClick={resetQuiz}
                className="mt-3 sm:mt-0 text-lightPink hover:text-lightPink px-3 py-1 rounded border border-deepPurple/50 text-sm"
              >
                Exit Quiz
              </button>
            </div>
          </div>
        </div>

        <QuizQuestion
          question={currentQuestion}
          currentIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onPrevious={handlePrevious}
          initialAnswer={existingAnswer}
        />

        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
            <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg p-6 text-center">
              <div className="text-lg font-medium text-lightPink mb-2">Processing your responses...</div>
              <div className="text-sm text-lightPink">This may take a few moments</div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Results View
  const renderResults = () => (
    <QuizResults 
      results={results}
      onStartNew={resetQuiz}
      onViewHistory={showHistory}
    />
  );

  // History View
  const renderHistory = () => (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-full p-4 mb-4 shadow-lg">
            <span className="text-4xl">📊</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-lightPink mb-4">
            Quiz History
          </h1>
          <p className="text-lightPink max-w-2xl mx-auto">
            Review your previous career quiz results and track your progress over time.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center min-h-64">
            <div className="text-lg text-lightPink">Loading history...</div>
          </div>
        ) : history.length === 0 ? (
          <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-8 text-center">
            <div className="text-slate-500 text-4xl mb-4">📋</div>
            <div className="text-lightPink mb-2 font-medium">No quiz history yet</div>
            <div className="text-lightPink text-sm mb-4">
              Take your first career quiz to see results here
            </div>
            <button
              onClick={resetQuiz}
              className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Take a Quiz
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((session, index) => (
              <div key={session.sessionId} className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      Quiz Session #{history.length - index}
                    </h3>
                    <div className="text-sm text-lightPink">
                      <div>Completed: {new Date(session.completedAt).toLocaleDateString()}</div>
                      <div>Status: <span className="capitalize">{session.status}</span></div>
                    </div>
                  </div>
                  
                  {session.results && session.results.topCareers && session.results.topCareers.length > 0 && (
                    <div className="mt-3 sm:mt-0">
                      <div className="text-sm text-lightPink mb-1">Top Match</div>
                      <div className="font-medium text-lightPink">
                        {session.results.topCareers[0].title}
                      </div>
                      <div className="text-sm text-lightPink font-medium">
                        {session.results.topCareers[0].matchScore}% match
                      </div>
                    </div>
                  )}
                </div>

                {session.results && session.results.topCareers && session.results.topCareers.length > 0 && (
                  <div className="border-t border-deepPurple/50 pt-4">
                    <div className="text-sm font-medium text-lightPink mb-2">All Career Matches:</div>
                    <div className="flex flex-wrap gap-2">
                      {session.results.topCareers.slice(0, 3).map((career, idx) => (
                        <span key={idx} className="px-2 py-1 bg-dark text-lightPink rounded text-sm">
                          {career.title} ({career.matchScore}%)
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Back Button */}
        <div className="text-center mt-8">
          <button
            onClick={resetQuiz}
            className="bg-dark hover:bg-slate-600 text-lightPink px-6 py-2 rounded-lg font-medium"
          >
            ← Back to Quizzes
          </button>
        </div>
      </div>
    </div>
  );

  // Main render logic
  return (
    <>
      {currentView === 'templates' && renderTemplateSelection()}
      {currentView === 'quiz' && renderQuiz()}
      {currentView === 'results' && renderResults()}
      {currentView === 'history' && renderHistory()}
      
      {error && currentView === 'quiz' && (
        <div className="fixed bottom-4 right-4 bg-deepPurple/20 border border-deepPink/30 text-lightPink px-4 py-3 rounded-lg shadow-lg">
          <div className="flex items-center">
            <span className="mr-2">⚠️</span>
            <span className="text-sm">{error}</span>
            <button 
              onClick={() => setError(null)}
              className="ml-3 text-red-500 hover:text-lightPink"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CareerQuiz;
