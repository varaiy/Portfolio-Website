import React from 'react';
import { resumeData } from '../data/resumeData';
import { FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import './Education.css';

const Education = () => {
  const { education, certifications } = resumeData;

  return (
    <section id="education" className="education">
      <h2 className="section-title">Education & Certifications</h2>
      
      <div className="education-container">
        <div className="education-section">
          <h3 className="subsection-title">
            <FaGraduationCap /> Education
          </h3>
          {education.map((edu) => (
            <div key={edu.id} className="education-item">
              <div className="education-header">
                <h4 className="education-degree">{edu.degree}</h4>
                <h5 className="education-institution">{edu.institution}</h5>
              </div>
              <div className="education-meta">
                {edu.duration && (
                  <span>
                    <FaCalendarAlt /> {edu.duration}
                  </span>
                )}
                <span>
                  <FaMapMarkerAlt /> {edu.location}
                </span>
              </div>
              {edu.achievements && edu.achievements.length > 0 && (
                <ul className="education-achievements">
                  {edu.achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {certifications && certifications.length > 0 && (
          <div className="certifications-section">
            <h3 className="subsection-title">Certifications</h3>
            <div className="certifications-grid">
              {certifications.map((cert) => (
                <div key={cert.id} className="certification-item">
                  <h4 className="certification-name">{cert.name}</h4>
                  <p className="certification-issuer">{cert.issuer}</p>
                  <span className="certification-date">{cert.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Education;

