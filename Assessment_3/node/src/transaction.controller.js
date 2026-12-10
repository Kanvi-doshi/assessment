const pool = require("../config/db");
const crypto = require("crypto");

const createTransaction = async (req, res) => {
  const client = await pool.connect();

  try {
    const { amount, type, category, txn_date } = req.body;
    const userId = req.user.id;
    const key = req.get("Idempotency-Key");

    if (!key) {
      return res.status(400).json({
        message: "Idempotency key is important",
      });
    }

    if (typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({
        message: "Invalid amount",
      });
    }

    if (type !== "INCOME" && type !== "EXPENSE") {
      return res.status(400).json({
        message: "Invalid transaction type",
      });
    }

    if (!category || !category.trim()) {
      return res.status(400).json({
        message: "Category is required",
      });
    }

    const date = new Date(txn_date);

    if (!txn_date || isNaN(date.getTime())) {
      return res.status(400).json({
        message: "Invalid transaction date",
      });
    }

    const requestHash = crypto
      .createHash("sha256")
      .update(JSON.stringify({ amount, type, category, txn_date }))
      .digest("hex");

    await client.query("BEGIN");

    const keyResult = await client.query(
      `INSERT INTO idempotency_requests
            (user_id, idempotency_key, request_hash)
            VALUES ($1, $2, $3) ON CONFLICT (user_id, idempotency_key)`,
      [userId, key, requestHash],
    );

    if (keyResult.rowCount === 0) {
      const existing = await client.query(
        `SELECT request_hash, response_status, response_body
                 FROM idempotency_requests
                 WHERE user_id = $1 AND idempotency_key = $2`,
        [userId, key],
      );

      const saved = existing.rows[0];
      await client.query("ROLLBACK");

      if (saved.request_hash !== requestHash) {
        return res.status(409).json({
          message: "This key was already used with different data",
        });
      }

      if (saved.response_status === null) {
        return res.status(409).json({
          message: "Request is still processing",
        });
      }

      return res.status(saved.response_status).json(saved.response_body);
    }

    const result = await client.query(
      `INSERT INTO transactions
            (user_id, amount, type, category, status, txn_date)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
      [userId, amount, type, category.trim(), "POSTED", txn_date],
    );

    const transaction = result.rows[0];

    const response = {
      success: true,
      message: "Transaction created successfully",
      data: transaction,
    };

    await client.query(
      `UPDATE idempotency_requests
             SET transaction_id = $1,
                 response_status = $2,
                 response_body = $3
             WHERE user_id = $4 AND idempotency_key = $5`,
      [transaction.id, 201, JSON.stringify(response), userId, key],
    );

    await client.query("COMMIT");

    return res.status(201).json(response);
  } catch (error) {
    await client.query("ROLLBACK");

    console.error(error.message);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  } finally {
    client.release();
  }
};

module.exports = { createTransaction };
