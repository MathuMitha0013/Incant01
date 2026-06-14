import api from './api';

export const userService = {
  async getProfile() {
    const res = await api.get('/user/profile');
    return res.data;
  },
  async completeOnboarding({ mageName, character, avatarSeal }) {
    const res = await api.put('/user/onboarding', { mageName, character, avatarSeal });
    return res.data;
  },
  async getProgress() {
    const res = await api.get('/user/progress');
    return res.data;
  }
};
