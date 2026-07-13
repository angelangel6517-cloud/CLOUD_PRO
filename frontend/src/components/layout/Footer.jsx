import React from "react";
import "../../styles/Footer.css";
function Footer() {
  return (
    <div className="footer">

      <p>☁ Cloud Security Threat Detection System</p>
      <p>© {new Date().getFullYear()} All Rights Reserved</p>

    </div>
  );
}

export default Footer;