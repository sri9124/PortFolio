import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul>
        <li><a href="#hero">Home</a></li>
        <li><a href="#profile">Profile</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#certification">Certification</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#experience">Work Experience</a></li> {/* Added */}
        <li><a href="#projects">Projects</a></li> {/* Added */}
      </ul>
    </nav>
  );
};

export default Navbar;
