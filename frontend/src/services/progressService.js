const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ProgressService {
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

  // Get complete dashboard data
  async getDashboard() {
    try {
      const response = await fetch(`${API_BASE_URL}/progress/dashboard`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      throw error;
    }
  }

  // Get overall statistics
  async getStats() {
    try {
      const response = await fetch(`${API_BASE_URL}/progress/stats`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching stats:', error);
      throw error;
    }
  }

  // Get resource progress
  async getResourceProgress(filters = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (filters.status) queryParams.append('status', filters.status);
      if (filters.skillId) queryParams.append('skillId', filters.skillId);
      if (filters.limit) queryParams.append('limit', filters.limit);

      const response = await fetch(`${API_BASE_URL}/progress/resources?${queryParams}`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching resource progress:', error);
      throw error;
    }
  }

  // Update resource progress
  async updateResourceProgress(resourceId, progressData) {
    try {
      const response = await fetch(`${API_BASE_URL}/progress/resources/${resourceId}`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(progressData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating progress:', error);
      throw error;
    }
  }

  // Get achievements
  async getAchievements() {
    try {
      const response = await fetch(`${API_BASE_URL}/progress/achievements`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching achievements:', error);
      throw error;
    }
  }

  // Get available achievements
  async getAvailableAchievements() {
    try {
      const response = await fetch(`${API_BASE_URL}/progress/achievements/available`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching available achievements:', error);
      throw error;
    }
  }

  // Get learning goals
  async getGoals(filters = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (filters.status) queryParams.append('status', filters.status);
      if (filters.priority) queryParams.append('priority', filters.priority);

      const response = await fetch(`${API_BASE_URL}/progress/goals?${queryParams}`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching goals:', error);
      throw error;
    }
  }

  // Create learning goal
  async createGoal(goalData) {
    try {
      const response = await fetch(`${API_BASE_URL}/progress/goals`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(goalData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating goal:', error);
      throw error;
    }
  }

  // Update learning goal
  async updateGoal(goalId, goalData) {
    try {
      const response = await fetch(`${API_BASE_URL}/progress/goals/${goalId}`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(goalData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating goal:', error);
      throw error;
    }
  }

  // Get streak data
  async getStreakData() {
    try {
      const response = await fetch(`${API_BASE_URL}/progress/streak`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching streak data:', error);
      throw error;
    }
  }

  // Update streak
  async updateStreak() {
    try {
      const response = await fetch(`${API_BASE_URL}/progress/streak/update`, {
        method: 'POST',
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating streak:', error);
      throw error;
    }
  }

  // Rate a resource
  async rateResource(resourceId, ratingData) {
    try {
      const response = await fetch(`${API_BASE_URL}/progress/resources/${resourceId}/rating`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(ratingData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error rating resource:', error);
      throw error;
    }
  }
}

export default new ProgressService();
