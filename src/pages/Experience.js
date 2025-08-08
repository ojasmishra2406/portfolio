import React from 'react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "WordPress Multimedia & Video Editing Intern",
      company: "RSdigital",
      duration: "May 2025 – Present",
      type: "Current",
      location: "Remote",
      description: "Focused on multimedia integration and video editing for WordPress websites, enhancing user engagement through creative content solutions.",
      achievements: [
        "Edited videos and integrated multimedia content into WordPress sites using HTML, CSS, JavaScript, and plugins",
        "Boosted site interaction and audience engagement through strategic multimedia placement",
        "Optimized video content for web performance and cross-platform compatibility",
        "Collaborated with design team to create cohesive visual experiences"
      ],
      technologies: ["WordPress", "HTML/CSS", "JavaScript", "Video Editing", "Multimedia"],
      icon: "fas fa-video",
      color: "var(--primary-color)"
    },
    {
      id: 2,
      role: "Summer Analytics Intern",
      company: "Consulting & Analytics Club, IIT Guwahati",
      duration: "July 2025",
      type: "Completed",
      location: "Remote",
      description: "Intensive analytics program focusing on data science, machine learning, and statistical analysis with real-world business applications.",
      achievements: [
        "Analyzed complex datasets using Python, pandas, and scikit-learn libraries",
        "Built predictive models achieving 85%+ accuracy across multiple use cases",
        "Improved business outcomes by 15% through data-driven insights and recommendations",
        "Presented findings to industry mentors and received recognition for analytical approach"
      ],
      technologies: ["Python", "Pandas", "Scikit-learn", "Data Analysis", "Machine Learning"],
      icon: "fas fa-chart-line",
      color: "var(--secondary-color)"
    },
    {
      id: 3,
      role: "Web Development Intern",
      company: "TranceX Media",
      duration: "May – July 2025",
      type: "Completed",
      location: "Remote",
      description: "Full-stack web development role focusing on WordPress customization, performance optimization, and responsive design implementation.",
      achievements: [
        "Customized responsive WordPress sites to meet specific client requirements",
        "Optimized website performance resulting in improved loading speeds and user experience",
        "Ensured consistent branding across multiple client websites and platforms",
        "Implemented modern web development practices and best coding standards"
      ],
      technologies: ["WordPress", "PHP", "MySQL", "Responsive Design", "Performance Optimization"],
      icon: "fas fa-globe",
      color: "var(--accent-color)"
    }
  ];

  const skills = [
    "Full-Stack Development",
    "Data Analysis & Visualization", 
    "Machine Learning Implementation",
    "WordPress Customization",
    "Video Editing & Multimedia",
    "Performance Optimization",
    "Team Collaboration",
    "Client Communication"
  ];

  const ExperienceCard = ({ experience }) => (
    <div className="card" style={{marginBottom: '2rem', borderLeft: `4px solid ${experience.color}`}}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{flex: 1}}>
          <div style={{display: 'flex', alignItems: 'center', marginBottom: '0.5rem'}}>
            <div style={{
              width: '3rem',
              height: '3rem',
              borderRadius: '50%',
              background: experience.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '1rem',
              color: 'white'
            }}>
              <i className={experience.icon}></i>
            </div>
            <div>
              <h3 className="card-title" style={{marginBottom: '0.25rem'}}>
                {experience.role}
              </h3>
              <p style={{
                color: 'var(--primary-color)',
                fontWeight: '600',
                fontSize: '1.1rem',
                margin: 0
              }}>
                {experience.company}
              </p>
            </div>
          </div>
        </div>
        <div style={{textAlign: 'right'}}>
          <span style={{
            background: experience.type === 'Current' ? 'var(--secondary-color)' : 'var(--bg-tertiary)',
            color: experience.type === 'Current' ? 'white' : 'var(--text-primary)',
            padding: '0.25rem 0.75rem',
            borderRadius: '1rem',
            fontSize: '0.8rem',
            fontWeight: '600',
            display: 'inline-block',
            marginBottom: '0.5rem'
          }}>
            {experience.type}
          </span>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            margin: 0
          }}>
            {experience.duration}
          </p>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '0.8rem',
            margin: 0
          }}>
            {experience.location}
          </p>
        </div>
      </div>

      <p className="card-content" style={{marginBottom: '1.5rem'}}>
        {experience.description}
      </p>

      <div style={{marginBottom: '1.5rem'}}>
        <h4 style={{
          fontSize: '1rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: 'var(--text-primary)'
        }}>
          Key Achievements:
        </h4>
        <ul style={{
          listStyle: 'none',
          padding: 0,
          display: 'grid',
          gap: '0.75rem'
        }}>
          {experience.achievements.map((achievement, index) => (
            <li key={index} style={{
              display: 'flex',
              alignItems: 'flex-start',
              fontSize: '0.95rem',
              color: 'var(--text-secondary)'
            }}>
              <i className="fas fa-check-circle" style={{
                color: experience.color,
                marginRight: '0.75rem',
                marginTop: '0.1rem',
                fontSize: '0.9rem'
              }}></i>
              {achievement}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 style={{
          fontSize: '0.9rem',
          fontWeight: '600',
          marginBottom: '0.75rem',
          color: 'var(--text-primary)'
        }}>
          Technologies Used:
        </h4>
        <div className="skill-list">
          {experience.technologies.map((tech, index) => (
            <span key={index} className="skill-tag" style={{fontSize: '0.8rem'}}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="page-container">
      <section className="section">
        <h1 className="section-title">Professional Experience</h1>
        <p className="section-subtitle">
          My journey through various internships and professional roles, gaining hands-on experience 
          in web development, data analytics, and multimedia content creation.
        </p>
      </section>

      {/* Experience Timeline */}
      <section className="section">
        <div style={{maxWidth: '900px', margin: '0 auto'}}>
          {experiences.map(experience => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </section>

      {/* Skills Gained */}
      <section className="section">
        <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
          <h2 className="card-title text-center">Skills Gained Through Experience</h2>
          <p className="card-content text-center" style={{marginBottom: '2rem'}}>
            Through my internships and professional experiences, I've developed a diverse skill set 
            that spans technical expertise and soft skills essential for collaborative development environments.
          </p>
          <div className="skill-list" style={{justifyContent: 'center'}}>
            {skills.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="section">
        <div className="grid grid-2">
          <div className="card">
            <h3 className="card-title">
              <i className="fas fa-target" style={{marginRight: '0.5rem', color: 'var(--primary-color)'}}></i>
              Next Steps
            </h3>
            <div className="card-content">
              <ul style={{listStyle: 'none', padding: 0}}>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-arrow-right" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Seeking full-time AI Engineer opportunities
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-arrow-right" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Contributing to open-source AI projects
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-arrow-right" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Pursuing advanced certifications
                </li>
                <li style={{display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-arrow-right" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Building innovative AI solutions
                </li>
              </ul>
            </div>
          </div>

          <div className="card">
            <h3 className="card-title">
              <i className="fas fa-lightbulb" style={{marginRight: '0.5rem', color: 'var(--accent-color)'}}></i>
              Key Learnings
            </h3>
            <div className="card-content">
              <ul style={{listStyle: 'none', padding: 0}}>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-check" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Importance of data-driven decision making
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-check" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Value of user-centered design
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-check" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Effective team collaboration techniques
                </li>
                <li style={{display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-check" style={{color: 'var(--secondary-color)', marginRight: '0.5rem'}}></i>
                  Continuous learning mindset
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section">
        <div className="card text-center" style={{maxWidth: '600px', margin: '0 auto'}}>
          <h3 className="card-title">Interested in Working Together?</h3>
          <p className="card-content" style={{marginBottom: '2rem'}}>
            I'm always open to discussing new opportunities, internships, or collaborative projects. 
            Let's connect and explore how we can work together!
          </p>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap'}}>
            <a href="/contact" className="btn btn-primary">
              <i className="fas fa-envelope"></i>
              Get In Touch
            </a>
            <a 
              href="https://linkedin.com/in/ojasmishra2406/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <i className="fab fa-linkedin-in"></i>
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Experience;
