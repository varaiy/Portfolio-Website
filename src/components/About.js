import React from 'react';
import { resumeData } from '../data/resumeData';
import './About.css';

const About = () => {
  const { personalInfo } = resumeData;

  return (
    <section id="about" className="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              {personalInfo.bio}
            </p>
            <div className="about-info">
              <div className="info-item">
                <strong>Location:</strong> {personalInfo.location}
              </div>
              <div className="info-item">
                <strong>Email:</strong>{' '}
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </div>
              {personalInfo.phone && (
                <div className="info-item">
                  <strong>Phone:</strong>{' '}
                  <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

