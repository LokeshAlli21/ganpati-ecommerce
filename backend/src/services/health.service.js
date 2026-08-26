import pool from "../config/db.js";

export const checkDatabase = async () => {
  const result = await pool.query("SELECT NOW() AS time");

  return result.rows[0];
};