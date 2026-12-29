import React from "react";
import "../styles/LoadingAnimation.css";
import abhishekPortrait from "../assets/abhishek-portrait.jpg";
import { AnimatedBackground } from "./home/AnimatedBackground";

export function LoadingAnimation() {
  return (
    <div className="loading-container">
      <AnimatedBackground />
      <div className="text-group left">
        <h1>PORTF</h1>
      </div>
      <div className="image-container">
        <div className="profile-avatar">
          <img
            src={abhishekPortrait}
            alt="Abhishek Verma"
            className="profile-avatar-img"
          />
        </div>
      </div>
      <div className="text-group right">
        <h1>LIO</h1>
      </div>
    </div>
  );
}
