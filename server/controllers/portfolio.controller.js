import Portfolio from "../models/Portfolio.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// GET /api/portfolio
export const getPortfolio = asyncHandler(async (req, res) => {
  const projects = await Portfolio.find({}).sort({ order: 1, createdAt: -1 });
  res.status(200).json({ projects });
});

// POST /api/portfolio
export const createPortfolioItem = asyncHandler(async (req, res) => {
  const { title, description, githubUrl, liveUrl, tags, coverImage, order } = req.body;

  const project = await Portfolio.create({
    title,
    description,
    githubUrl,
    liveUrl,
    tags,
    coverImage,
    order
  });

  res.status(201).json({ project });
});

