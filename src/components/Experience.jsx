import { FaBriefcase } from "react-icons/fa";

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
              <h3>Web Development Trainee</h3>
              <p className="entry-org">Edu-versity Training Institute</p>
            </div>
            <span className="entry-date">Dec 2023 – Jan 2024</span>
          </div>

          <ul className="styled-list">
            <li>
              Completed an intensive industrial program focused on full-stack
              web development
            </li>
            <li>
              Hands-on experience with HTML, CSS, JavaScript, Node.js, Express,
              MongoDB, and React
            </li>
            <li>
              Developed responsive UI components, backend routes, and
              authentication workflows
            </li>
            <li>
              Built mini-projects covering debugging and deployment with Git and
              GitHub
            </li>
            <li>
              Strengthened practical engineering workflows through
              assignment-based learning
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
