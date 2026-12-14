import {
  FaTrophy,
  FaMicrophoneAlt,
  FaMedal,
  FaCode,
  FaExternalLinkAlt,
} from "react-icons/fa";

const CERTIFICATES_URL =
  "https://drive.google.com/drive/folders/1xaSXxRZS91BAog9FAHeEuq9-7OImvchF?usp=sharing";

const ACHIEVEMENTS = [
  {
    icon: FaMicrophoneAlt,
    badge: "Oral Presentation • Springer LNNS",
    title: "ICTCS 2026 — Paper Selected for Oral Presentation",
    subtitle:
      "“Energy- and Network-Aware Task Offloading in 5G Vehicular Edge Computing Using a Multi-Objective Arithmetic Optimization Algorithm”",
    description:
      "Authored research paper selected for oral presentation at ICTCS 2026 (Springer Lecture Notes in Networks and Systems), focusing on distributed edge task offloading, network latency optimization, and algorithmic resource allocation.",
    link: null,
  },
  {
    icon: FaMedal,
    badge: "Top 6.4% Nationwide",
    title: "Aithon National Hackathon — Rank 102 / 1,603 Teams",
    subtitle: "National-Level AI & Engineering Hackathon",
    description:
      "Secured All-India Rank 102 among 1,603 competing teams nationwide, placing in the top 6.4% for building and presenting an end-to-end technical solution under hackathon constraints.",
    link: {
      label: "View Aithon Certificate",
      href: CERTIFICATES_URL,
    },
  },
  {
    icon: FaCode,
    badge: "250+ Problems Solved",
    title: "Data Structures & Algorithms on LeetCode",
    subtitle: "Java • Optimal Time & Space Complexity",
    description:
      "Solved 250+ algorithmic challenges in Java across Dynamic Programming, Graph Theory, Trees, and Hash Maps, building strong problem-solving speed and analytical rigor.",
    link: null,
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="reveal">
      <h2 className="reveal">
        <FaTrophy aria-hidden="true" /> Achievements &amp; Recognition
      </h2>

      <div className="achievements-grid reveal stagger">
        {ACHIEVEMENTS.map((item) => {
          const Icon = item.icon;
          return (
            <article className="achievement-card" key={item.title}>
              <div className="achievement-top">
                <div className="achievement-icon">
                  <Icon aria-hidden="true" />
                </div>
                <span className="achievement-badge">{item.badge}</span>
              </div>

              <h3>{item.title}</h3>
              <p className="achievement-subtitle">{item.subtitle}</p>
              <p className="achievement-desc">{item.description}</p>

              {item.link && (
                <div className="achievement-footer">
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-link"
                  >
                    {item.link.label}{" "}
                    <FaExternalLinkAlt aria-hidden="true" size={11} />
                  </a>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
