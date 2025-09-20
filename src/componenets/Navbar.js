import React from "react";
import "../css/Navbar.css";
import { FiMail, FiPhone } from "react-icons/fi";

const Navbar = () => {
  return (
    <header className="navbar">
      {/* Top bar */}
      <div className="top-bar">
        <div className="container">
          <div className="left">
            <FiMail className="icon" />
            <a href="mailto:info@matjournals.com">info@matjournals.com</a>
            <span className="divider">|</span>
            <FiPhone className="icon" />
            <span>
              For Subscription: +91-8506060024, +91-8506060041, 0120-4289322
            </span>
            <span className="divider">|</span>
            <FiPhone className="icon" />
            <span>For Publication: 9911977892</span>
          </div>
          <div className="right">
            <a href="#">ISSN Journals List Download Here</a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="main-nav">
        <div className="container">
          <div className="logo">
            <img src="/media/images/logo.png" alt="MAT Journals" />
          </div>
          <nav className="menu">
            <a href="/">Home</a>
            <div className="dropdown">
              <a href="#">Journals ▾</a>
              <div className="dropdown-menu">
                <a href="/national">National</a>
                <a href="/international">International</a>
              </div>
            </div>
            <div className="dropdown">
              <a href="/subscriber">Subscribers ▾</a>
              <div className="dropdown-menu">
                <a href="#">Subscriber 1</a>
                <a href="#">Subscriber 2</a>
              </div>
            </div>
            <a href="/indexing">Indexing</a>
            <a href="/doi">DOI</a>
            <a href="/PublicationEthics">Publication Ethics</a>
            <a href="/career">Career</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
