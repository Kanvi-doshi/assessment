const express = require("express");
const app = express();
require("dotenv").config()
app.use(express.json());

app.use("/api/transactions", require("./routes/transaction.routes"));

app.listen(5000, () => {
  console.log("Server port 5000");
});
