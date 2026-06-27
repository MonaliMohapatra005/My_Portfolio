import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },

    technologies: {
      type: [{ type: String, trim: true }],
      default: []
    },

    githubLink: { type: String, default: "", trim: true },
    liveLink: { type: String, default: "", trim: true },

    image: { type: String, default: "", trim: true },

    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Project", ProjectSchema);

