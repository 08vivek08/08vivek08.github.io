import React from 'react';
import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { portfolioData } from './data';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header data={portfolioData} />
      <main>
        <About data={portfolioData} />
        <Experience data={portfolioData} />
        <Education data={portfolioData} />
        <Projects data={portfolioData} />
        <Skills data={portfolioData} />
        <Contact data={portfolioData} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
