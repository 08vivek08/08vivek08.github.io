import React from 'react';
import './Header.css';

const Header = ({ data }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-info">
          <h1>{data.name}</h1>
          <h2 className="header-role">{data.role}</h2>
        </div>
        <nav>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
