import React, { useRef, useState } from "react";
import {
  Shader,
  Dither,
  Plasma,
  WaveDistortion,
  ChromaFlow,
} from "shaders/react";
import "../style/home.scss";
import TextType from "./TextType";
import Ferrofluid from "./Ferrofluid";

function Home() {
  return (
    <div className="hero-wrapper" id="home">
      <Shader
        className="shader-bg"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          zIndex: 0,
        }}
      >
        <ChromaFlow />
      </Shader>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="name-style">
          <p>Hello! I'm</p>
          {/* <span>Riam Basnet</span> */}
          <TextType
            text={["Riam Basnet"]}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor
            cursorCharacter="|"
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
        </div>
      </div>
    </div>
  );
}

export default Home;
