import { FaUser, FaCode, FaCloud, FaBrain } from "react-icons/fa";

const HIGHLIGHTS = [
  {
    icon: FaCode,
    title: "Full-Stack Engineering",
    desc: "Building responsive React UIs, REST/GraphQL APIs, and scalable databases with Node.js, PostgreSQL, and MongoDB.",
  },
  {
    icon: FaCloud,
    title: "Cloud & Security",
    desc: "Designing AWS-integrated architectures, AES hybrid encryption systems, and energy-aware IoT-Fog-Cloud schedulers.",
  },
  {
    icon: FaBrain,
    title: "ML & Optimization",
    desc: "Applying regression models, Pareto multi-objective optimization, and swarm intelligence to real-world problems.",
  },
];

export default function About() {
  return (
    <section id="about" className="reveal">
      <h2 className="reveal">
        <FaUser aria-hidden="true" /> About Me
      </h2>

      <div className="about-layout">
        <div className="section-card about-card">
          <p>
            I’m a Computer Science &amp; Engineering undergraduate at{" "}
            <strong>IIIT Sri City</strong> specializing in Web Development,
            Machine Learning, and Cloud Computing. I enjoy turning complex
            engineering concepts into clean, reliable software.
          </p>
          <p>
            From full-stack developer tooling like <strong>DevLens</strong> to
            cloud security systems and heuristic optimization research, I’m
            always looking to collaborate on impactful technology and keep
            sharpening my craft.
          </p>
        </div>

        <div className="about-highlights">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div className="highlight-card" key={item.title}>
                <div className="highlight-icon">
                  <Icon aria-hidden="true" />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
