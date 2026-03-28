import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10s timeout for better UX
});

// Interceptor for Global Exception Handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const customError = {
      message: error.response?.data?.error || 'Neural link failed. Check your connection.',
      status: error.response?.status || 0,
      timestamp: new Date().toISOString()
    };
    
    console.error(`[\u274C] API EXCEPTION:`, customError);
    
    // Proactively throw the error so the UI can catch it via try/catch
    return Promise.reject(customError);
  }
);

export const getLessons = () => api.get('/lessons/');
export const createLesson = (lessonData) => {
  if (lessonData.file) {
    const formData = new FormData();
    formData.append('topic', lessonData.topic);
    if (lessonData.description) formData.append('description', lessonData.description);
    formData.append('file', lessonData.file);
    return api.post('/lessons/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }
  return api.post('/lessons/', lessonData);
};
export const reviseLesson = (id) => api.put(`/lessons/${id}/revise/`);
export const deleteLesson = (id) => api.delete(`/lessons/${id}/`);

export default api;
