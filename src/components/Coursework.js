import React from 'react';
import { resumeData } from '../data/resumeData';
import './Coursework.css';

const Coursework = () => {
  const { coursework } = resumeData;

  if (!coursework || coursework.length === 0) {
    return null;
  }

  return (
    <section id="coursework" className="coursework">
      <h2 className="section-title">Relevant Coursework</h2>
      <div className="coursework-container">
        <div className="coursework-grid">
          {coursework.map((course, index) => (
            <div key={index} className="coursework-item">
              {course}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Coursework;

