import React, { useRef, useState } from "react";
import {
  Shader,
  Dither,
  Plasma,
  WaveDistortion,
  ChromaFlow,
} from "shaders/react";
import "../style/home.scss";

function Home() {
  return (
    <div className="hero-wrapper">
      <Shader className="shader-bg" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <ChromaFlow />
      </Shader>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="name-style">
          <p>Hello! I'm</p>
          <span>Riam Basnet</span>
        </div>
      </div>
    </div>
  );
}

export default Home;