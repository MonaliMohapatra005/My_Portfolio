import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import {
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation
} from "../controllers/education.controller.js";

const router = Router();

// Admin CRUD for Education
router.get("/", requireAuth, requireAdmin, getEducation);
router.post("/", requireAuth, requireAdmin, createEducation);
router.put("/:id", requireAuth, requireAdmin, updateEducation);
router.delete("/:id", requireAuth, requireAdmin, deleteEducation);

export default router;

