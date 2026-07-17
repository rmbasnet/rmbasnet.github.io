import React, { useEffect, useRef } from "react";
import "../style/navbar.scss";

function Navbar() {
  const navbarRef = useRef(null);
  const [lastScrollY, setLastScrollY] = React.useState(0);

  useEffect(() => {
    const navbar = navbarRef.current;

    if (!navbar) return;

    const handleScroll = () => {
      const scrollY = window.pageYOffset;
      if (scrollY > 100) {
        navbar.classList.remove("nav-hidden");
      } else {
        navbar.classList.add("nav-hidden");
      }
      setLastScrollY(scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  //   const navbarRef = useRef(null);
  //   const [lastScrollY, setLastScrollY] = React.useState(0);

  //   useEffect(() => {
  //     const navbar = navbarRef.current;
  //     if (!navbar) return;

  //     const handleScroll = () => {
  //       const scrollY = window.pageYOffset;
  //       if (scrollY > lastScrollY && scrollY > 100) {
  //         // Scrolling down & past the header height
  //         navbar.classList.remove("nav-hidden");
  //       } else {
  //         navbar.classList.add("nav-hidden");
  //         // Scrolling up or at the top
  //       }
  //       setLastScrollY(scrollY);
  //     };

  //     window.addEventListener("scroll", handleScroll);
  //     return () => window.removeEventListener("scroll", handleScroll);
  //   }, [lastScrollY]);

  return (
    <>
      <header ref={navbarRef} id="navbar" className="nav-fixed nav-hidden">
        <nav>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Navbar;
