import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const fetchJobs = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    
    // Add non-empty filters to params
    Object.keys(filters).forEach(key => {
      if (filters[key] && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });

    const response = await axios.get(`${API_BASE_URL}/jobs?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw error;
  }
};

export const fetchTrendingJobs = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/jobs/trending`);
    return response.data;
  } catch (error) {
    console.error('Error fetching trending jobs:', error);
    throw error;
  }
};

export const fetchJobCategories = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/jobs/categories`);
    return response.data.categories;
  } catch (error) {
    console.error('Error fetching job categories:', error);
    throw error;
  }
};
