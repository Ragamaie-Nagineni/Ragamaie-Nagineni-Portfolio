import { useState } from "react";
import { FaLaptopCode, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

import projects from "../data/projectsData";
import ProjectCard from "../components/ProjectCard";
import "../styles/Projects.css";

const FILTERS = [
  { key: "all", label: "All Projects" },
  { key: "web-cloud", label: "Web & Cloud" },
  { key: "ml", label: "ML & Data Science" },
  { key: "optimization", label: "Optimization & IoT" },
];

function matchesFilter(project, filterKey) {
  if (filterKey === "all") return true;
  const cat = (project.category || "").toLowerCase();
  if (filterKey === "web-cloud") {
    return cat.includes("full-stack") || cat.includes("cloud");
  }
  if (filterKey === "ml") {
    return cat.includes("machine learning") || cat.includes("predictive ml");
  }
  if (filterKey === "optimization") {
    return (
      cat.includes("optimization") ||
      cat.includes("algorithms") ||
      cat.includes("iot")
    );
  }
  return true;
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = projects.filter((p) =>
    matchesFilter(p, activeFilter)
  );

  return (
    <section className="reveal projects-page">
      <div className="projects-page-container">
        <div className="projects-page-top">
          <Link to="/" className="back-link">
            <FaArrowLeft aria-hidden="true" /> Back to Home
          </Link>
        </div>

        <h2 className="reveal">
          <FaLaptopCode aria-hidden="true" /> All Projects
        </h2>

        <p className="projects-page-intro">
          A collection of my projects across full-stack development, IoT digital
          twins, cloud security, optimization algorithms, and machine learning.
        </p>

        <div className="filter-bar" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={activeFilter === f.key}
              className={`filter-btn ${activeFilter === f.key ? "active" : ""}`}
              onClick={() => setActiveFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
