import express from "express";
import {
  submitProgress,
  getMyProgress,
  leaderboard,
} from "../Controllers/progress.controller.js";

const router = express.Router();

router.post("/submit", submitProgress);
router.get("/user/:userId", getMyProgress);
router.get("/leaderboard", leaderboard);

export default router;
