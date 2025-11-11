import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToNextSection = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="text-gradient">Daessie Dodzie</span>
        </h1>
        
        <h2 className="hero-subtitle">
          <span className="text-gradient">Frontend Developer</span>
        </h2>
        
        <p className="hero-description">
          I create beautiful, responsive, and user-friendly web experiences
          using modern technologies and best practices.
        </p>
        
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary glass">
            View My Work
          </a>
          <a href="#contact" className="btn btn-secondary glass">
            Contact Me
          </a>
        </div>
        
        <div className="hero-scroll" onClick={scrollToNextSection}>
          <span className="scroll-text">Scroll Down</span>
          <div className="scroll-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 1 0 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1z"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;