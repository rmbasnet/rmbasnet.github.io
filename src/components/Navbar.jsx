import React, { useEffect, useRef } from "react";
import "../style/navbar.scss";

function Navbar() {
  const navbarRef = useRef(null);
  const ulRef = useRef(null);
  const liRef = useRef(null);
  const [lastScrollY, setLastScrollY] = React.useState(0);

  useEffect(() => {
    const navbar = navbarRef.current;

    if (!navbar) return;

    const handleScroll = () => {
      const scrollY = window.pageYOffset;
      if (scrollY > 100) {
        navbar.classList.remove("nav-hidden");
        navbar.classList.add("ul-list");
        navbar.classList.add("li-list");
      } else {
        navbar.classList.add("nav-hidden");
        navbar.classList.remove("ul-list");
        navbar.classList.remove("li-list");
      }
      setLastScrollY(scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <header ref={navbarRef} id="navbar" className="nav-fixed nav-hidden">
        <nav>
          <ul ref={ulRef} className="">
            <li ref={liRef}>
              <a href="#home">Home</a>
            </li>
            <li ref={liRef}>
              <a href="#about">About</a>
            </li>
            <li ref={liRef}>
              <a href="#projects">Projects</a>
            </li>
            <li ref={liRef}>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Navbar;
