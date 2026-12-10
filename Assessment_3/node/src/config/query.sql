CREATE TABLE idempotency_requests (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    idempotency_key VARCHAR(100) NOT NULL,
    request_hash VARCHAR(64) NOT NULL,
    transaction_id INTEGER,
    response_status INTEGER,
    response_body JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    UNIQUE(user_id, idempotency_key)
);