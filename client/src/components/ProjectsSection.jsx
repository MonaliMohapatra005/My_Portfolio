import React from "react";
import api from "../services/api";
import useFetch from "../hooks/useFetch";
import "../styles/projects.css";

function ProjectCard({ project }) {
  return (
    <div key={project._id} className="projectCard">
      <div className="projectImageWrap">
        {project.image ? (
          <img className="projectImage" src={project.image} alt={project.title} />
        ) : (
          <div className="projectImagePlaceholder">{project.title?.[0] ?? "P"}</div>
        )}
      </div>

      <div className="projectContent">
        <h3 className="projectTitle">{project.title}</h3>
        <p className="projectDesc">{project.description}</p>

        {project.technologies?.length > 0 && (
          <div className="techTags" aria-label="Technology tags">
            {project.technologies.map((t) => (
              <span key={t} className="techTag">
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="projectActions">
          {project.githubLink && (
            <a
              className="btn btnOutline"
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          )}
          {project.liveLink && (
            <a
              className="btn btnPrimary"
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const { data, loading, error } = useFetch(async () => {
    const res = await api.get("/projects");
    return res.data.projects;
  }, []);

  return (
    <section className="projects" id="projects" aria-label="Projects section">
      <div className="sectionHeader">
        <h2>Projects</h2>
        <p>Selected work with modern tech and clean architecture.</p>
      </div>

      {loading && <div className="muted">Loading projects...</div>}
      {error && <div className="muted">Failed to load projects.</div>}

      {!loading && !error && (
        <div className="projectsGrid">
          {(data || []).map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}

