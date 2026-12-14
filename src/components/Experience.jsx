import { FaBriefcase, FaCertificate, FaExternalLinkAlt } from "react-icons/fa";

const CERTIFICATES_URL =
  "https://drive.google.com/drive/folders/1xaSXxRZS91BAog9FAHeEuq9-7OImvchF?usp=sharing";

export default function Experience() {
  return (
    <section id="experience" className="reveal">
      <h2 className="reveal">
        <FaBriefcase aria-hidden="true" /> Experience
      </h2>

      <div className="entry-list">
        <article className="entry-card">
          <div className="entry-header">
            <div>
              <h3>Software Development Intern (Web Development)</h3>
              <p className="entry-org">Edu-versity Training Institute</p>
            </div>
            <span className="entry-date">Dec 2023 – Jan 2024</span>
          </div>

          <ul className="styled-list">
            <li>
              Engineered and deployed production-ready features across 3
              client-facing web services using React, Node.js, Express, and
              MongoDB
            </li>
            <li>
              Designed RESTful API endpoints and optimized payload
              serialization and database queries to reduce response latency
            </li>
            <li>
              Enforced comprehensive input validation and structured
              error-handling middleware to improve service reliability
            </li>
            <li>
              Delivered mini-projects covering debugging, version control, and
              deployment workflows with Git and GitHub
            </li>
          </ul>

          <div className="entry-actions">
            <a
              href={CERTIFICATES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-link"
            >
              <FaCertificate aria-hidden="true" /> View Internship Certificate{" "}
              <FaExternalLinkAlt aria-hidden="true" size={11} />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
