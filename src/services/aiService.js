/**
 * AI Service
 * Integrates with Google Gemini API for AI responses
 */

const axios = require('axios');

/**
 * Get AI response from Google Gemini
 * @param {string} question - User question
 * @param {string} apiKey - Gemini API key
 * @returns {Promise<string>} Single-word response
 */
async function getAIResponse(question, apiKey) {
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    throw new Error('Gemini API key not configured');
  }

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${apiKey}`;
    
    const response = await axios.post(
      url,
      {
        contents: [
          {
            parts: [
              {
                text: `Answer the following question in exactly one word only. No punctuation, no explanation, just one word: ${question}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 10,
        },
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 10000,
      }
    );

    if (
      response.data &&
      response.data.candidates &&
      response.data.candidates[0] &&
      response.data.candidates[0].content &&
      response.data.candidates[0].content.parts &&
      response.data.candidates[0].content.parts[0]
    ) {
      const text = response.data.candidates[0].content.parts[0].text;
      // Extract single word or short phrase
      return text.trim().split(/\s+/).slice(0, 3).join(' ');
    }

    throw new Error('Invalid response from AI service');
  } catch (error) {
    if (error.response) {
      if (error.response.status === 400) {
        throw new Error('Invalid API key or request format');
      }
      if (error.response.status === 429) {
        throw new Error('API rate limit exceeded');
      }
      throw new Error(`AI service error: ${error.response.status}`);
    }
    if (error.code === 'ECONNABORTED') {
      throw new Error('AI service timeout');
    }
    throw error;
  }
}

module.exports = {
  getAIResponse,
};
