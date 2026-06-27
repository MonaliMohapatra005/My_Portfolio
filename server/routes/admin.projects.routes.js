import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject
} from "../controllers/project.controller.js";

const router = Router();

// Admin CRUD for Projects
router.get("/", requireAuth, requireAdmin, getProjects);
router.post("/", requireAuth, requireAdmin, createProject);
router.put("/:id", requireAuth, requireAdmin, updateProject);
router.delete("/:id", requireAuth, requireAdmin, deleteProject);

export default router;

