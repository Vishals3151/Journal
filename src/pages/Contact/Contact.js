import React from 'react';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import '../../css/Contact.css'; // Corrected CSS import path

const Contact = () => {
  return (
    
    <div className="contact-page">
      <div className="contact-header">
        <h1 className="contact-title">CONTACT US</h1>
      </div>
      <div className="contact-content-container">
        <div className="contact-card">
          <FiMapPin className="contact-icon" />
          <h2 className="card-title">POSTAL ADDRESS</h2>
          <p>Mr. Arvind Kumar Sharma</p>
          <p><strong>MAT JOURNALS PRIVATE LIMITED</strong></p>
          <p>Office No:301, 2nd Floor, Plot No:CS-4,</p>
          <p>Gyan Khand-2, Indirapuram, Ghaziabad,</p>
          <p>Uttar Pradesh, India, Pin 201014</p>
        </div>
        <div className="contact-card">
          <FiPhone className="contact-icon" />
          <h2 className="card-title">PHONE NUMBER</h2>
          <p>Sales Enquiry:</p>
          <p>+91-8506060024</p>
          <p><strong>+91-8506060041</strong></p>
          <p>Paper Publication:</p>
          <p>+91-9911977892</p>
        </div>
        <div className="contact-card">
          <FiMail className="contact-icon" />
          <h2 className="card-title">EMAIL</h2>
          <p>info@matjournals.com</p>
          <p>matjournals@gmail.com</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;