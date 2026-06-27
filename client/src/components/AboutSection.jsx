import React from "react";
import "../styles/about.css";

export default function AboutSection() {
  return (
    <section className="about" aria-label="About section">
      <div className="aboutInner">
        <div className="aboutTop">
          <div className="aboutProfile">
            <img className="aboutImg" src="/monali.jpeg" alt="Profile" />
          </div>

          <div className="aboutBio">
            <h2 className="aboutTitle">About</h2>
          <p className="aboutText">
            Passionate about web development and software engineering, I specialize in the MERN Stack to create scalable and interactive applications. I believe in writing clean code, learning continuously, and building projects that make a meaningful impact.
           </p>   
        </div>
      </div>

        <div className="aboutCards">
          <div className="card">
            <h3 className="cardTitle">Education</h3>
            <p className="cardText">
  Pursuing a B.Tech at GIET, Gangapatna, Bhubaneswar, with a focus on full-stack development, data structures, algorithms, and real-world software engineering.
              </p>
          </div>

          <div className="card">
            <h3 className="cardTitle">Career Objective</h3>
            <p className="cardText">
  Seeking an opportunity to begin my career as a Software Engineer, where I can leverage my knowledge of the MERN Stack, problem-solving abilities, and passion for learning to build scalable and user-centric applications.
            </p>
          </div>

          <div className="card cardWide">
            <h3 className="cardTitle">Focus</h3>
            <p className="cardText">
  My primary focus is on Full Stack Web Development using the MERN Stack, creating scalable applications, writing clean and maintainable code, and delivering seamless user experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

