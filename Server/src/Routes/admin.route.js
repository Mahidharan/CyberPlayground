import express from "express";
import {
  getAllStudents,
  getStudentProgress,
} from "../Controllers/admin.controller.js";

import { verifyJWT } from "../Middlewares/authMiddleware.js";
import { isAdmin } from "../Middlewares/admin.middleware.js";

const router = express.Router();

// Admin only routes
router.use(verifyJWT, isAdmin);

router.get("/students", getAllStudents);
router.get("/student/:studentId/progress", getStudentProgress);

export default router;
