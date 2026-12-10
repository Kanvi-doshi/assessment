// C. Next.js
// Create a protected `/dashboard/finance` page. Explain how you would ensure that a user can access only their own financial records and how private data should be fetched.

import { getCurrentUser } from "../../lib/auth";
import pool from "../../lib/db";

export default async function FinancePage() {
  const user = await getCurrentUser();
  const result = await pool.query(
    `SELECT id, amount, category, date
         FROM finance_records
         WHERE user_id = $1
         ORDER BY date DESC`,
    [user.id],
  );

  const transactions = result.rows;
  return (
    <div>
      <h1>Finance Dashboard</h1>
      <h2>My Transactions</h2>
      {transactions.length === 0 ? (
        <p>No financial records found.</p>
      ) : (
        transactions.map((item) => (
          <div key={item.id}>
            <p>amount: {item.amount}</p>
            <p>category: {item.category}</p>
            <p>date: {item.date.toDateString()}</p>
          </div>
        ))
      )}
    </div>
  );
}
