/**
 * Health Controller
 * Handles GET /health endpoint
 */

/**
 * Health check handler
 */
function healthCheck(req, res) {
  const officialEmail = process.env.OFFICIAL_EMAIL || 'your.email@chitkara.edu.in';

  res.status(200).json({
    is_success: true,
    official_email: officialEmail,
  });
}

module.exports = {
  healthCheck,
};
