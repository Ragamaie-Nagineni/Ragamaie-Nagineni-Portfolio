import { FaLaptopCode, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

import projects from "../data/projectsData";
import ProjectCard from "./ProjectCard";
import "../styles/Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="reveal">
      <h2 className="reveal">
        <FaLaptopCode aria-hidden="true" /> Projects
      </h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <div className="view-all-container">
        <Link to="/projects" className="view-all-btn">
          Filter &amp; Explore All {projects.length} Projects{" "}
          <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
