import { Router } from "express";
import {
  getPortfolio,
  createPortfolioItem
} from "../controllers/portfolio.controller.js";

const router = Router();

router.get("/", getPortfolio);
router.post("/", createPortfolioItem);

export default router;

