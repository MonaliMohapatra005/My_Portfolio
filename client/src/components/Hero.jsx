import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/hero.css";
import ProjectsSection from "../components/ProjectsSection.jsx";

export default function Hero() {
  return (
    <section className="hero" aria-label="Hero section">
      <div className="heroInner">
        <div className="heroLeft">
          <p className="heroKicker">Student</p>
          <h1 className="heroTitle">
            Hi, I’m <span className="heroName">Monali Mohapatra</span>
          </h1>
          <p className="heroSubtitle">
  B.Tech Final Year Student | MERN Stack Developer | Building fast, responsive, and impactful web applications.
          </p>

          <div className="heroButtons">
            <a
              className="btn btnPrimary"
              href="/resume.pdf"
              download
            >
              Download Resume
            </a>

            {/* <NavLink className="btn btnSecondary" to="/ProjectsSection">
              View Projects
            </NavLink> */}

            <NavLink className="btn btnSecondary" to="/Projects">
  View Projects
</NavLink>
          </div>
        </div>

        <div className="heroRight">
          <div className="profileCard" aria-label="Profile image">
            <img
              className="profileImg"
              src="/monali.jpeg"
              alt="Profile"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

