import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaChartLine,
  FaTools,
  FaBrain,
} from "react-icons/fa";

const SKILL_GROUPS = [
  {
    icon: FaCode,
    title: "Programming Languages",
    items: ["Python", "C", "Java", "JavaScript"],
  },
  {
    icon: FaLaptopCode,
    title: "Web Development",
    items: [
      "HTML",
      "CSS",
      "React",
      "Node.js",
      "Express",
      "Middlewares",
      "REST APIs",
      "GraphQL",
      "CI/CD",
    ],
  },
  {
    icon: FaDatabase,
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "SQL"],
  },
  {
    icon: FaChartLine,
    title: "Data Science & ML",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Statistical Modeling",
      "Data Analysis",
    ],
  },
  {
    icon: FaTools,
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "Swagger", "VS Code", "AWS Basics"],
  },
  {
    icon: FaBrain,
    title: "Core & Advanced CS",
    items: [
      "DSA",
      "OS",
      "DBMS",
      "OOPS",
      "Computer Networks",
      "Cloud Computing",
      "Quantum Computing Basics",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="reveal">
      <h2 className="reveal">
        <FaTools aria-hidden="true" /> Skills
      </h2>

      <div className="skills-grid reveal stagger">
        {SKILL_GROUPS.map((group) => {
          const Icon = group.icon;
          return (
            <div className="skill-card" key={group.title}>
              <div className="skill-card-head">
                <Icon className="skill-icon" aria-hidden="true" />
                <h3>{group.title}</h3>
              </div>

              <div className="skill-tags">
                {group.items.map((item) => (
                  <span className="skill-tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
