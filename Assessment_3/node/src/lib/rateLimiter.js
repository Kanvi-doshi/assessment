// D. Node.js + Express.js + Security
// Implement `POST /api/transactions`. Validate amount and type, derive user identity from authentication, and never accept
// `userId` as trusted ownership data from the client. Add rate limiting to sensitive endpoints and safe error responses.

const rateLimit = require("express-rate-limit");

const transactionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  limit: 10,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

module.exports = transactionLimiter;
