import React from 'react';
import './Section.css';

const Education = ({ data }) => {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2>Education</h2>
        <div className="education-list">
          {data.education.map((edu, index) => (
            <div key={index} className="education-item" style={{ marginBottom: '20px' }}>
              <h3>{edu.institution}</h3>
              <h4>{edu.degree}</h4>
              <p className="duration" style={{ fontStyle: 'italic', color: '#666' }}>{edu.duration}</p>
              <p>{edu.score}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
