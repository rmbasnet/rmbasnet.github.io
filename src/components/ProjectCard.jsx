import React from "react";
import "../style/Project.scss";

function ProjectCard({ title, url, description }) {
  return (
    <div className="project-card">
      <div className="card-content">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          <h4>{title}</h4>
          <p>{description}</p>
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;
