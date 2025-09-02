import React from "react";

const Profile = () => {
  return (
    <section id="profile" className="section">
      <h2 className="prfname">Profile</h2>
      <div className="personal">
        <p><strong>Name:</strong> Sridhar K</p>
        <p><strong>Email:</strong> srivicky050@gmail.com</p>
        <p><strong>Phone:</strong> +91 7904834930</p>
        <p><strong>Location:</strong> Ariyalur, Tamil Nadu, India</p>
      </div>
      <p className="personal1"><strong>GitHub:</strong> <a href="https://github.com/sri9124" target="_blank">https://github.com/sri9124</a></p>
      <p className="personal2"><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/sridhar-k-8418aa254/" target="_blank">https://www.linkedin.com/in/sridhar-k-8418aa254/</a></p>
    </section>
  );
};

export default Profile;
