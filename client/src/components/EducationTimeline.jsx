// import React from "react";
// import api from "../services/api";
// import useFetch from "../hooks/useFetch";
// import "../styles/education.css";

// function formatDateRange(item) {
//   const start = item.startDate || item.from || item.start;
//   const end = item.endDate || item.to || item.end;
//   const startText = start ? new Date(start).getFullYear() : "";
//   const endText = end ? new Date(end).getFullYear() : "";

//   if (startText && endText) return `${startText} - ${endText}`;
//   if (startText) return `${startText}`;
//   return "";
// }

// export default function EducationTimeline() {
//   const { data, loading, error } = useFetch(async () => {
//     const res = await api.get("/education");
//     return res.data.education;
//   }, []);

//   const items = data || [];

//   return (
//     <section className="education" id="education" aria-label="Education section">
//       <div className="sectionHeader">
//         <h2>Education</h2>
//         <p>Key learning milestones in my academic journey.</p>
//       </div>

//       {loading && <div className="muted">Loading education...</div>}
//       {error && <div className="muted">Failed to load education.</div>}

//       {!loading && !error && (
//         <div className="timeline" role="list">
//           {items.map((item, idx) => (
//             <div className="timelineItem" key={item._id || idx} role="listitem">
//               <div className="timelineDot" />
//               <div className="timelineContent">
//                 <div className="timelineTop">
//                   <h3 className="timelineTitle">{item.school || item.institution}</h3>
//                   <div className="timelineDate">{formatDateRange(item)}</div>
//                 </div>

//                 <div className="timelineDegree">{item.degree || item.program || ""}</div>
//                 {item.description ? (
//                   <p className="timelineDesc">{item.description}</p>
//                 ) : null}

//                 {item.achievements?.length ? (
//                   <div className="timelineBadges">
//                     {item.achievements.map((a) => (
//                       <span key={a} className="badge">
//                         {a}
//                       </span>
//                     ))}
//                   </div>
//                 ) : null}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// }
















import React from "react";
import api from "../services/api";
import useFetch from "../hooks/useFetch";
import "../styles/education.css";

function formatYearRange(item) {
  const start = item.startYear;
  const end = item.endYear;

  if (start && end) return `${start} - ${end}`;
  if (start) return `${start}`;
  return "";
}

export default function EducationTimeline() {
  const { data, loading, error } = useFetch(async () => {
    const res = await api.get("/education");
    return res.data.education;
  }, []);

  const items = data || [];

  return (
    <section className="education" id="education">
      <div className="sectionHeader">
        <h2>Education</h2>
        <p>Key learning milestones in my academic journey.</p>
      </div>

      {loading && <div className="muted">Loading education...</div>}
      {error && <div className="muted">Failed to load education.</div>}

      {!loading && !error && (
        <div className="timeline">
          {items.map((item, idx) => (
            <div className="timelineItem" key={item._id || idx}>

              <div className="timelineDot" />

              <div className="timelineContent">

                <div className="timelineTop">
                  <h3 className="timelineTitle">
                    {item.college}
                  </h3>

                  <div className="timelineDate">
                    {formatYearRange(item)}
                  </div>
                </div>

                <div className="timelineDegree">
                  {item.degree}
                </div>

                {item.branch && (
                  <div className="timelineDesc">
                    Branch: {item.branch}
                  </div>
                )}

                {item.cgpa && (
                  <div className="timelineDesc">
                    CGPA: {item.cgpa}
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}