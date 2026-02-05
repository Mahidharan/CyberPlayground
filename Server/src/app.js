import express from "express";
import cors from "cors";

import authRoutes from "./Routes/authRoute.js";
import progressRoutes from "./Routes/progess.route.js";
import leaderboardRoutes from "./Routes/leaderboard.route.js";


const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: false,
  }),
);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "CyberSafety Playground backend is running 🚀",
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/leaderboard", leaderboardRoutes);


export default app;
