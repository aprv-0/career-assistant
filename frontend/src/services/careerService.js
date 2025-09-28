import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Get JWT token from localStorage (same as your other services)
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Create axios instance with common config
const createAuthenticatedRequest = () => {
  const token = getAuthToken();
  return {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  };
};

// Public career endpoints (no auth required)
export const fetchCareerRoles = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) params.append(key, filters[key]);
    });

    const response = await axios.get(`${API_BASE_URL}/careers/roles?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching career roles:', error);
    throw error;
  }
};

export const fetchCareerPaths = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) params.append(key, filters[key]);
    });

    const response = await axios.get(`${API_BASE_URL}/careers/paths?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching career paths:', error);
    throw error;
  }
};

export const fetchRoleById = async (roleId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/careers/roles/${roleId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching role details:', error);
    throw error;
  }
};

export const fetchCareerCategories = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/careers/categories`);
    return response.data.categories;
  } catch (error) {
    console.error('Error fetching career categories:', error);
    throw error;
  }
};

// Protected career endpoints (auth required)
export const getCareerRecommendations = async () => {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required. Please login first.');
    }

    const response = await axios.post(
      `${API_BASE_URL}/careers/recommendations`, 
      {}, // empty payload since user data comes from JWT
      createAuthenticatedRequest()
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching career recommendations:', error);
    throw error;
  }
};

export const analyzeSkillsGap = async (roleId) => {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required. Please login first.');
    }

    const response = await axios.post(
      `${API_BASE_URL}/careers/skills-gap`, 
      { roleId },
      createAuthenticatedRequest()
    );
    return response.data;
  } catch (error) {
    console.error('Error analyzing skills gap:', error);
    throw error;
  }
};
