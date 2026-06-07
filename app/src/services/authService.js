import axios from 'axios';

const API_BASE = ''; // Proxied via vite

export const authService = {
  login: async (username, password) => {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    formData.append('login', 'true');

    try {
      const response = await axios.post(`${API_BASE}/login`, formData);
      // The backend returns status true/false or redirects
      if (response.data && response.data.status) {
        const user = { username, name: response.data.name || 'Administrator' };
        localStorage.setItem('user', JSON.stringify(user));
        return response.data;
      }
      return response.data;
    } catch (error) {
      console.error('Login error', error);
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('user'));
  }
};
