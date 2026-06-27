import React from "react";
import api from "../services/api";
import useFetch from "../hooks/useFetch";
import "../styles/experience.css";

function formatDuration(item) {
  const start = item.startDate || item.from || item.start;
  const end = item.endDate || item.to || item.end;

  const startText = start ? new Date(start).getFullYear() : "";
  const endText = end ? new Date(end).getFullYear() : "";

  if (startText && endText) return `${startText} - ${endText}`;
  if (startText && !endText) return `${startText} - Present`;
  if (!startText && endText) return `${endText}`;
  return item.duration || "";
}

export default function ExperienceCards() {
  const { data, loading, error } = useFetch(async () => {
    const res = await api.get("/experiences");
    return res.data.experiences;
  }, []);

  const items = data || [];

  return (
    <section className="experience" id="experience" aria-label="Experience section">
      <div className="sectionHeader">
        <h2>Experience</h2>
        <p>Work experience and roles I’ve delivered.</p>
      </div>

      {loading && <div className="muted">Loading experience...</div>}
      {error && <div className="muted">Failed to load experience.</div>}

      {!loading && !error && (
        <div className="experienceGrid">
          {items.map((exp) => (
            <div key={exp._id} className="expCard">
              <div className="expCompany">{exp.company}</div>
              <div className="expRole">{exp.role}</div>
              <div className="expDuration">{formatDuration(exp)}</div>
              {exp.description ? <p className="expDesc">{exp.description}</p> : null}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

