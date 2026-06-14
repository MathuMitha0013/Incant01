const axios = require('axios');

// Azure AI Search (Foundry IQ knowledge store)
// The incant-kb index is connected to Foundry IQ via incantsearch001
const SEARCH_SERVICE = 'incantsearch001';
const SEARCH_INDEX = process.env.FOUNDRY_IQ_KNOWLEDGE_BASE_ID || 'incant-kb';
const SEARCH_API_KEY = process.env.SEARCH_ADMIN_KEY;
const SEARCH_API_VERSION = '2024-07-01';

// Also try Foundry IQ project API
const FOUNDRY_IQ_BASE_URL = process.env.FOUNDRY_IQ_BASE_URL;
const FOUNDRY_IQ_API_KEY = process.env.FOUNDRY_IQ_API_KEY;

function createSearchClient() {
  return axios.create({
    baseURL: `https://${SEARCH_SERVICE}.search.windows.net/indexes/${SEARCH_INDEX}`,
    headers: {
      'api-key': SEARCH_API_KEY,
      'Content-Type': 'application/json',
    },
    timeout: 8000,
  });
}

// Query Azure AI Search (Foundry IQ knowledge store)
async function searchKnowledgeBase(query, filter = null, top = 3) {
  const client = createSearchClient();
  const body = {
    search: query,
    queryType: 'semantic',
    semanticConfiguration: 'default',
    top,
    select: 'content,challengeName,stageId',
  };
  if (filter) {
    body.filter = filter;
  }
  const response = await client.post(`/docs/search?api-version=${SEARCH_API_VERSION}`, body);
  return response.data.value || [];
}

// Retrieve rubric and context for a specific challenge
async function getChallengeContext(stageId, challengeName) {
  try {
    const results = await searchKnowledgeBase(
      `Rubric criteria and evaluation guidelines for challenge: ${challengeName}`,
      `stageId eq '${stageId}'`,
      3
    );
    return results.map(r => r.content).join('\n\n') || '';
  } catch (err) {
    console.error('Foundry IQ getChallengeContext error:', err.message);
    return '';
  }
}

// Retrieve grounded hints for a challenge
async function getChallengeHint(stageId, challengeName, hintLevel = 1) {
  try {
    const results = await searchKnowledgeBase(
      `Level ${hintLevel} hint for challenge: ${challengeName}. What elements should a good prompt include?`,
      `stageId eq '${stageId}'`,
      1
    );
    return {
      hint: results[0]?.content || null,
      source: `incant-kb / ${challengeName}`,
    };
  } catch (err) {
    console.error('Foundry IQ getChallengeHint error:', err.message);
    return { hint: null, source: null };
  }
}

// Retrieve skill definition for tooltip/explainer
async function getSkillDefinition(skillId) {
  try {
    const results = await searchKnowledgeBase(
      `Definition and examples of prompt engineering skill: ${skillId}`,
      null,
      1
    );
    return results[0]?.content || null;
  } catch (err) {
    console.error('Foundry IQ getSkillDefinition error:', err.message);
    return null;
  }
}

module.exports = { getChallengeContext, getChallengeHint, getSkillDefinition };
