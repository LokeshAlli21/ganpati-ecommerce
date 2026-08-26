import { checkDatabase } from "../services/health.service.js";

export const healthCheck = async (req, res) => {
  try {
    const result = await checkDatabase();

    res.status(200).json({
      success: true,
      message: "Database connection successful",
      data: result,
    });
  } catch (error) {
    console.error("Database error:", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
      error: error.message,
    });
  }
};