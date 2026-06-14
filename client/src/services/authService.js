import api from './api';

export const authService = {
  async signup(email, password) {
    const res = await api.post('/auth/signup', { email, password });
    return res.data;
  },
  async login(email, password) {
    const res = await api.post('/auth/login', { email, password });
    return res.data;
  },
  async logout() {
    await api.post('/auth/logout');
  },
  async getMe(token) {
    const res = await api.get('/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  }
};
