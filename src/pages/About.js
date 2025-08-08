import React from 'react';

const About = () => {
  const skills = [
    "Machine Learning",
    "Deep Learning", 
    "AI Agents",
    "Prompt Engineering",
    "WordPress",
    "React",
    "Data Structures & Algorithms"
  ];

  return (
    <div className="page-container">
      <section className="section">
        <h1 className="section-title">About Me</h1>
        
        <div className="grid grid-2" style={{alignItems: 'center', gap: '4rem'}}>
          <div>
            <div className="card">
              <div className="profile-placeholder" style={{
                width: '300px',
                height: '300px',
                backgroundColor: 'var(--bg-tertiary)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 2rem',
                border: '4px solid var(--primary-color)'
              }}>
                <i className="fas fa-user" style={{fontSize: '4rem', color: 'var(--text-muted)'}}></i>
              </div>
              <div className="text-center">
                <h3 style={{marginBottom: '1rem', color: 'var(--primary-color)'}}>Ojas Mishra</h3>
                <p style={{color: 'var(--text-secondary)'}}>B.Tech Computer Science (AI & Cloud Computing)</p>
                <p style={{color: 'var(--text-secondary)'}}>Integral University</p>
              </div>
            </div>
          </div>

          <div>
            <div className="card">
              <h2 className="card-title">My Journey</h2>
              <div className="card-content">
                <p style={{marginBottom: '1.5rem'}}>
                  Hello! I'm Ojas Mishra, a B.Tech student in Computer Science (AI and Cloud Computing) 
                  at Integral University. With a strong foundation in Python, machine learning, and cloud 
                  technologies, I aspire to become an AI Engineer.
                </p>
                <p style={{marginBottom: '1.5rem'}}>
                  I've led student communities, participated in hackathons like Adobe Hackathon 2025 and 
                  SIH'24, and gained hands-on experience through internships. My passion lies in creating 
                  innovative solutions that bridge the gap between artificial intelligence and real-world applications.
                </p>
                <p>
                  Outside tech, I enjoy problem-solving and collaborating on creative projects. I believe 
                  in continuous learning and am always excited to take on new challenges that push the 
                  boundaries of what's possible with technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Snapshot */}
      <section className="section">
        <h2 className="section-title">Skills Snapshot</h2>
        <div className="card">
          <div className="skill-list" style={{justifyContent: 'center'}}>
            {skills.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Info */}
      <section className="section">
        <div className="grid grid-2">
          <div className="card">
            <h3 className="card-title">
              <i className="fas fa-target" style={{marginRight: '0.5rem', color: 'var(--primary-color)'}}></i>
              Career Goals
            </h3>
            <div className="card-content">
              <ul style={{listStyle: 'none', padding: 0}}>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-check-circle" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Become a leading AI Engineer
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-check-circle" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Contribute to open-source AI projects
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-check-circle" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Build scalable cloud solutions
                </li>
                <li style={{display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-check-circle" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Mentor upcoming developers
                </li>
              </ul>
            </div>
          </div>

          <div className="card">
            <h3 className="card-title">
              <i className="fas fa-heart" style={{marginRight: '0.5rem', color: 'var(--primary-color)'}}></i>
              Interests & Hobbies
            </h3>
            <div className="card-content">
              <ul style={{listStyle: 'none', padding: 0}}>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-code" style={{color: 'var(--accent-color)', marginRight: '0.5rem'}}></i>
                  Competitive Programming
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-lightbulb" style={{color: 'var(--accent-color)', marginRight: '0.5rem'}}></i>
                  Innovation & Problem Solving
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-users" style={{color: 'var(--accent-color)', marginRight: '0.5rem'}}></i>
                  Community Building
                </li>
                <li style={{display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-book" style={{color: 'var(--accent-color)', marginRight: '0.5rem'}}></i>
                  Tech Research & Learning
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Connect Section */}
      <section className="section text-center">
        <div className="card" style={{maxWidth: '500px', margin: '0 auto'}}>
          <h3 className="card-title">Let's Connect</h3>
          <p className="card-content" style={{marginBottom: '2rem'}}>
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology!
          </p>
          <div className="social-links">
            <a 
              href="https://linkedin.com/in/ojasmishra2406/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              title="LinkedIn"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a 
              href="https://github.com/ojasmishra2406" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              title="GitHub"
            >
              <i className="fab fa-github"></i>
            </a>
            <a 
              href="mailto:mishraojas2406@gmail.com"
              className="social-link"
              title="Email"
            >
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
