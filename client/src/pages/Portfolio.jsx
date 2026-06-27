import React from "react";
import ProjectsSection from "../components/ProjectsSection.jsx";
import EducationTimeline from "../components/EducationTimeline.jsx";
import ExperienceCards from "../components/ExperienceCards.jsx";
import Hero from "../components/Hero.jsx";
import ContactForm from "../components/ContactForm.jsx";
import AboutSection from "../components/AboutSection.jsx";
import Skills from "../components/SkillsSection.jsx"
import Education from "./Education.jsx";

export default function Portfolio() {
  return (
    <div>
      <Hero />
      
      {/* <Education /> */}
      <Skills />
      <AboutSection />
      <ProjectsSection />
      <EducationTimeline />
      <ExperienceCards />
      <ContactForm />
    </div>
  );
}

