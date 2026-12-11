import { FaUsers } from "react-icons/fa";

export default function Extracurricular() {
  return (
    <section id="extracurricular" className="reveal">
      <h2 className="reveal">
        <FaUsers aria-hidden="true" /> Leadership &amp; Extracurricular
      </h2>

      <div className="entry-list">
        <article className="entry-card">
          <div className="entry-header">
            <div>
              <h3>PR Core Member</h3>
              <p className="entry-org">Epoch Club, IIIT Sri City</p>
            </div>
            <span className="entry-date">Aug 2024 – Apr 2025</span>
          </div>

          <ul className="styled-list">
            <li>
              Planned and organized technical workshops, hackathons, and coding
              competitions
            </li>
            <li>
              Collaborated with cross-functional teams to design event
              strategies, manage logistics, and ensure smooth execution
            </li>
            <li>
              Led promotional campaigns using social media and creative
              marketing, expanding outreach across the student community
            </li>
            <li>
              Strengthened leadership, communication, and operational planning
              through hands-on event coordination
            </li>
          </ul>
        </article>

        <article className="entry-card">
          <div className="entry-header">
            <div>
              <h3>Classical Dancer &amp; BEATRIPPERZ Member</h3>
              <p className="entry-org">IIIT Sri City Dance Club</p>
            </div>
            <span className="entry-date">Aug 2023 – Dec 2025</span>
          </div>

          <ul className="styled-list">
            <li>
              Practicing classical dance and active member of IIIT’s dance club
              BEATRIPPERZ for 3+ years
            </li>
            <li>
              Performed in inter-college cultural fests and campus showcases
            </li>
            <li>
              Developed discipline, teamwork, stage presence, and creative
              expression
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
