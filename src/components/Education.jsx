import { FaGraduationCap } from "react-icons/fa";

export default function Education() {
  return (
    <section id="education" className="reveal">
      <h2 className="reveal">
        <FaGraduationCap aria-hidden="true" /> Education
      </h2>

      <div className="entry-list">
        <article className="entry-card">
          <div className="entry-header">
            <div>
              <h3>B.Tech in Computer Science &amp; Engineering</h3>
              <p className="entry-org">
                Indian Institute of Information Technology, Sri City
              </p>
            </div>
            <span className="entry-date">2023 – 2027</span>
          </div>

          <ul className="styled-list">
            <li>
              Core CS foundations including DSA, DBMS, OS, OOPS, and Computer
              Networks
            </li>
            <li>
              Actively involved in tech clubs, workshops, and collaborative
              academic projects
            </li>
            <li>
              Research &amp; exploration in Machine Learning and Optimization
              Algorithms
            </li>
            <li>
              Strong programming foundation in Python, C, and full-stack
              development
            </li>
          </ul>
        </article>

        <article className="entry-card">
          <div className="entry-header">
            <div>
              <h3>Intermediate (MPC Track)</h3>
              <p className="entry-org">Narayana Junior College</p>
            </div>
            <span className="entry-date">2021 – 2023</span>
          </div>

          <p className="entry-meta">
            <strong>Score:</strong> 984/1000 &nbsp;|&nbsp;{" "}
            <strong>JEE Percentile:</strong> 96.89
          </p>

          <ul className="styled-list">
            <li>
              Prepared for competitive exams — strengthened time management and
              analytical problem-solving
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
