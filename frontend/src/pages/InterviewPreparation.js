import React, { useState, useEffect } from 'react';
import { 
  fetchInterviewQuestions, 
  fetchInterviewMetadata, 
  fetchInterviewResources,
  fetchUserInterviewProgress
} from '../services/interviewService';
import InterviewQuestionCard from '../components/InterviewQuestionCard';
import MockInterview from '../components/MockInterview';

const InterviewPreparation = () => {
  const [activeTab, setActiveTab] = useState('practice'); // 'practice', 'mock-interview', 'progress', 'resources'
  const [questions, setQuestions] = useState([]);
  const [resources, setResources] = useState([]);
  const [userProgress, setUserProgress] = useState(null);
  const [metadata, setMetadata] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Filters state
  const [filters, setFilters] = useState({
    category: '',
    difficulty: '',
    jobRole: '',
    experienceLevel: ''
  });

  // Mock interview state
  const [showMockInterview, setShowMockInterview] = useState(false);
  const [sessionConfig, setSessionConfig] = useState({});
  const [sessionResults, setSessionResults] = useState(null);

  useEffect(() => {
    loadInitialData();
    loadMetadata();
  }, []);

  useEffect(() => {
    if (activeTab === 'practice') {
      loadQuestions();
    } else if (activeTab === 'resources') {
      loadResources();
    } else if (activeTab === 'progress') {
      loadUserProgress();
    }
  }, [activeTab, filters]);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      await loadQuestions();
    } finally {
      setLoading(false);
    }
  };

  const loadQuestions = async () => {
    try {
      const response = await fetchInterviewQuestions(filters);
      setQuestions(response.questions || []);
    } catch (err) {
      setError('Failed to load interview questions');
      console.error('Error loading questions:', err);
    }
  };

  const loadResources = async () => {
    try {
      const response = await fetchInterviewResources();
      setResources(response.resources || []);
    } catch (err) {
      setError('Failed to load interview resources');
      console.error('Error loading resources:', err);
    }
  };

  const loadUserProgress = async () => {
    try {
      const response = await fetchUserInterviewProgress();
      setUserProgress(response.progress);
    } catch (err) {
      setError('Failed to load progress. Please make sure you are logged in.');
      console.error('Error loading progress:', err);
    }
  };

  const loadMetadata = async () => {
    try {
      const response = await fetchInterviewMetadata();
      setMetadata(response);
    } catch (err) {
      console.error('Error loading metadata:', err);
    }
  };

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      difficulty: '',
      jobRole: '',
      experienceLevel: ''
    });
  };

  const startMockInterview = (config) => {
    setSessionConfig(config);
    setShowMockInterview(true);
  };

  const handleMockInterviewComplete = (results) => {
    setSessionResults(results);
    setShowMockInterview(false);
    setActiveTab('progress');
    loadUserProgress(); // Refresh progress data
  };

  const handleStartPractice = (question) => {
    // Start a quick practice session with just this question
    startMockInterview({
      sessionType: 'practice',
      targetRole: question.jobRole,
      difficulty: question.difficulty,
      category: question.category,
      experienceLevel: question.experienceLevel,
      questionCount: 1
    });
  };

  if (showMockInterview) {
    return (
      <MockInterview
        sessionConfig={sessionConfig}
        onComplete={handleMockInterviewComplete}
        onCancel={() => setShowMockInterview(false)}
      />
    );
  }

  return (
    <div className="min-h-screen py-4 px-2 sm:py-8 sm:px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 px-2">
          <div className="inline-block bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-full p-4 mb-4 shadow-lg">
            <span className="text-4xl">🎤</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-lightPink to-secondary bg-clip-text text-transparent mb-2 sm:mb-4">
            Interview Preparation
          </h1>
          <p className="text-sm sm:text-lg text-lightPink max-w-2xl mx-auto leading-relaxed">
            Master your interview skills with AI-powered practice sessions, 
            personalized feedback, and comprehensive preparation resources.
          </p>
        </div>

        {/* Session Results Banner */}
        {sessionResults && (
          <div className="bg-dark/20 border border-lightPink/30 rounded-lg p-4 sm:p-6 mb-6 mx-2 sm:mx-0">
            <div className="flex items-start">
              <span className="text-2xl mr-3">🎉</span>
              <div>
                <h3 className="font-semibold text-lightPink mb-2">
                  Interview Session Completed!
                </h3>
                <div className="text-lightPink text-sm">
                  <p>Overall Score: <strong>{Math.round(sessionResults.overallScore)}%</strong></p>
                  <p>Great job! Check your progress tab to see detailed feedback.</p>
                </div>
                <button
                  onClick={() => setSessionResults(null)}
                  className="mt-2 text-xs text-lightPink hover:text-lightPink transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Stats Banner */}
        {!loading && !error && userProgress && (
          <div className="bg-gradient-to-r from-richPurple/20 to-deepPink/20 backdrop-blur-sm border border-lightPink/30 rounded-lg p-4 sm:p-6 mb-6 mx-2 sm:mx-0">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {userProgress.totalSessions || 0}
                </div>
                <div className="text-lightPink">Practice Sessions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {Math.round(userProgress.averageScore) || 0}%
                </div>
                <div className="text-lightPink">Average Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {userProgress.totalQuestionsAnswered || 0}
                </div>
                <div className="text-lightPink">Questions Practiced</div>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <div className="bg-dark backdrop-blur-sm rounded-lg p-1 shadow-lg border border-deepPurple/50 w-full max-w-2xl">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
              {[
                { key: 'practice', label: 'Practice', icon: '📝' },
                { key: 'mock-interview', label: 'Mock Interview', icon: '🎤' },
                { key: 'progress', label: 'Progress', icon: '📊' },
                { key: 'resources', label: 'Resources', icon: '📚' }
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-2 sm:px-4 py-2 rounded-md font-medium transition-all duration-300 text-xs sm:text-sm ${
                    activeTab === tab.key
                      ? 'bg-gradient-to-r from-richPurple to-deepPink text-white shadow-lg'
                      : 'text-lightPink hover:text-white hover:bg-deepPurple/50'
                  }`}
                >
                  <span className="mr-1">{tab.icon}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Practice Tab */}
        {activeTab === 'practice' && (
          <div>
            {/* Filters */}
            <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 p-4 sm:p-6 rounded-lg shadow-lg mb-6 mx-2 sm:mx-0">
              <h3 className="text-lg font-semibold text-white mb-4">Find Practice Questions</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full px-3 py-2 border border-deepPurple/50 rounded-md focus:ring-2 focus:ring-lightPink"
                >
                  <option value="">All Categories</option>
                  {metadata.categories?.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>

                <select
                  value={filters.difficulty}
                  onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                  className="w-full px-3 py-2 border border-deepPurple/50 rounded-md focus:ring-2 focus:ring-lightPink"
                >
                  <option value="">All Difficulties</option>
                  {metadata.difficulties?.map(diff => (
                    <option key={diff.value} value={diff.value}>{diff.label}</option>
                  ))}
                </select>

                <select
                  value={filters.jobRole}
                  onChange={(e) => handleFilterChange('jobRole', e.target.value)}
                  className="w-full px-3 py-2 border border-deepPurple/50 rounded-md focus:ring-2 focus:ring-lightPink"
                >
                  <option value="">All Job Roles</option>
                  {metadata.jobRoles?.map(role => (
                    <option key={role.value} value={role.value}>{role.label}</option>
                  ))}
                </select>

                <select
                  value={filters.experienceLevel}
                  onChange={(e) => handleFilterChange('experienceLevel', e.target.value)}
                  className="w-full px-3 py-2 border border-deepPurple/50 rounded-md focus:ring-2 focus:ring-lightPink"
                >
                  <option value="">All Levels</option>
                  {metadata.experienceLevels?.map(level => (
                    <option key={level.value} value={level.value}>{level.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-between items-center">
                <div className="text-sm text-lightPink">
                  {questions.length} questions found
                </div>
                <button
                  onClick={clearFilters}
                  className="text-sm text-lightPink hover:text-primary-300 font-medium"
                >
                  Clear Filters
                </button>
              </div>
            </div>

            {/* Questions List */}
            <div className="mx-2 sm:mx-0">
              {loading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg p-6 animate-pulse">
                      <div className="h-4 bg-gray-300 rounded w-3/4 mb-4"></div>
                      <div className="h-3 bg-gray-300 rounded w-1/2 mb-2"></div>
                      <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                    </div>
                  ))}
                </div>
              ) : error ? (
                <div className="bg-dark/50 border border-deepPink/30 rounded-lg p-6 text-center">
                  <div className="text-lightPink font-medium mb-2">Error</div>
                  <div className="text-lightPink text-sm">{error}</div>
                </div>
              ) : questions.length === 0 ? (
                <div className="bg-dark/50 border border-deepPurple/50 rounded-lg p-8 text-center">
                  <div className="text-lightPink text-4xl mb-4">📝</div>
                  <div className="text-lightPink mb-2 font-medium">No questions found</div>
                  <div className="text-lightPink text-sm">Try adjusting your filters</div>
                </div>
              ) : (
                <div className="space-y-4">
                  {questions.map(question => (
                    <InterviewQuestionCard
                      key={question.questionId}
                      question={question}
                      onStartPractice={handleStartPractice}
                      showPracticeButton={true}
                      showDetails={true}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mock Interview Tab */}
        {activeTab === 'mock-interview' && (
          <div className="mx-2 sm:mx-0">
            <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Start Mock Interview</h3>
              <p className="text-lightPink mb-6">
                Practice with a complete interview session tailored to your target role and experience level.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Quick Practice */}
                <div className="border border-deepPurple/50 rounded-lg p-4">
                  <h4 className="font-semibold text-white mb-2">🚀 Quick Practice</h4>
                  <p className="text-sm text-lightPink mb-4">5 random questions, mixed difficulty</p>
                  <button
                    onClick={() => startMockInterview({
                      sessionType: 'practice',
                      difficulty: 'mixed',
                      questionCount: 5
                    })}
                    className="w-full bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white py-2 rounded-lg text-sm font-medium"
                  >
                    Start Quick Practice
                  </button>
                </div>

                {/* Technical Focus */}
                <div className="border border-deepPurple/50 rounded-lg p-4">
                  <h4 className="font-semibold text-white mb-2">🔧 Technical Focus</h4>
                  <p className="text-sm text-lightPink mb-4">Technical questions for developers</p>
                  <button
                    onClick={() => startMockInterview({
                      sessionType: 'mock-interview',
                      category: 'technical',
                      difficulty: 'medium',
                      questionCount: 7
                    })}
                    className="w-full bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white py-2 rounded-lg text-sm font-medium"
                  >
                    Start Technical Interview
                  </button>
                </div>

                {/* Behavioral Focus */}
                <div className="border border-deepPurple/50 rounded-lg p-4">
                  <h4 className="font-semibold text-white mb-2">🤝 Behavioral Focus</h4>
                  <p className="text-sm text-lightPink mb-4">Behavioral and situational questions</p>
                  <button
                    onClick={() => startMockInterview({
                      sessionType: 'mock-interview',
                      category: 'behavioral',
                      difficulty: 'medium',
                      questionCount: 6
                    })}
                    className="w-full bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white py-2 rounded-lg text-sm font-medium"
                  >
                    Start Behavioral Interview
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Progress Tab */}
        {activeTab === 'progress' && (
          <div className="mx-2 sm:mx-0">
            {userProgress ? (
              <div className="space-y-6">
                {/* Overall Stats */}
                <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Your Progress</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-dark/50 rounded-lg">
                      <div className="text-2xl font-bold text-lightPink">
                        {userProgress.totalSessions}
                      </div>
                      <div className="text-sm text-lightPink">Total Sessions</div>
                    </div>
                    <div className="text-center p-4 bg-dark/50 rounded-lg">
                      <div className="text-2xl font-bold text-lightPink">
                        {Math.round(userProgress.averageScore)}%
                      </div>
                      <div className="text-sm text-lightPink">Average Score</div>
                    </div>
                    <div className="text-center p-4 bg-dark/50 rounded-lg">
                      <div className="text-2xl font-bold text-lightPink">
                        {userProgress.totalQuestionsAnswered}
                      </div>
                      <div className="text-sm text-lightPink">Questions Answered</div>
                    </div>
                  </div>
                </div>

                {/* Recent Session Results */}
                {sessionResults && (
                  <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Latest Session Results</h3>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-dark/50 rounded-lg">
                        <span className="font-medium">Overall Score</span>
                        <span className="text-xl font-bold text-lightPink">
                          {Math.round(sessionResults.overallScore)}%
                        </span>
                      </div>

                      {sessionResults.strengths && sessionResults.strengths.length > 0 && (
                        <div>
                          <h4 className="font-medium text-lightPink mb-2">✅ Strengths:</h4>
                          <ul className="text-sm text-lightPink space-y-1">
                            {sessionResults.strengths.map((strength, index) => (
                              <li key={index} className="flex items-start">
                                <span className="mr-2 text-lightPink">•</span>
                                {strength}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {sessionResults.improvements && sessionResults.improvements.length > 0 && (
                        <div>
                          <h4 className="font-medium text-lightPink mb-2">📈 Areas for Improvement:</h4>
                          <ul className="text-sm text-lightPink space-y-1">
                            {sessionResults.improvements.map((improvement, index) => (
                              <li key={index} className="flex items-start">
                                <span className="mr-2 text-lightPink">•</span>
                                {improvement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {sessionResults.nextSteps && sessionResults.nextSteps.length > 0 && (
                        <div>
                          <h4 className="font-medium text-lightPink mb-2">🎯 Next Steps:</h4>
                          <ul className="text-sm text-lightPink space-y-1">
                            {sessionResults.nextSteps.map((step, index) => (
                              <li key={index} className="flex items-start">
                                <span className="mr-2 text-lightPink">•</span>
                                {step}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6 text-center">
                <div className="text-lightPink text-4xl mb-4">📊</div>
                <div className="text-lightPink mb-2 font-medium">No progress data yet</div>
                <div className="text-lightPink text-sm mb-4">
                  Start practicing interviews to see your progress here
                </div>
                <button
                  onClick={() => setActiveTab('practice')}
                  className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                  Start Practicing
                </button>
              </div>
            )}
          </div>
        )}

        {/* Resources Tab */}
        {activeTab === 'resources' && (
          <div className="mx-2 sm:mx-0">
            <div className="space-y-4">
              {resources.length === 0 ? (
                <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6 text-center">
                  <div className="text-lightPink text-4xl mb-4">📚</div>
                  <div className="text-lightPink mb-2 font-medium">No resources found</div>
                </div>
              ) : (
                resources.map(resource => (
                  <div key={resource.resourceId} className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg p-6">
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">
                        {resource.type === 'tip' ? '💡' : 
                         resource.type === 'checklist' ? '✅' : 
                         resource.type === 'article' ? '📄' : '📚'}
                      </span>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-2">
                          {resource.title}
                        </h3>
                        <div className="text-sm text-lightPink mb-3">
                          {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)} • {resource.category}
                        </div>
                        <div className="text-lightPink whitespace-pre-line">
                          {resource.content}
                        </div>
                        {resource.tags && resource.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-3">
                            {resource.tags.map(tag => (
                              <span key={tag} className="px-2 py-1 bg-dark text-lightPink rounded-md text-xs">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewPreparation;
