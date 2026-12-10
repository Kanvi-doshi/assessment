// E. MongoDB + SQL/PostgreSQL
// MongoDB: design a Transaction schema and write an aggregation to total expenses by category for one user and month.

// mongodb
const TransactionSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  type: { type: String, enum: ["income", "expense"], required: true },
  status: { type: String, enum: ["posted", "reversed"], default: "posted" },
  txn_date: { type: Date, required: true },
});

const Transaction = mongoose.model("Transaction", TransactionSchema);
const totalExpensesByCategory = async (user_id, month) => {
  return await Transaction.aggregate([
    {
      $match: {
        user_id,
        txn_date: {
          $gte: new Date(month),
          $lt: new Date(new Date(month).setMonth(new Date(month).getMonth() + 1))
        },
        type: "expense"
      }
    },
    {
      $group: {
        _id: "$category",
        totalAmount: { $sum: "$amount" }
      }
    }
  ]);
};
