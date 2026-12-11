import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPaperPlane,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const CONTACTS = [
  {
    icon: FaEnvelope,
    label: "Email",
    value: "ragamaie.n@gmail.com",
    href: "mailto:ragamaie.n@gmail.com",
    external: false,
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Ragamaie Nagineni",
    href: "https://www.linkedin.com/in/ragamaie-nagineni-9a3829293/",
    external: true,
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "Ragamaie-Nagineni",
    href: "https://github.com/Ragamaie-Nagineni",
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="reveal">
      <h2 className="reveal">
        <FaPaperPlane aria-hidden="true" /> Contact Me
      </h2>

      <div className="contact-box">
        <p className="contact-lead">
          I’m always open to discussing internship opportunities, technical
          collaborations, or interesting projects. Feel free to reach out!
        </p>

        <div className="contact-grid">
          {CONTACTS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="contact-card"
              >
                <div className="contact-card-icon">
                  <Icon aria-hidden="true" />
                </div>
                <div className="contact-card-body">
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-value">{item.value}</span>
                </div>
                <FaArrowUpRightFromSquare
                  className="contact-ext"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
