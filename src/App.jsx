import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Navbar from "./components/Navbar";
import About from "./components/About.jsx";
import Contact from "./components/Contact";
import Projects from "./components/Projects";
import ScrollToTopWrapper from "./hooks/ScrollToTopWrapper.js";
import Experience from "./component/Experience.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <ScrollToTopWrapper>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </ScrollToTopWrapper>
      </BrowserRouter>
      <About />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
