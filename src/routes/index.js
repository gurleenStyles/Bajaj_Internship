/**
 * API Routes
 */

const express = require('express');
const router = express.Router();

const bfhlController = require('../controllers/bfhlController');
const healthController = require('../controllers/healthController');
const { validateRequestBody, validateOperationData } = require('../middleware/validation');

// POST /bfhl - Main processing endpoint
router.post(
  '/bfhl',
  validateRequestBody,
  validateOperationData,
  bfhlController.processBFHL
);

// GET /health - Health check endpoint
router.get('/health', healthController.healthCheck);

module.exports = router;
