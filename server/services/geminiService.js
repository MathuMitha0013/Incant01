const { GoogleGenerativeAI } = require('@google/generative-ai');

if (!process.env.GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY is required. Add it to server/.env');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const EVALUATION_SYSTEM_PROMPT = `
You are an expert Prompt Engineering evaluator for INCANT, a magical learning platform.
Evaluate the user's prompt/incantation against the challenge rubric.

Score each dimension 0-20 points:
- CLARITY (20pts): Is the instruction unambiguous and easy to understand?
- CONTEXT (20pts): Does it provide enough background for the AI to respond well?
- CONSTRAINTS (20pts): Are there specific rules, limits, or boundaries defined?
- STRUCTURE (20pts): Is the prompt logically organized?
- COMPLETENESS (20pts): Does it cover all required elements for the objective?

Return ONLY valid JSON in this exact format:
{
  "totalScore": <0-100>,
  "dimensions": {
    "clarity": <0-20>,
    "context": <0-20>,
    "constraints": <0-20>,
    "structure": <0-20>,
    "completeness": <0-20>
  },
  "cosmicStrengths": [
    "<specific strength observed in the prompt>",
    "<another strength>"
  ],
  "alchemicalCorrections": [
    "<specific improvement needed>",
    "<another improvement>"
  ],
  "missingComponents": [
    "<element that would make this prompt significantly better>"
  ],
  "xpEarned": <calculate: baseXP * (totalScore/100), round to integer>,
  "skillProgress": <0-30, how much this improves mastery of the target skill>
}
`;

async function evaluatePrompt({ userPrompt, challenge, objective, skill, baseXP, rubricContext }) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const evaluationPrompt = `
${EVALUATION_SYSTEM_PROMPT}

CHALLENGE: ${challenge}
OBJECTIVE: ${objective}
TARGET SKILL: ${skill}
BASE XP: ${baseXP}
${rubricContext ? `RUBRIC CONTEXT FROM KNOWLEDGE BASE:\n${rubricContext}` : ''}

USER'S INCANTATION:
"""
${userPrompt}
"""

Evaluate this incantation now. Return only the JSON object.
`;

  const result = await model.generateContent(evaluationPrompt);
  const text = result.response.text();
  const clean = text.replace(/```json|```/g, '').trim();

  let parsed;
  try {
    parsed = JSON.parse(clean);
  } catch (err) {
    throw new Error('Gemini returned invalid JSON. Response: ' + text.slice(0, 200));
  }

  // Validate required fields
  if (typeof parsed.totalScore !== 'number') {
    throw new Error('Gemini evaluation missing totalScore');
  }

  return parsed;
}

module.exports = { evaluatePrompt };
