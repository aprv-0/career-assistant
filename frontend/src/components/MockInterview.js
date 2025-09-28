import React, { useState, useEffect, useRef } from 'react';
import { createMockInterviewSession, updateSessionAnswer, completeInterviewSession } from '../services/interviewService';

const MockInterview = ({ sessionConfig, onComplete, onCancel }) => {
  const [session, setSession] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [confidence, setConfidence] = useState(3);
  const [loading, setLoading] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);

  const timerRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (sessionConfig && !session) {
      initializeSession();
    }
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [sessionConfig]);

  useEffect(() => {
    if (isActive && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setIsActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isActive, timeRemaining]);

  const initializeSession = async () => {
    try {
      setLoading(true);
      const response = await createMockInterviewSession(sessionConfig);
      setSession(response.session);
    } catch (error) {
      console.error('Failed to initialize session:', error);
    } finally {
      setLoading(false);
    }
  };

  const startQuestion = () => {
    if (session && session.questions[currentQuestionIndex]) {
      const questionTimeLimit = 5 * 60; // 5 minutes per question
      setTimeRemaining(questionTimeLimit);
      setIsActive(true);
      setSessionStarted(true);
      if (textareaRef.current) {
        textareaRef.current.focus();
      }
    }
  };

  const submitAnswer = async () => {
    if (!session || !userAnswer.trim()) return;

    try {
      setLoading(true);
      const answerData = {
        answer: userAnswer,
        timeSpent: (5 * 60) - timeRemaining, // Calculate time spent
        confidence: confidence
      };

      await updateSessionAnswer(session.sessionId, currentQuestionIndex, answerData);
      
      // Move to next question or complete session
      if (currentQuestionIndex < session.questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setUserAnswer('');
        setConfidence(3);
        setIsActive(false);
        setTimeRemaining(0);
      } else {
        await completeSession();
      }
    } catch (error) {
      console.error('Failed to submit answer:', error);
    } finally {
      setLoading(false);
    }
  };

  const completeSession = async () => {
    try {
      setLoading(true);
      const response = await completeInterviewSession(session.sessionId);
      if (onComplete) {
        onComplete(response.session);
      }
    } catch (error) {
      console.error('Failed to complete session:', error);
    } finally {
      setLoading(false);
    }
  };

  const skipQuestion = () => {
    if (currentQuestionIndex < session.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setUserAnswer('');
      setConfidence(3);
      setIsActive(false);
      setTimeRemaining(0);
    } else {
      completeSession();
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading && !session) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="text-lg text-slate-400">Preparing your interview session...</div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <div className="text-red-600 font-medium mb-2">Failed to Initialize Session</div>
        <div className="text-red-500 text-sm">Please try again or check your connection.</div>
      </div>
    );
  }

  const currentQuestion = session.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + (isActive ? 0.5 : (userAnswer ? 1 : 0))) / session.questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-200">Mock Interview Session</h1>
            <p className="text-slate-400">Question {currentQuestionIndex + 1} of {session.questions.length}</p>
          </div>
          <button
            onClick={onCancel}
            className="text-slate-400 hover:text-slate-300 px-3 py-1 rounded-md border border-slate-600/50"
          >
            Cancel
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-700 rounded-full h-2 mb-4">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Timer */}
        {sessionStarted && (
          <div className="flex justify-center mb-4">
            <div className={`text-2xl font-mono font-bold px-4 py-2 rounded-lg ${
              timeRemaining < 60 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
            }`}>
              {formatTime(timeRemaining)}
            </div>
          </div>
        )}
      </div>

      {/* Question */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6 mb-6">
        <h2 className="text-xl font-semibold text-white mb-4">
          {currentQuestion.question}
        </h2>

        {!sessionStarted && (
          <div className="text-center py-8">
            <button
              onClick={startQuestion}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg text-lg font-medium"
            >
              Start Answering
            </button>
          </div>
        )}

        {sessionStarted && (
          <div className="space-y-4">
            <textarea
              ref={textareaRef}
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full h-40 p-4 border border-slate-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={!isActive}
            />

            {/* Confidence Slider */}
            <div className="bg-slate-800/30 p-4 rounded-lg">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                How confident are you with this answer? ({confidence}/5)
              </label>
              <input
                type="range"
                min="1"
                max="5"
                value={confidence}
                onChange={(e) => setConfidence(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>Not Confident</span>
                <span>Very Confident</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between">
              <button
                onClick={skipQuestion}
                className="text-slate-400 hover:text-slate-200 px-4 py-2 border border-slate-600/50 rounded-lg"
                disabled={loading}
              >
                Skip Question
              </button>
              <button
                onClick={submitAnswer}
                disabled={!userAnswer.trim() || loading}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white px-6 py-2 rounded-lg font-medium"
              >
                {loading ? 'Submitting...' : 
                 currentQuestionIndex === session.questions.length - 1 ? 'Complete Interview' : 'Next Question'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MockInterview;
