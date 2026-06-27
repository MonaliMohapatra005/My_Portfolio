import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

import projectRoutes from "./routes/project.routes.js";
import skillRoutes from "./routes/skill.routes.js";
import educationRoutes from "./routes/education.routes.js";
import experienceRoutes from "./routes/experience.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import authRoutes from "./routes/auth.routes.js";
import adminProjectsRoutes from "./routes/admin.projects.routes.js";
import adminSkillsRoutes from "./routes/admin.skills.routes.js";
import adminEducationRoutes from "./routes/admin.education.routes.js";
import adminExperiencesRoutes from "./routes/admin.experience.routes.js";
import seedRoutes from "./routes/seed.routes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";
const MONGODB_URI = process.env.MONGODB_URI;

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ name: "portfolio-server", status: "ok" });
});

app.use("/api/projects", projectRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/education", educationRoutes);
app.use("/api/experiences", experienceRoutes);
app.use("/api/contact", contactRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/auth", seedRoutes);

app.use("/api/admin/projects", adminProjectsRoutes);
app.use("/api/admin/skills", adminSkillsRoutes);
app.use("/api/admin/education", adminEducationRoutes);
app.use("/api/admin/experiences", adminExperiencesRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await connectDB(MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();

