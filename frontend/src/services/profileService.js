const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ProfileService {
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

  // Get user profile
  async getProfile() {
    try {
      const response = await fetch(`${API_BASE_URL}/profile`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw error;
    }
  }

  // Update profile section
  async updateProfileSection(section, data) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/${section}`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating profile section:', error);
      throw error;
    }
  }

  // Delete profile item
  async deleteProfileItem(section, itemId) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/${section}/${itemId}`, {
        method: 'DELETE',
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error deleting profile item:', error);
      throw error;
    }
  }

  // Get profile analytics
  async getAnalytics() {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/analytics`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching analytics:', error);
      throw error;
    }
  }

  // Get profile summary
  async getSummary() {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/summary`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching summary:', error);
      throw error;
    }
  }

  // Get templates
  async getTemplates(type) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/templates/${type}`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching templates:', error);
      throw error;
    }
  }

  // Export profile
  async exportProfile() {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/export/json`, {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'my-profile.json';
      a.click();
      window.URL.revokeObjectURL(url);

      return { success: true, message: 'Profile exported successfully' };
    } catch (error) {
      console.error('Error exporting profile:', error);
      throw error;
    }
  }
}

export default new ProfileService();
