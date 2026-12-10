// SQL/PostgreSQL: given `budgets(user_id, month, limit_amount)` and `transactions(user_id, amount, type, status, txn_date)`,
// find users who exceeded budget.
// Sample data: User 5 budget: 10,000. Posted income: 50,000. Posted Food expense: 1,200. Reversed Travel expense: 500.

SELECT
    b.user_id,
    b.month,
    b.limit_amount,
    COALESCE(SUM(t.amount), 0) AS total_expenses
FROM budgets b
LEFT JOIN transactions t
    ON b.user_id = t.user_id
    AND t.type = 'EXPENSE'
    AND t.status = 'POSTED'
    AND t.txn_date >= b.month
    AND t.txn_date < b.month + INTERVAL '1 month'
GROUP BY
    b.user_id,
    b.month,
    b.limit_amount
HAVING COALESCE(SUM(t.amount), 0) > b.limit_amount;
