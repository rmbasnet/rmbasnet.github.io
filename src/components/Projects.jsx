import React from "react";
import "../style/Project.scss";
import Carousel from "../component/Carousel";
import LogoLoop from "../component/LogoLoop";
import MagicBento from "../component/MagicBento";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiVercel,
  SiDocker,
  SiGithub,
  SiJavascript,
  SiPhp,
  SiSqlite,
  SiPython,
  SiIos,
  SiApple,
  SiWinamp,
} from "react-icons/si";
const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiVercel />, title: "Vercel", href: "https://vercel.com" },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },
  { node: <SiGithub />, title: "Github", href: "https://github.com" },
  {
    node: <SiJavascript />,
    title: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    node: <SiPhp />,
    title: "PHP",
    href: "https://www.php.net",
  },
  {
    node: <SiSqlite />,
    title: "SQLite",
    href: "https://sqlite.org",
  },
  {
    node: <SiPython />,
    title: "Python",
    href: "https://python.org",
  },
  {
    node: <SiApple />,
    title: "Apple",
    href: "https://apple.com",
  },
];

function Projects() {
  return (
    <div className="project-div" id="projects">
      <h3>Projects</h3>

      <MagicBento
        theme={"light"}
        columns={4}
        rowHeight={180}
        gap={12}
        radius={24}
        enableBorderGlow
        enableSpotlight={false}
        spotlightRadius={220}
        clickEffect
        enableStars={false}
        particleCount={24}
        enableTilt={false}
        enableMagnetism={false}
        textAutoHide
        intro
      />
      {/* <Carousel /> */}
      <br />
      <LogoLoop
        logos={techLogos}
        speed={100}
        direction="left"
        logoHeight={60}
        gap={60}
        hoverSpeed={0}
        scaleOnHover
        // fadeOut
        fadeOutColor="#ffffff"
        ariaLabel="Technology partners"
      />
    </div>
  );
}

export default Projects;
