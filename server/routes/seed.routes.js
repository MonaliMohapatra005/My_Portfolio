import { Router } from "express";
import { seedAdmin } from "../controllers/admin.controller.js";

const router = Router();

// NOTE: intended for initial setup only
router.post("/seed-admin", seedAdmin);

export default router;

