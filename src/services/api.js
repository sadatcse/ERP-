import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || '/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

apiClient.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('TEXFLOW_JWT_TOKEN') : '';
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

export const loginApi = async (username, password) => {
  const res = await apiClient.post('/auth/login', { username, password });
  return res.data;
};

export const fetchCollectionApi = async (colName) => {
  const res = await apiClient.get(`/${colName}`);
  return res.data;
};

export const createRecordApi = async (colName, data) => {
  const res = await apiClient.post(`/${colName}`, data);
  return res.data;
};

export const updateRecordApi = async (colName, id, data) => {
  const res = await apiClient.put(`/${colName}/${id}`, data);
  return res.data;
};

export const deleteRecordApi = async (colName, id) => {
  const res = await apiClient.delete(`/${colName}/${id}`);
  return res.data;
};

export const fetchDashboardStatsApi = async () => {
  const res = await apiClient.get('/analytics/dashboard');
  return res.data;
};

export const seedDatabaseApi = async () => {
  const res = await apiClient.post('/seed');
  return res.data;
};

export default apiClient;
