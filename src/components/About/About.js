import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">About Me</span>
        </h2>
        
        <div className="about-content">
          <div className="about-text glass">
            <p className="about-description">
              I'm a passionate frontend developer with a keen eye for design and a love for creating
              seamless user experiences. With expertise in modern web technologies, I specialize in
              building responsive, performant, and accessible web applications.
            </p>
            
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">Experience</span>
                <span className="detail-value">1+ Years</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Projects</span>
                <span className="detail-value">2 Completed</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Speciality</span>
                <span className="detail-value">React & UI/UX</span>
              </div>
            </div>
          </div>
          
          <div className="about-cards">
            <div className="about-card glass">
              <div className="card-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
                </svg>
              </div>
              <h3 className="card-title">Development</h3>
              <p className="card-description">
                Specializing in React, HTML, CSS, and modern web technologies to build scalable applications.
              </p>
            </div>
            
            <div className="about-card glass">
              <div className="card-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM4.5 7.5a.5.5 0 0 1 0 1H3.25a.5.5 0 0 1 0-1H4.5zm9.5 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1H13V8a.5.5 0 0 1 .5-.5z"/>
                </svg>
              </div>
              <h3 className="card-title">Design</h3>
              <p className="card-description">
                Creating beautiful, intuitive interfaces with a focus on user experience and accessibility.
              </p>
            </div>
            
            <div className="about-card glass">
              <div className="card-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM4.5 7.5a.5.5 0 0 1 0 1H3.25a.5.5 0 0 1 0-1H4.5zm9.5 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1H13V8a.5.5 0 0 1 .5-.5z"/>
                </svg>
              </div>
              <h3 className="card-title">Performance</h3>
              <p className="card-description">
                Optimizing applications for speed, efficiency, and the best possible user experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;