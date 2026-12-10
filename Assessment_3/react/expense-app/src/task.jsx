// React.js
// Build an expense-entry form and transaction list. Add amount/category/date validation, category filtering and a confirmation
// before deletion. Explain how to prevent a stale UI from overwriting a newer server value.

import { useState } from "react";

function ExpenseApp() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("All");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    if (!category.trim()) {
      alert("Please enter a category");
      return;
    }
    
    const parsedDate = new Date(date + "T00:00:00");
    if (
      !date ||
      isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== date
    ) {
      alert("Please enter a valid date");
      return;
    }

    const newExpense = {
      id: Date.now(),
      amount: Number(amount),
      category: category.trim(),
      date: date,
    };

    setTransactions((prev) => [...prev, newExpense]);
    setAmount("");
    setCategory("");
    setDate("");
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "you want to delete this expense",
    );

    if (confirmDelete) {
      setTransactions((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filteredTransactions =
    filter === "All"
      ? transactions
      : transactions.filter((item) => item.category === filter);

  const categories = [
    "All",
    ...new Set(transactions.map((item) => item.category)),
  ];

  return (
    <div>
      <h2>Expense Tracker</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button type="submit">Add Expense</button>
      </form>

      <hr />

      <h3>Filter by category</h3>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <h3>Transaction list</h3>
      {filteredTransactions.length === 0 ? (
        <p>No expenses found.</p>
      ) : (
        filteredTransactions.map((item) => (
          <div key={item.id}>
            <p>Amount: {item.amount}</p>
            <p>Category: {item.category}</p>
            <p>Date: {item.date}</p>

            <button onClick={() => handleDelete(item.id)}>Delete</button>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default ExpenseApp;
