const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class SkillsService {
  getAuthToken() {
    return localStorage.getItem('token');
  }

  getAuthHeaders() {
    const token = this.getAuthToken();
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    };
  }

  async getSkills(filters = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (filters.category) queryParams.append('category', filters.category);
      if (filters.difficulty) queryParams.append('difficulty', filters.difficulty);
      if (filters.search) queryParams.append('search', filters.search);

      const response = await fetch(`${API_BASE_URL}/skills?${queryParams}`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching skills:', error);
      throw error;
    }
  }

  async getCategories() {
    try {
      const response = await fetch(`${API_BASE_URL}/skills/categories`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  }

  async getUserSkills() {
    try {
      const response = await fetch(`${API_BASE_URL}/skills/user`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching user skills:', error);
      throw error;
    }
  }

  async updateUserSkill(skillData) {
    try {
      const response = await fetch(`${API_BASE_URL}/skills/user`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(skillData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating user skill:', error);
      throw error;
    }
  }

  // Updated to use enhanced resources endpoint
  async getSkillResources(skillId, filters = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (filters.difficulty) queryParams.append('difficulty', filters.difficulty);
      if (filters.provider) queryParams.append('provider', filters.provider);
      if (filters.free) queryParams.append('free', filters.free);
      if (filters.limit) queryParams.append('limit', filters.limit);

      const response = await fetch(`${API_BASE_URL}/skills/resources/${skillId}/enhanced?${queryParams}`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching skill resources:', error);
      throw error;
    }
  }

  // New method to get popular resources
  async getPopularResources(filters = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (filters.category) queryParams.append('category', filters.category);
      if (filters.limit) queryParams.append('limit', filters.limit);

      const response = await fetch(`${API_BASE_URL}/skills/resources/popular?${queryParams}`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching popular resources:', error);
      throw error;
    }
  }

  async analyzeSkills(targetCareer) {
    try {
      const response = await fetch(`${API_BASE_URL}/skills/analyze`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ targetCareer })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error analyzing skills:', error);
      throw error;
    }
  }
}

export default new SkillsService();
