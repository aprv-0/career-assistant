import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Get JWT token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Create axios instance with auth headers
const createAuthenticatedRequest = () => {
  const token = getAuthToken();
  return {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  };
};

// Public quiz endpoints (no auth required)
export const fetchQuizTemplates = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/quiz/templates`);
    return response.data;
  } catch (error) {
    console.error('Error fetching quiz templates:', error);
    throw error;
  }
};

// Protected quiz endpoints (auth required)
export const startQuizSession = async (templateId = 'comprehensive-career-quiz') => {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required. Please login first.');
    }

    const response = await axios.post(
      `${API_BASE_URL}/quiz/start`,
      { templateId },
      createAuthenticatedRequest()
    );
    return response.data;
  } catch (error) {
    console.error('Error starting quiz session:', error);
    throw error;
  }
};

export const saveQuizResponse = async (sessionId, questionId, responseData) => {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required. Please login first.');
    }

    const response = await axios.post(
      `${API_BASE_URL}/quiz/response`,
      {
        sessionId,
        questionId,
        ...responseData
      },
      createAuthenticatedRequest()
    );
    return response.data;
  } catch (error) {
    console.error('Error saving quiz response:', error);
    throw error;
  }
};

export const completeQuiz = async (sessionId) => {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required. Please login first.');
    }

    const response = await axios.post(
      `${API_BASE_URL}/quiz/complete`,
      { sessionId },
      createAuthenticatedRequest()
    );
    return response.data;
  } catch (error) {
    console.error('Error completing quiz:', error);
    throw error;
  }
};

export const fetchQuizHistory = async () => {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required. Please login first.');
    }

    const response = await axios.get(
      `${API_BASE_URL}/quiz/history`,
      createAuthenticatedRequest()
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching quiz history:', error);
    throw error;
  }
};

// Additional utility functions for better error handling
export const checkAuthStatus = () => {
  const token = getAuthToken();
  return !!token;
};

export const clearQuizCache = () => {
  // Clear any cached quiz data if needed
  localStorage.removeItem('currentQuizSession');
  localStorage.removeItem('quizResponses');
};

// Test API connection
export const testAPIConnection = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/quiz/templates`);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
