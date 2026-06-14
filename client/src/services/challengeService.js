import api from './api';

export const challengeService = {
  async evaluate({ stageId, challengeName, objective, skill, baseXP, userPrompt }) {
    const res = await api.post('/challenge/evaluate', {
      stageId, challengeName, objective, skill, baseXP, userPrompt
    });
    return res.data;
  },
  async getHint(stageId, challengeName, hintLevel = 1) {
    const res = await api.get(`/challenge/${stageId}/hint`, {
      params: { challengeName, hintLevel }
    });
    return res.data;
  }
};
