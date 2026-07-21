import React from "react";
import "../style/about.scss";

function About() {
  const shareUrl = "https://yourwebsite.com";
  const title = "Check out this awesome React guide!";

  return (
    <div id="about" className="about-div">
      <h3>Riam Basnet</h3>
      <span>Aspiring sofware enginer / Data analyst</span>
      <p>
        <br />
        Hello! I am Riam Basnet, an aspiring Software Engineer and Data Analyst
        from Waterloo, Ontario. I am currently persuing a Masters in Data
        Science and AI at University of Waterloo. <br /> <br />
        I am a very analytical, driven, and dilligent person who is committed to
        finding solutions to everyday problems. I am interedted in finding
        pattern in real world data and analyzing them to create a real world
        output. <br /> <br />
        Some of my hobbies include rock climbing, music, watching sports and
        movies, and hiking. Feel free to connect with me!
      </p>
    </div>
  );
}

export default About;
