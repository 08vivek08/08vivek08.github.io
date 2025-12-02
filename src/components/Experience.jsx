import React from 'react';
import './Section.css';

const Experience = ({ data }) => {
  return (
    <section id="experience" className="section bg-light">
      <div className="container">
        <h2>Experience</h2>
        <div className="experience-list">
          {data.experience.map((exp, index) => (
            <div key={index} className="experience-item">
              <h3>{exp.role}</h3>
              <h4>{exp.company} | {exp.location}</h4>
              <p className="duration">{exp.duration}</p>
              <ul>
                {exp.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
