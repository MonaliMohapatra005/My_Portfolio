import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience
} from "../controllers/experience.controller.js";

const router = Router();

// Admin CRUD for Experiences
router.get("/", requireAuth, requireAdmin, getExperiences);
router.post("/", requireAuth, requireAdmin, createExperience);
router.put("/:id", requireAuth, requireAdmin, updateExperience);
router.delete("/:id", requireAuth, requireAdmin, deleteExperience);

export default router;

