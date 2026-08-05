import React from "react";
import ProjectCard from "./ProjectCard";
import "../style/Project.scss";
import { DotsVertical } from "@untitledui/icons";
import { div } from "three/src/nodes/math/OperatorNode.js";
import Carousel from "../component/Carousel";
import BorderGlow from "../component/BorderGlow";

function Projects() {
  return (
    <div className="project-div">
      <h3>Projects</h3>
      <br />
      <Carousel />
    </div>
  );
}

export default Projects;
