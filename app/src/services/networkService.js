import axios from 'axios';

const api = axios.create({
  baseURL: '/api/',
});

export const networkService = {
  getHomeData: async () => {
    try {
      const response = await api.get('', { params: { radius: 'true' } });
      return response.data;
    } catch (error) {
      console.error('Error fetching home data', error);
      throw error;
    }
  },

  getTrafficData: async () => {
    try {
      const response = await api.get('', { params: { traffic: 'true' } });
      return response.data;
    } catch (error) {
      console.error('Error fetching traffic data', error);
      throw error;
    }
  },

  getServerData: async () => {
    try {
      const response = await api.get('', { params: { server: 'true' } });
      return response.data;
    } catch (error) {
      console.error('Error fetching server data', error);
      throw error;
    }
  }
};
