import express from "express";
import { getLeaderboard } from "../Controllers/admin.controller.js";

const router = express.Router();

router.get("/", getLeaderboard);

export default router;
