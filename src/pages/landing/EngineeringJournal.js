import React from "react";
import { FaCogs } from "react-icons/fa"; // Engineering icon
import "../../css/EngineeringJournal.css";

const EngineeringJournal = () => {
  const handleClick = () => {
    window.location.href = "/engineering-journals"; // Redirect to Engineering Journals page
  };

  return (
    <section className="engineering-journal">
      <div className="container">
        <h2 className="title">ENGINEERING JOURNALS</h2>
        <p className="subtitle">
          Innovations in Computational Science and Engineering Pvt. Ltd.
          publishes 90+ peer-reviewed, indexed Journals in various domains of
          Engineering, Pharmacy, Nursing and Management. We are committed to
          providing quality content solutions to students, researchers,
          academicians, faculties, scientists, and stakeholders.{" "}
          <strong>50+ peer-reviewed, indexed Journals</strong> in various
          categories of Engineering.
        </p>

        <div className="journal-card" onClick={handleClick}>
          <FaCogs className="icon" />
          <div>
            <h3>Engineering</h3>
            <p>
              Explore cutting-edge research, reviews, and innovations across
              multiple engineering domains — supporting students, researchers,
              academicians, and scientists.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngineeringJournal;
