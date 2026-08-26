import express from "express";
import healthRoutes from "./routes/health.routes.js";
import { logger } from "./middlewares/logger.middleware.js";

const app = express();

app.use(express.json());

app.use(logger);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API is running",
  });
});

app.use("/api", healthRoutes);

export default app;