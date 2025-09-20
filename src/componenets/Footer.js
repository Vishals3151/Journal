import React from "react";
import "../css/Footer.css";

const Footer = () => {
  return (
    <div>
      <footer id="footer">
        <div class="container">
          <a
            href="Terms-and-Conditions.html"
            class="btn btn-link d-block fs-14"
          >
            Terms and Conditions
          </a>
          <div class="copyright pt-1">
            © Copyright <strong>MAT Journals Pvt. Ltd.</strong> All Rights
            Reserved
          </div>
          <div class="credits">
            Designed by <a href="#">ARV Infomedia Pvt. Ltd.</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
