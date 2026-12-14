import { useEffect } from "react";
import { HashRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";

import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Education from "./Education";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";
import Achievements from "./Achievements";
import Extracurricular from "./Extracurricular";
import Resume from "./Resume";
import Contact from "./Contact";
import ProjectDetails from "./ProjectDetails";

import ProjectsPage from "../pages/ProjectsPage";
import useScrollReveal from "../hooks/useScrollReveal";

import "../styles/App.css";

function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (!targetId) return;

    const timer = setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      // Clear state so refresh/back doesn't re-scroll unexpectedly
      navigate(".", { replace: true, state: null });
    }, 60);

    return () => clearTimeout(timer);
  }, [location.state, navigate]);

  return (
    <main>
      <Hero />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Extracurricular />
      <Resume />
      <Contact />
    </main>
  );
}

function AppContent() {
  const location = useLocation();

  useScrollReveal(location.pathname);

  useEffect(() => {
    if (!location.state?.scrollTo) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.state]);

  return (
    <div className="app-shell">
      <Navbar />

      <div className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
        </Routes>
      </div>

      <footer>
        © {new Date().getFullYear()} Ragamaie Nagineni. All Rights Reserved.
      </footer>
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}

export default App;
