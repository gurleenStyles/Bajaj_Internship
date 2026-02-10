/**
 * BFHL Controller
 * Handles POST /bfhl endpoint logic
 */

const mathService = require('../services/mathService');
const aiService = require('../services/aiService');

/**
 * Process BFHL request
 */
async function processBFHL(req, res, next) {
  try {
    const { operationKey, operationValue } = req;
    const officialEmail = process.env.OFFICIAL_EMAIL || 'your.email@chitkara.edu.in';

    let data;

    switch (operationKey) {
      case 'fibonacci':
        data = mathService.generateFibonacci(operationValue);
        break;

      case 'prime':
        data = mathService.filterPrimes(operationValue);
        break;

      case 'lcm':
        data = mathService.calculateLCM(operationValue);
        break;

      case 'hcf':
        data = mathService.calculateHCF(operationValue);
        break;

      case 'AI':
        const apiKey = process.env.GEMINI_API_KEY;
        data = await aiService.getAIResponse(operationValue, apiKey);
        break;

      default:
        return res.status(400).json({
          is_success: false,
          error: 'Invalid operation',
        });
    }

    res.status(200).json({
      is_success: true,
      official_email: officialEmail,
      data: data,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  processBFHL,
};
