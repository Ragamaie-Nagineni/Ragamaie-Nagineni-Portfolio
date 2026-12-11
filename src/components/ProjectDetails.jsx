import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import projects from "../data/projectsData";

import "../styles/ProjectDetails.css";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [failedImages, setFailedImages] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
    setFailedImages({});
  }, [id]);

  const data = projects.find((p) => p.id === id);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/projects");
    }
  };

  if (!data) {
    return (
      <section className="project-not-found">
        <h2>Project Not Found</h2>
        <p>The project you are looking for doesn’t exist or may have moved.</p>
        <Link to="/projects" className="view-all-btn">
          ← Browse All Projects
        </Link>
      </section>
    );
  }

  const base = import.meta.env.BASE_URL;
  const visibleImages = (data.images || []).filter(
    (_, idx) => !failedImages[idx]
  );

  return (
    <section id="project-details">
      <div className="project-details-container">
        <button type="button" className="back-btn" onClick={handleBack}>
          <FaArrowLeft aria-hidden="true" /> Back to Projects
        </button>

        <div className="project-header">
          {data.category && (
            <span className="project-category">{data.category}</span>
          )}
          <h2 className="project-title">{data.title}</h2>
        </div>

        <div className="project-layout">
          <div className="project-main">
            <div className="project-section">
              <h3>Overview</h3>
              <p className="overview-text">{data.detailedDescription.trim()}</p>
            </div>

            <div className="project-section">
              <h3>Key Features</h3>
              <ul className="feature-list">
                {data.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            {visibleImages.length > 0 && (
              <div className="project-gallery">
                <h3>Project Visuals</h3>
                <div className="project-images">
                  {data.images.map((img, index) => {
                    if (failedImages[index]) return null;
                    const rawSrc = typeof img === "string" ? img : img.src;
                    const cleanPath = rawSrc.replace(/^\/+/, "");
                    const resolvedSrc = `${base}${cleanPath}`;
                    const altText =
                      typeof img === "string"
                        ? `${data.title} screenshot ${index + 1}`
                        : img.alt;

                    return (
                      <img
                        key={resolvedSrc}
                        src={resolvedSrc}
                        alt={altText}
                        className="project-image"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [index]: true }))
                        }
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <aside className="project-side">
            <div className="side-card">
              <h3>Tech Stack</h3>
              <div className="detail-badges">
                {data.tech.map((tech) => (
                  <span className="badge" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="side-card">
              <h3>Repository</h3>
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="repo-btn"
              >
                <FaGithub aria-hidden="true" /> View on GitHub{" "}
                <FaExternalLinkAlt aria-hidden="true" size={12} />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
