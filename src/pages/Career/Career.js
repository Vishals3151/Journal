import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import '../../css/Career.css'; // Corrected file path

const Career = () => {
  return (
    <div className="career-page">
      <div className="career-container">
        <h1 className="career-title">We are Hiring!</h1>
        <h2 className="career-subtitle">"Build Your Career in Publishing with Us"</h2>
        <p className="career-intro">
          At MAT Journals Publications, we are dedicated to advancing research and knowledge through high-quality academic journals. As a growing publishing house, we are looking for passionate and skilled professionals to join our team.
        </p>
        
        <h3 className="section-heading">Current Openings</h3>
        <p className="section-description">
          We are inviting applications for the following positions:
        </p>

        <div className="job-listing">
          <h4 className="job-title">Associate Editors (Publication)</h4>
          <p className="job-qualification">
            <span className="bold-label">Qualification:</span> Post-Graduates from Engineering, Management, Nursing or Pharmacy background
          </p>
        </div>

        <div className="job-listing">
          <h4 className="job-title">Assistant Editors (Publication)</h4>
          <p className="job-qualification">
            <span className="bold-label">Qualification:</span> Graduates from Engineering, Management, Nursing or Pharmacy background
          </p>
        </div>

        <h3 className="section-heading">Why Join Us?</h3>
        <ul className="why-join-list">
          <li><FaCheckCircle className="check-icon" /> Be part of a reputed academic publishing company</li>
          <li><FaCheckCircle className="check-icon" /> Gain hands-on experience in journal publishing and research support</li>
          <li><FaCheckCircle className="check-icon" /> Professional growth with a collaborative and supportive work culture</li>
          <li><FaCheckCircle className="check-icon" /> Exposure to international authors, researchers, and academicians</li>
        </ul>

        <h3 className="section-heading">Required Skills</h3>
        <ul className="required-skills-list">
          <li><FaCheckCircle className="check-icon" /> Freshers and candidates with up to 1 year of experience are welcome</li>
          <li><FaCheckCircle className="check-icon" /> Minimum qualification: Graduation</li>
          <li><FaCheckCircle className="check-icon" /> Strong communication skills (written & verbal)</li>
          <li><FaCheckCircle className="check-icon" /> Proficiency in MS Office</li>
        </ul>

        <h3 className="section-heading">Walk-in Interviews & Applications</h3>
        <p className="section-description">
          We are conducting Walk-in Interviews for eligible candidates. Alternatively, you can email your updated CV to matjournals@gmail.com
        </p>
        <p className="contact-info">
          For any further query, please contact on 85060-60041 / 85060-60024
        </p>
      </div>
    </div>
  );
};

export default Career;