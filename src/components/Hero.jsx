import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaChevronDown,
} from "react-icons/fa";

export default function Hero() {
  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="hero reveal">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow hero-glow-1" aria-hidden="true" />
      <div className="hero-glow hero-glow-2" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>B.Tech CSE • IIIT Sri City (2023–2027)</span>
          </div>

          <h1>
            Hi, I’m <br />
            <span>Ragamaie Nagineni</span>
          </h1>

          <p className="hero-subtitle">
            Computer Science Undergraduate building{" "}
            <strong>full-stack web applications</strong>,{" "}
            <strong>cloud architectures</strong>, and{" "}
            <strong>machine learning solutions</strong>.
          </p>

          <div className="btn-box">
            <button
              type="button"
              className="btn primary"
              onClick={() => scrollToSection("projects")}
            >
              Explore Projects <FaArrowRight aria-hidden="true" />
            </button>

            <a
              href={resumeUrl}
              download="Ragamaie_Nagineni_Resume.pdf"
              className="btn secondary"
            >
              <FaDownload aria-hidden="true" /> Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/Ragamaie-Nagineni"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ragamaie-nagineni-9a3829293/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
            <a href="mailto:ragamaie.n@gmail.com" aria-label="Send email">
              <FaEnvelope aria-hidden="true" /> Email
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="code-card">
            <div className="code-card-bar">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="code-filename">ragamaie.config.js</span>
            </div>

            <pre className="code-body">
              <code>
                <span className="tok-kw">const</span>{" "}
                <span className="tok-var">developer</span>{" "}
                <span className="tok-op">=</span> {"{\n"}
                {"  "}
                <span className="tok-key">name</span>:{" "}
                <span className="tok-str">"Ragamaie Nagineni"</span>,{"\n"}
                {"  "}
                <span className="tok-key">university</span>:{" "}
                <span className="tok-str">"IIIT Sri City"</span>,{"\n"}
                {"  "}
                <span className="tok-key">focus</span>: [{"\n"}
                {"    "}
                <span className="tok-str">"Full-Stack Web"</span>,{"\n"}
                {"    "}
                <span className="tok-str">"Cloud &amp; Security"</span>,{"\n"}
                {"    "}
                <span className="tok-str">"ML &amp; Optimization"</span>
                {"\n"}
                {"  "}],{"\n"}
                {"  "}
                <span className="tok-key">stack</span>: [
                <span className="tok-str">"React"</span>,{" "}
                <span className="tok-str">"Node.js"</span>,{" "}
                <span className="tok-str">"Python"</span>],
                {"\n"}
                {"  "}
                <span className="tok-key">openToWork</span>:{" "}
                <span className="tok-bool">true</span>
                {"\n"}
                {"};"}
              </code>
            </pre>

            <div className="hero-metrics">
              <div className="metric-item">
                <strong>7+</strong>
                <span>Projects Built</span>
              </div>
              <div className="metric-item">
                <strong>Full-Stack</strong>
                <span>React &amp; Node.js</span>
              </div>
              <div className="metric-item">
                <strong>Cloud &amp; ML</strong>
                <span>AWS &amp; Python</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="scroll-cue"
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
      >
        <FaChevronDown aria-hidden="true" />
      </button>
    </section>
  );
}
