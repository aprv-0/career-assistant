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

// Public interview endpoints (no auth required)
export const fetchInterviewQuestions = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) params.append(key, filters[key]);
    });

    const response = await axios.get(`${API_BASE_URL}/interviews/questions?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching interview questions:', error);
    throw error;
  }
};

export const fetchInterviewMetadata = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/interviews/metadata`);
    return response.data;
  } catch (error) {
    console.error('Error fetching interview metadata:', error);
    throw error;
  }
};

export const fetchInterviewResources = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) params.append(key, filters[key]);
    });

    const response = await axios.get(`${API_BASE_URL}/interviews/resources?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching interview resources:', error);
    throw error;
  }
};

// Protected interview endpoints (auth required)
export const createMockInterviewSession = async (sessionConfig) => {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required. Please login first.');
    }

    const response = await axios.post(
      `${API_BASE_URL}/interviews/sessions`,
      sessionConfig,
      createAuthenticatedRequest()
    );
    return response.data;
  } catch (error) {
    console.error('Error creating mock interview session:', error);
    throw error;
  }
};

export const updateSessionAnswer = async (sessionId, questionIndex, answerData) => {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required. Please login first.');
    }

    const response = await axios.patch(
      `${API_BASE_URL}/interviews/sessions/${sessionId}/answers/${questionIndex}`,
      answerData,
      createAuthenticatedRequest()
    );
    return response.data;
  } catch (error) {
    console.error('Error updating session answer:', error);
    throw error;
  }
};

export const completeInterviewSession = async (sessionId) => {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required. Please login first.');
    }

    const response = await axios.post(
      `${API_BASE_URL}/interviews/sessions/${sessionId}/complete`,
      {},
      createAuthenticatedRequest()
    );
    return response.data;
  } catch (error) {
    console.error('Error completing interview session:', error);
    throw error;
  }
};

export const fetchUserInterviewProgress = async () => {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required. Please login first.');
    }

    const response = await axios.get(
      `${API_BASE_URL}/interviews/progress`,
      createAuthenticatedRequest()
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching user interview progress:', error);
    throw error;
  }
};
