const express = require("express");
const router = express.Router();

const authenticateUser = require("../middleware/auth.middleware");
const transactionLimiter = require("../middleware/rateLimit.middleware");

const { createTransaction } = require("../controllers/transaction.controller");

router.post("/", authenticateUser, transactionLimiter, createTransaction);

module.exports = router;
