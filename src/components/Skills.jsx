import React from 'react';
import './Section.css';
import './Skills.css';

const Skills = ({ data }) => {
  return (
    <section id="skills" className="section bg-light">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-container">
          {Object.entries(data.skills).map(([category, skills]) => (
            <div key={category} className="skill-category">
              <h3>{category}</h3>
              <div className="skills-list">
                {skills.map((skill, index) => (
                  <span key={index} className="skill-item">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
