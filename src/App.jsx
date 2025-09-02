import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Profile from "./Profile";
import Education from "./Education";
import Certification from "./Certification";
import Skills from "./Skills";
import WorkExperience from "./WorkExperience";
import Projects from "./Projects";
import "./App.css"; // global styles
import Background from "./Background";
import Footer from "./Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Profile />
      <Education />
      <Certification />
      <Skills />
      <Background />
      <WorkExperience />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;
