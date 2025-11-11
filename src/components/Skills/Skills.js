import React from 'react';
import './Skills.css';

const technicalSkills = [
  { name: 'HTML/CSS', level: 90, icon: '🌐' },
  { name: 'JavaScript', level: 85, icon: '⚡' },
  { name: 'React', level: 80, icon: '⚛️' },
  { name: 'Node.js', level: 75, icon: '🟢' },
  // { name: 'C', level: 70, icon: '' },
  { name: 'Python', level: 65, icon: '🐍' }
];

const softSkills = [
  { name: 'Problem Solving', icon: '🎯' },
  { name: 'Team Collaboration', icon: '👥' },
  { name: 'Communication', icon: '💬' },
  { name: 'Time Management', icon: '⏰' }
];

const tools = [
  { name: 'Git', icon: '📦' },
  { name: 'VS Code', icon: '💻' },
  { name: 'Figma', icon: '🎨' },
  { name: 'Docker', icon: '🐳' }
];

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">Skills & Expertise</span>
        </h2>

        <div className="skills-content">
          {/* Technical Skills */}
          <div className="skills-section glass">
            <h3 className="skills-subtitle">Technical Skills</h3>
            <div className="skills-grid">
              {technicalSkills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                  <span className="skill-level">{skill.level}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="skills-section glass">
            <h3 className="skills-subtitle">Soft Skills</h3>
            <div className="skills-grid">
              {softSkills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="skills-section glass">
            <h3 className="skills-subtitle">Tools & Technologies</h3>
            <div className="skills-grid">
              {tools.map((tool, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-icon">{tool.icon}</span>
                    <span className="skill-name">{tool.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills; 