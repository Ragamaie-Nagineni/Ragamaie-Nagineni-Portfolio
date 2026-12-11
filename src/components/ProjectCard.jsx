import { Link } from "react-router-dom";
import { FaArrowRight, FaGithub } from "react-icons/fa";

export default function ProjectCard({ project, index }) {
  const numberLabel =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <article className="project-card">
      <div className="project-card-accent" aria-hidden="true" />

      <div className="project-card-top">
        {project.category && (
          <span className="project-category">{project.category}</span>
        )}
        {numberLabel && <span className="project-num">{numberLabel}</span>}
      </div>

      <h3>{project.title}</h3>

      <p className="description">{project.shortDescription}</p>

      <div className="project-card-footer">
        <div className="tech-stack">
          {project.tech.map((tech) => (
            <span key={tech} className="badge">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card-actions">
          <Link to={`/project/${project.id}`} className="project-link">
            View Details <FaArrowRight aria-hidden="true" />
          </Link>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-gh-link"
              aria-label={`View ${project.title} source on GitHub`}
              title="View on GitHub"
            >
              <FaGithub aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
