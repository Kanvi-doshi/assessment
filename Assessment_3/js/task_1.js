// A. JavaScript
// Write `monthlySummary(transactions, budget)` to calculate income, expenses, category totals and remaining budget for a specified month.
// Ignore transactions marked `reversed`; reject invalid amounts and unknown transaction types.

function monthlySummary(transactions, budget) {
  let income = 0;
  let expenses = 0;
  let categoryTotals = {};
  for (let transaction of transactions) {
    if (transaction.STATUS === "reversed") {
      continue;
    }
    if (
      typeof transaction.amount !== "number" ||
      !Number.isFinite(transaction.amount) ||
      transaction.amount < 0
    ) {``
      throw new Error("Invalid transaction amount");
    }

    if (transaction.type !== "INCOME" && transaction.type !== "EXPENSE") {
      throw new Error("Unknown type of transaction ");
      }
      
      if(transaction.date.slice(0, 7) !== "2026-12") {
        continue;
      }

    return {
      income,
      expenses,
      categoryTotals,
      remainingBudget: budget - expenses,
    };
  }
}

const transactions = [
  {
    type: "INCOME",
    amount: 50000,
    category: "Salary",
    status: "POSTED",
    date: "2026-12-01",
  },
  {
    type: "EXPENSE",
    amount: 1200,
    category: "Food",
    status: "POSTED",
    date: "2026-12-02",
    },
  {
    type: "EXPENSE",
    amount: 500,
    category: "Travel",
    status: "REVERSED",
    date: "2026-12-03",
  },
];

console.log(monthlySummary(transactions, 10000));
