import React from "react";

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Projects</h2>

      <div className="project-card">
        <h3 className="project-title">Portfolio Website</h3>
        <p className="project-desc">
          A personal portfolio built with React showcasing skills, education, projects, certification, and work experience.

        </p>
        <p className="tech-used">Tech Used: React, CSS, HTML</p>
      </div>

      <div className="project-card">
        <h3 className="project-title">Tomato Leaf Disease Detection</h3>
        <p className="project-desc">
          Developed a deep learning model to classify tomato plant diseases with high accuracy using CNN.
        </p>
        <p className="tech-used">Tech Used: Python, CNN, HTML</p>
      </div>

      <div className="project-card">
        <h3 className="project-title">Corp Recommendation System</h3>
        <p className="project-desc">
          A crop recommendation system uses machine learning to suggest the best crops for farmers based on soil, weather, and environmental factors.
        </p>
        <p className="tech-used">Tech Used: Python, CNN, Python-Libraries</p>
      </div>
    </section>
  );
};

export default Projects;
