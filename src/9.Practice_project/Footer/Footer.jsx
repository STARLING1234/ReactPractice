import React from "react";
import "./Footer.less";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <p>© 2026 Apple Inc. All Rights Reserved.</p>
        </div>
        <div className="footer-links">
          <a href="/">Privacy Policy</a>
          <a href="/">Terms of Use</a>
          <a href="/">Sales and Refunds</a>
          <a href="/">Legal</a>
          <a href="/">Site Map</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;