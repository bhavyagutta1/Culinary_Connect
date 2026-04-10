import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// Attach token from localStorage on every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('cc_token');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('cc_token');
      localStorage.removeItem('cc_user');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  logout:   ()     => api.post('/auth/logout'),
};

export const recipeAPI = {
  getAll:       ()       => api.get('/recipes'),
  getById:      (id)     => api.get(`/recipes/${id}`),
  create:       (data)   => api.post('/recipes', data),
  update:       (id, d)  => api.put(`/recipes/${id}`, d),
  delete:       (id)     => api.delete(`/recipes/${id}`),
  like:         (id)     => api.post(`/recipes/${id}/like`),
  bookmark:     (id)     => api.post(`/recipes/${id}/bookmark`),
  getBookmarks: ()       => api.get('/recipes/bookmarks'),
  getByChef:    (id)     => api.get(`/recipes/chef/${id}`),
};

export const userAPI = {
  getMe:   ()   => api.get('/users/me'),
  getAll:  ()   => api.get('/users'),
  delete:  (id) => api.delete(`/users/${id}`),
};

export const leaderboardAPI = {
  get: () => api.get('/leaderboard'),
};

export const adminAPI = {
  getStats:      ()   => api.get('/admin/stats'),
  getUsers:      ()   => api.get('/admin/users'),
  deleteUser:    (id) => api.delete(`/admin/users/${id}`),
  deleteRecipe:  (id) => api.delete(`/admin/recipes/${id}`),
};

export const aiAPI = {
  chat: (message) => api.post('/ai/chat', { message }),
};

export default api;
