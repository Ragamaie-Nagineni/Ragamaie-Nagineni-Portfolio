import { FaFileAlt, FaDownload, FaExternalLinkAlt } from "react-icons/fa";

export default function Resume() {
  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

  return (
    <section id="resume" className="reveal">
      <h2 className="reveal">
        <FaFileAlt aria-hidden="true" /> Resume
      </h2>

      <div className="resume-box">
        <h3>Want to know more about my work?</h3>

        <p>
          View or download my resume for a complete overview of my education,
          technical skills, and projects.
        </p>

        <div className="resume-actions">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
          >
            View Resume <FaExternalLinkAlt aria-hidden="true" size={13} />
          </a>

          <a
            href={resumeUrl}
            download="Ragamaie_Nagineni_Resume.pdf"
            className="resume-btn-outline"
          >
            <FaDownload aria-hidden="true" /> Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}
