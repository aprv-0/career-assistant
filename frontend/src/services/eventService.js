import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const fetchEvents = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    
    // Add non-empty filters to params
    Object.keys(filters).forEach(key => {
      if (filters[key] && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });

    const response = await axios.get(`${API_BASE_URL}/events?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching events:', error);
    throw error;
  }
};

export const fetchUpcomingEvents = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/events/upcoming`);
    return response.data;
  } catch (error) {
    console.error('Error fetching upcoming events:', error);
    throw error;
  }
};

export const fetchEventCategories = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/events/categories`);
    return response.data.categories;
  } catch (error) {
    console.error('Error fetching event categories:', error);
    throw error;
  }
};
