import { useEffect, useMemo, useRef, useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import { FaExternalLinkSquareAlt } from "react-icons/fa";

import "./Carousel.css";
import { color } from "motion";

const libraryImage = new URL("../images/Library.png", import.meta.url).href;

const DEFAULT_ITEMS = [
  {
    id: 1,
    title: "ML Powered File Sharing Application",
    url: "https://github.com/rmbasnet/ML-Powered-File-Sharing-App",
    description:
      "File sharing app implemented using Flask and Machine learning. It promtes secure file upload and download with Counte Vector to analyze if the file is safe or not. It also includes role based access control with encryption and decryption for uploaded files.",
    img: libraryImage,
  },
  {
    id: 2,
    title: "Movies LogBook",
    url: "https://github.com/rmbasnet/LogBook",
    description:
      "Full-stack movie diary application featuring personalized dashboard, and integration with the TMDb API. Engineered a RESTful API with Express.js to handle CRUD operations for user movie logs, reviews, and ratings. Built a responsive React frontend with state management via Context API, allowing users to dynamically search, add, and edit their film entries.",
    img: libraryImage,
  },
  {
    id: 3,
    title: "Library Booking App",
    url: "https://github.com/badr21k/Library-room-booking",
    description:
      "Web app optimised for booking rooms in the library with student email. Developed in HTML, CSS, and Javascript.",
    img: libraryImage,
  },
  {
    id: 4,
    title: "Notebook App",
    url: "https://github.com/rmbasnet/NotesBook",
    description:
      "Full-stack movie diary application featuring personalized dashboard, and integration with the TMDb API. Engineered a RESTful API with Express.js to handle CRUD operations for user movie logs, reviews, and ratings. Built a responsive React frontend with state management via Context API, allowing users to dynamically search, add, and edit their film entries.",
    img: libraryImage,
  },
];

function Carousel() {
  const [slide, setSlide] = useState(0);

  const nextSlide = () => {
    setSlide(slide === DEFAULT_ITEMS.length - 1 ? 0 : slide + 1);
  };

  const prevSlide = () => {
    setSlide(slide === 0 ? DEFAULT_ITEMS.length - 1 : slide - 1);
  };

  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={prevSlide} />
      {DEFAULT_ITEMS.map((item, idx) => {
        return (
          <div
            key={idx}
            className={slide == idx ? "slide" : "slide slide-hidden"}
            // style={{ backgroundImage: `url(${item.img})` }}
          >
            <h3>{item.title}</h3>
            {/* <img src={item.img} alt="" /> */}
            <p>{item.description}</p>
            <div className="card-hover-effect"></div>
            <a
              href={item.url}
              className="social-card"
              style={{ "--card-color": item.color || "#6C8CF5" }}
            >
              <FaExternalLinkSquareAlt
                style={{ "--card-color": item.color || "#6C8CF5" }}
              />
            </a>
          </div>
        );
      })}
      <BsArrowRightCircleFill
        className="arrow arrow-right"
        onClick={nextSlide}
      />
      <span className="indicators">
        {DEFAULT_ITEMS.map((_, idx) => {
          return (
            <button
              key={idx}
              onClick={() => setSlide(idx)}
              className={
                slide == idx ? "indicator" : "indicator indicator-inactive"
              }
            ></button>
          );
        })}
      </span>
    </div>
  );
}

export default Carousel;
