/**
 * Validation Middleware
 * Validates request body structure and data types
 */

const VALID_KEYS = ['fibonacci', 'prime', 'lcm', 'hcf', 'AI'];
const MAX_ARRAY_LENGTH = 1000;
const MAX_FIBONACCI = 50;
const MAX_STRING_LENGTH = 500;

/**
 * Validates that request body contains exactly one valid key
 */
function validateRequestBody(req, res, next) {
  const body = req.body;

  // Check if body exists
  if (!body || typeof body !== 'object') {
    return res.status(400).json({
      is_success: false,
      error: 'Request body must be a valid JSON object',
    });
  }

  const keys = Object.keys(body);

  // Check exactly one key
  if (keys.length === 0) {
    return res.status(400).json({
      is_success: false,
      error: 'Request body must contain exactly one operation key',
    });
  }

  if (keys.length > 1) {
    return res.status(400).json({
      is_success: false,
      error: 'Request body must contain exactly one operation key',
    });
  }

  const key = keys[0];

  // Check valid key
  if (!VALID_KEYS.includes(key)) {
    return res.status(400).json({
      is_success: false,
      error: `Invalid operation key. Must be one of: ${VALID_KEYS.join(', ')}`,
    });
  }

  req.operationKey = key;
  req.operationValue = body[key];
  next();
}

/**
 * Validates fibonacci input
 */
function validateFibonacci(value) {
  if (!Number.isInteger(value)) {
    return 'Fibonacci input must be an integer';
  }
  if (value < 0) {
    return 'Fibonacci input must be non-negative';
  }
  if (value > MAX_FIBONACCI) {
    return `Fibonacci input must not exceed ${MAX_FIBONACCI}`;
  }
  return null;
}

/**
 * Validates array of integers
 */
function validateIntegerArray(value, minLength = 1) {
  if (!Array.isArray(value)) {
    return 'Input must be an array';
  }
  if (value.length < minLength) {
    return `Array must contain at least ${minLength} element(s)`;
  }
  if (value.length > MAX_ARRAY_LENGTH) {
    return `Array length must not exceed ${MAX_ARRAY_LENGTH}`;
  }
  for (let i = 0; i < value.length; i++) {
    if (!Number.isInteger(value[i])) {
      return `All array elements must be integers (invalid at index ${i})`;
    }
  }
  return null;
}

/**
 * Validates AI question string
 */
function validateAIQuestion(value) {
  if (typeof value !== 'string') {
    return 'AI question must be a string';
  }
  if (value.trim().length === 0) {
    return 'AI question cannot be empty';
  }
  if (value.length > MAX_STRING_LENGTH) {
    return `AI question must not exceed ${MAX_STRING_LENGTH} characters`;
  }
  return null;
}

/**
 * Validates operation-specific data
 */
function validateOperationData(req, res, next) {
  const { operationKey, operationValue } = req;
  let error = null;

  switch (operationKey) {
    case 'fibonacci':
      error = validateFibonacci(operationValue);
      break;
    case 'prime':
      error = validateIntegerArray(operationValue);
      break;
    case 'lcm':
      error = validateIntegerArray(operationValue, 2);
      break;
    case 'hcf':
      error = validateIntegerArray(operationValue, 2);
      break;
    case 'AI':
      error = validateAIQuestion(operationValue);
      break;
  }

  if (error) {
    return res.status(422).json({
      is_success: false,
      error: error,
    });
  }

  next();
}

module.exports = {
  validateRequestBody,
  validateOperationData,
};
