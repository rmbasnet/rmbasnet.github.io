import React from "react";
import ProjectCard from "./ProjectCard";
import "../style/Project.scss";
import { DotsVertical } from "@untitledui/icons";
import { div } from "three/src/nodes/math/OperatorNode.js";
import Carousel from "../component/Carousel";

function Projects() {
  const projectData = [
    {
      id: 1,
      title: "ML Powered File Sharing Application",
      url: "https://github.com/rmbasnet/ML-Powered-File-Sharing-App",
      description:
        "File sharing app implemented using Flask and Machine learning. It promtes secure file upload and download with Counte Vector to analyze if the file is safe or not. It also includes role based access control with encryption and decryption for uploaded files.",
    },
    {
      id: 2,
      title: "Movies LogBook",
      url: "https://github.com/rmbasnet/LogBook",
      description:
        "Full-stack movie diary application featuring personalized dashboard, and integration with the TMDb API. Engineered a RESTful API with Express.js to handle CRUD operations for user movie logs, reviews, and ratings. Built a responsive React frontend with state management via Context API, allowing users to dynamically search, add, and edit their film entries.",
    },
    {
      id: 3,
      title: "Library Booking App",
      url: "https://github.com/badr21k/Library-room-booking",
      description:
        "Web app optimised for booking rooms in the library with student email. Developed in HTML, CSS, and Javascript.",
    },
    {
      id: 4,
      title: "Notebook App",
      url: "https://github.com/rmbasnet/NotesBook",
      description:
        "Full-stack movie diary application featuring personalized dashboard, and integration with the TMDb API. Engineered a RESTful API with Express.js to handle CRUD operations for user movie logs, reviews, and ratings. Built a responsive React frontend with state management via Context API, allowing users to dynamically search, add, and edit their film entries.",
    },
  ];

  return (
    <div className="project-div">
      <h1>Projects</h1>
      <Carousel
        baseWidth={970}
        autoplay={false}
        autoplayDelay={3000}
        pauseOnHover={false}
        loop={false}
        round={false}
      />

      <ul>
        {projectData.map((item) => {
          return (
            <ProjectCard
              key={item.id}
              title={item.title}
              url={item.url}
              description={item.description}
            />
          );
        })}
      </ul>
    </div>
  );
}

export default Projects;
