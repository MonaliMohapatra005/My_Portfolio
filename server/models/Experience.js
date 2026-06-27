import mongoose from "mongoose";

const ExperienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },

    duration: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true }
  },
  { timestamps: true }
);

export default mongoose.model("Experience", ExperienceSchema);

