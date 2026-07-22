import React, { useEffect, useRef, useState } from "react";
import "../style/about.scss";
import TextType from "./TextType";
import AnimatedContent from "./AnimatedContent";

function About() {
  return (
    <div id="about" className="about-div">
      <h3>Riam Basnet</h3>
      <span>
        <TextType
          text={["Software Engineer", "Aspiring Data Analyst"]}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor
          cursorCharacter=""
          texts={[
            "Welcome to React Bits! Good to see you!",
            "Build some amazing experiences!",
          ]}
          deletingSpeed={50}
          variableSpeedEnabled={false}
          variableSpeedMin={60}
          variableSpeedMax={120}
          cursorBlinkDuration={0.5}
        />
      </span>
      <AnimatedContent
        distance={110}
        direction="vertical"
        reverse={false}
        duration={1.6}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={0.9}
        threshold={0.1}
        delay={0.5}
      >
        <p>
          <br />
          Hello! I am Riam Basnet, an aspiring Software Engineer and Data
          Analyst from Waterloo, Ontario. I am currently pursuing a Masters in
          Data Science and AI at University of Waterloo. <br /> <br />
          I am a very analytical, driven, and diligent person who is committed
          to finding solutions to everyday problems. I am interested in finding
          patterns in real world data and analyzing them to create a real world
          output. <br /> <br />
          Some of my hobbies include rock climbing, music, watching sports and
          movies, and hiking. Feel free to connect with me!
        </p>
      </AnimatedContent>
    </div>
  );
}

export default About;
