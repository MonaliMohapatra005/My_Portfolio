import React from "react";

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Contact from "./pages/Contact.jsx";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import EducationTimeline from "./components/EducationTimeline";
import ExperienceCards from "./components/ExperienceCards";
import ContactForm from "./components/ContactForm";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Skills from "./pages/Skills.jsx";
import Education from "./pages/Education.jsx";


export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          {/* <Route path="/" element={<Portfolio />} /> */}
<Route path="/" element={<Hero />} />
<Route path="/about" element={<AboutSection />} />
<Route path="/skills" element={<Skills />} />
<Route path="/projects" element={<ProjectsSection />} />
{/* <Route path="/" element={<Education />} /> */}

<Route path="/education" element={<Education />} />
<Route path="/experience" element={<ExperienceCards />} />
<Route path="/contact" element={<ContactForm />} />

        </Routes>
      </main>
      <Footer />
    </div>
  );
}

