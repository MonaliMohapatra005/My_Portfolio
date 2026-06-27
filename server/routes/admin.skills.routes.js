import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill
} from "../controllers/skill.controller.js";

const router = Router();

// Admin CRUD for Skills
router.get("/", requireAuth, requireAdmin, getSkills);
router.post("/", requireAuth, requireAdmin, createSkill);
router.put("/:id", requireAuth, requireAdmin, updateSkill);
router.delete("/:id", requireAuth, requireAdmin, deleteSkill);

export default router;

