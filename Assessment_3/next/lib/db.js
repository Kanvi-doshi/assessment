import pg from "pg";

const { Pool } = pg;
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "finance",
  password: process.env.DB_PASSWORD,
  port: 5432,
});

export default pool;
