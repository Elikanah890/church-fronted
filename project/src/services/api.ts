import axios from 'axios';
import { Person, Analytics } from '../types';

const API_BASE_URL = 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  getPersons: async (): Promise<Person[]> => {
    try {
      const response = await api.get('/data/persons');
      return Array.isArray(response?.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching persons:', error);
      return []; // Return empty array instead of throwing
    }
  },

  getAnalytics: async (): Promise<Analytics[]> => {
    try {
      const response = await api.get('/data/analytics');
      return Array.isArray(response?.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching analytics:', error);
      return []; // Return empty array instead of throwing
    }
  },

  getVideoFeedUrl: (): string => {
    return `${API_BASE_URL}/video_feed`;
  },
};

export default apiService;