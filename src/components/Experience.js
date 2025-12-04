import React from 'react';
import { resumeData } from '../data/resumeData';
import { FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const { experience } = resumeData;

  return (
    <section id="experience" className="experience">
      <h2 className="section-title">Work Experience</h2>
      <div className="experience-container">
        {experience.map((exp) => (
          <div key={exp.id} className="experience-item">
            <div className="experience-header">
              <div className="experience-title-section">
                <h3 className="experience-position">{exp.position}</h3>
                <h4 className="experience-company">{exp.company}</h4>
              </div>
              <div className="experience-meta">
                <span className="experience-duration">
                  <FaCalendarAlt /> {exp.duration}
                </span>
                <span className="experience-location">
                  <FaMapMarkerAlt /> {exp.location}
                </span>
              </div>
            </div>
            
            <ul className="experience-description">
              {exp.description.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            
            <div className="experience-technologies">
              {exp.technologies.map((tech, index) => (
                <span key={index} className="tech-badge">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;

