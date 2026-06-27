// Deprecated: kept for backward compatibility with earlier scaffold.
// Use `Project`, `Skill`, `Education`, and `Experience` models instead.
import mongoose from "mongoose";

const PortfolioSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    githubUrl: { type: String, default: "", trim: true },
    liveUrl: { type: String, default: "", trim: true },
    tags: [{ type: String, trim: true }],
    coverImage: { type: String, default: "", trim: true },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Portfolio", PortfolioSchema);

