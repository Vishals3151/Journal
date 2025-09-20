import React from "react";
import { IoCheckmarkCircle } from "react-icons/io5"; // checkmark icon
import "../../css/AboutUs.css";

const AboutUs = () => {
  return (
    <section id="about" className="about-us">
      <div className="container">
        <div className="row">
          {/* Left Column - Image */}
          <div className="col left">
            <img
              src="/media/images/AboutUs.png" // change to your image
              alt="About Us"
              className="about-img"
            />
          </div>

          {/* Right Column - Content */}
          <div className="col right">
            <h2>About Us</h2>
            <ul>
              <li className="highlight">
                Innovations in Computational Science and Engineering Journal is
                a prominent solution for quality scientific content in academia,
                scientific institutions, and corporate R&amp;D departments
                through innovative information, products, and services.
              </li>
              <li>
                <IoCheckmarkCircle className="icon" /> Innovations in
                Computational Science and Engineering Journals Pvt. Ltd.
                established in 2015.
              </li>
              <li>
                <IoCheckmarkCircle className="icon" /> The sole aim of providing
                a platform for knowledge creation and disseminating it to
                stakeholders.
              </li>
              <li>
                <IoCheckmarkCircle className="icon" /> Innovations in
                Computational Science and Engineering Journals has 90+
                Peer-reviewed Journals in disciplines including Engineering.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
