import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaArrowDown, FaCode } from 'react-icons/fa';
import { resumeData } from '../data/resumeData';
import './Hero.css';

const Hero = () => {
  const { personalInfo } = resumeData;

  const socialIcons = [
    { icon: FaGithub, url: personalInfo.socialLinks.github, label: 'GitHub' },
    { icon: FaLinkedin, url: personalInfo.socialLinks.linkedin, label: 'LinkedIn' },
    { icon: FaCode, url: personalInfo.socialLinks.leetcode, label: 'LeetCode' },
    { icon: FaEnvelope, url: `mailto:${personalInfo.email}`, label: 'Email' }
  ].filter(item => item.url); // Only show icons with URLs

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-greeting">Hello, I'm</p>
            <h1 className="hero-name">{personalInfo.name}</h1>
            <h2 className="hero-title">{personalInfo.title}</h2>
            <p className="hero-description">{personalInfo.bio}</p>
            
            <div className="hero-buttons">
              <button 
                className="btn btn-primary"
                onClick={() => scrollToSection('contact')}
              >
                Get In Touch
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => scrollToSection('projects')}
              >
                View My Work
              </button>
            </div>

            <div className="hero-social">
              {socialIcons.map(({ icon: Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="hero-image">
            {personalInfo.profileImage ? (
              <img src={personalInfo.profileImage} alt={personalInfo.name} />
            ) : (
              <div className="hero-placeholder">
                <div className="placeholder-content">
                  <span>{personalInfo.name.charAt(0)}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="scroll-indicator">
          <FaArrowDown />
        </div>
      </div>
    </section>
  );
};

export default Hero;

