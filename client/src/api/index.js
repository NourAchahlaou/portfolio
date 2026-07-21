import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Attach JWT on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally — clear token and redirect to login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && window.location.pathname.startsWith('/admin/dashboard')) {
      localStorage.removeItem('admin_token');
      window.location.href = '/admin';
    }
    return Promise.reject(err);
  }
);

// ── Portfolio ────────────────────────────────────────────────────────────────
export const portfolioApi = {
  getProjects:    ()         => api.get('/portfolio/projects'),
  createProject:  (data)     => api.post('/portfolio/projects', data),
  updateProject:  (id, data) => api.put(`/portfolio/projects/${id}`, data),
  deleteProject:  (id)       => api.delete(`/portfolio/projects/${id}`),

  getExperience:  ()         => api.get('/portfolio/experience'),
  createExp:      (data)     => api.post('/portfolio/experience', data),
  updateExp:      (id, data) => api.put(`/portfolio/experience/${id}`, data),
  deleteExp:      (id)       => api.delete(`/portfolio/experience/${id}`),

  getSkills:      ()         => api.get('/portfolio/skills'),
  createSkill:    (data)     => api.post('/portfolio/skills', data),
  updateSkill:    (id, data) => api.put(`/portfolio/skills/${id}`, data),
  deleteSkill:    (id)       => api.delete(`/portfolio/skills/${id}`),

  seed:           ()         => api.post('/portfolio/seed'),
};

// ── Contact ──────────────────────────────────────────────────────────────────
export const contactApi = {
  send:     (data) => api.post('/contact', data),
  getAll:   ()     => api.get('/contact'),
  markRead: (id)   => api.patch(`/contact/${id}/read`),
};

// ── Auth ─────────────────────────────────────────────────────────────────────
export const authApi = {
  login: (data) => api.post('/auth/login', data),
  me:    ()     => api.get('/auth/me'),
  seed:  (data) => api.post('/auth/seed', data),
};

export default api;
