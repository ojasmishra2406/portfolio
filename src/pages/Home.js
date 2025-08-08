import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="page-container">
      <section className="hero">
        <div className="hero-background">
          <div className="neural-network"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            Ojas Mishra – Aspiring AI Engineer
          </h1>
          <p className="hero-subtitle">
            Driven Computer Science student with expertise in AI, Cloud Computing, and innovative tech solutions. 
            Passionate about machine learning, prompt engineering, and building impactful projects.
          </p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">
              <i className="fas fa-code"></i>
              View Projects
            </Link>
            <Link to="/about" className="btn btn-secondary">
              <i className="fas fa-user"></i>
              About Me
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="section">
        <div className="grid grid-4">
          <div className="card text-center">
            <div className="card-icon">
              <i className="fas fa-graduation-cap" style={{fontSize: '2rem', color: 'var(--primary-color)'}}></i>
            </div>
            <h3 className="card-title">8.2 CGPA</h3>
            <p className="card-content">Current Academic Performance</p>
          </div>
          <div className="card text-center">
            <div className="card-icon">
              <i className="fas fa-briefcase" style={{fontSize: '2rem', color: 'var(--primary-color)'}}></i>
            </div>
            <h3 className="card-title">3+ Internships</h3>
            <p className="card-content">Professional Experience</p>
          </div>
          <div className="card text-center">
            <div className="card-icon">
              <i className="fas fa-trophy" style={{fontSize: '2rem', color: 'var(--primary-color)'}}></i>
            </div>
            <h3 className="card-title">7+ Hackathons</h3>
            <p className="card-content">Competitive Programming</p>
          </div>
          <div className="card text-center">
            <div className="card-icon">
              <i className="fas fa-users" style={{fontSize: '2rem', color: 'var(--primary-color)'}}></i>
            </div>
            <h3 className="card-title">100+ Students</h3>
            <p className="card-content">Community Leadership</p>
          </div>
        </div>
      </section>

      {/* Featured Skills */}
      <section className="section">
        <h2 className="section-title">Core Expertise</h2>
        <div className="grid grid-3">
          <div className="card">
            <div className="card-icon">
              <i className="fas fa-brain" style={{fontSize: '2rem', color: 'var(--primary-color)', marginBottom: '1rem'}}></i>
            </div>
            <h3 className="card-title">Artificial Intelligence</h3>
            <p className="card-content">
              Machine Learning, Deep Learning, AI Agents, and Prompt Engineering with hands-on project experience.
            </p>
          </div>
          <div className="card">
            <div className="card-icon">
              <i className="fas fa-cloud" style={{fontSize: '2rem', color: 'var(--primary-color)', marginBottom: '1rem'}}></i>
            </div>
            <h3 className="card-title">Cloud Computing</h3>
            <p className="card-content">
              Google Cloud Platform expertise with foundational knowledge in cloud architecture and services.
            </p>
          </div>
          <div className="card">
            <div className="card-icon">
              <i className="fas fa-code" style={{fontSize: '2rem', color: 'var(--primary-color)', marginBottom: '1rem'}}></i>
            </div>
            <h3 className="card-title">Full-Stack Development</h3>
            <p className="card-content">
              Python, JavaScript, React, WordPress, and PHP & MySQL for complete web solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section text-center">
        <div className="card" style={{maxWidth: '600px', margin: '0 auto'}}>
          <h2 className="card-title">Let's Build Something Amazing Together</h2>
          <p className="card-content" style={{marginBottom: '2rem'}}>
            I'm always excited to work on innovative projects and collaborate with fellow developers and researchers.
          </p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn btn-primary">
              <i className="fas fa-envelope"></i>
              Get In Touch
            </Link>
            <a 
              href="https://github.com/ojasmishra2406" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <i className="fab fa-github"></i>
              View GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
