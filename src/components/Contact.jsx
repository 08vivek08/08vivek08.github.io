import React from 'react';
import './Section.css';
import './Contact.css';

const Contact = ({ data }) => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2>Contact</h2>
        <p>Email: <a href={`mailto:${data.email}`}>{data.email}</a></p>
        <p>Phone: {data.phone}</p>
        <p>Location: {data.location}</p>
        <div className="social-links">
          <a href={data.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={data.social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={data.social.leetcode} target="_blank" rel="noopener noreferrer">LeetCode</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
