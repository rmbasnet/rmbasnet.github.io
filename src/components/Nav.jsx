import { useEffect, useState } from "react";
import "../styles/nav.css";

const Nav = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`site-nav${isVisible ? " site-nav--visible" : ""}`}
      aria-hidden={!isVisible}
    >
      <div className="nav-holder">
        <nav className="pill-nav" aria-label="Main navigation">
          <a className="brand" href="#home">
            Riam
          </a>
          <a href="#experience" className="hide-mobile">
            Experience
          </a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a
            href="https://github.com"
            className="hide-mobile"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Nav;
