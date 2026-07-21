import React from "react";
import "../style/SocialCards.scss";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function SocialCards() {
  const socialData = [
    {
      name: "GitHub",
      icon: faGithub,
      url: "https://github.com/yourusername",
      description: "Check out my code",
      color: "#24292e",
    },
    {
      name: "LinkedIn",
      icon: faLinkedinIn,
      url: "https://linkedin.com/in/yourusername",
      description: "Let's connect professionally",
      color: "#0077b5",
    },
    {
      name: "Email",
      icon: faEnvelope,
      url: "mailto:your.email@gmail.com",
      description: "Send me a message",
      color: "#ea4335",
    },
  ];

  return (
    <div className="social-cards">
      {socialData.map((item) => (
        <a
          key={item.name}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-card"
          style={{ "--card-color": item.color }}
        >
          <div className="card-icon">
            <FontAwesomeIcon icon={item.icon} />
          </div>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <div className="card-hover-effect"></div>
        </a>
      ))}
    </div>
  );
}

export default SocialCards;
