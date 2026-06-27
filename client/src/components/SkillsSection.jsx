import React from "react";
import api from "../services/api";
import useFetch from "../hooks/useFetch";
import "../styles/skills.css";

export default function SkillsSection() {
  const { data, loading, error } = useFetch(async () => {
    const res = await api.get("/skills");
    return res.data.skills;
  }, []);

  return (
    <section className="skills" id="skills" aria-label="Skills section">
      <div className="sectionHeader">
        <h2>Skills</h2>
        <p>Technologies and tools I work with.</p>
      </div>

      {loading && <div className="muted">Loading skills...</div>}
      {error && <div className="muted">Failed to load skills.</div>}

      {!loading && !error && (
        <div className="skillsGrid">
          {(data || []).map((skill) => (
            <div key={skill._id} className="skillCard">
              {skill.icon ? (
                <img className="skillIcon" src={skill.icon} alt={skill.name} />
              ) : (
                <div className="skillIconPlaceholder">★</div>
              )}
              <div className="skillMeta">
                <div className="skillName">{skill.name}</div>
                <div className="skillCategory">{skill.category}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}








