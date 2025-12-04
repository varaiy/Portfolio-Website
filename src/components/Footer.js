import React from 'react';
import { resumeData } from '../data/resumeData';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { personalInfo } = resumeData;

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          © {currentYear} {personalInfo.name}. All rights reserved.
        </p>
        <p className="footer-subtext">
          Built with React.js and lots of ☕
        </p>
      </div>
    </footer>
  );
};

export default Footer;

