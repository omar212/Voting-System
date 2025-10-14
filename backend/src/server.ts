import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDatabase } from "./models/database";
import authRoutes from "./routes/auth";
import votingRoutes from "./routes/voting";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware - CORS first
app.use(cors());
app.use(express.json());

// Initialize database
initDatabase();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/voting", votingRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
