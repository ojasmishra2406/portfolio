import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "fas fa-code",
      skills: ["Python", "Java", "C", "C++", "JavaScript", "HTML/CSS"],
      color: "var(--primary-color)"
    },
    {
      title: "AI & Cloud Expertise",
      icon: "fas fa-brain",
      skills: [
        "Machine Learning", 
        "Deep Learning", 
        "AI Agents", 
        "Prompt Engineering", 
        "Google Cloud Computing Foundations"
      ],
      color: "var(--secondary-color)"
    },
    {
      title: "Web Development",
      icon: "fas fa-globe",
      skills: [
        "WordPress", 
        "React", 
        "Full Stack Development with PHP & MySQL"
      ],
      color: "var(--accent-color)"
    },
    {
      title: "Other Tools & Technologies",
      icon: "fas fa-tools",
      skills: [
        "Pandas", 
        "Scikit-learn", 
        "OCR for invoice processing",
        "Git & Version Control",
        "RESTful APIs"
      ],
      color: "#8b5cf6"
    }
  ];

  const proficiencyLevels = [
    { skill: "Python", level: 90, category: "Programming" },
    { skill: "Machine Learning", level: 85, category: "AI/ML" },
    { skill: "JavaScript", level: 80, category: "Web Dev" },
    { skill: "React", level: 75, category: "Frontend" },
    { skill: "Cloud Computing", level: 70, category: "Cloud" },
    { skill: "Deep Learning", level: 75, category: "AI/ML" }
  ];

  const ProgressBar = ({ skill, level, category }) => (
    <div className="progress-item" style={{marginBottom: '1.5rem'}}>
      <div style={{
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '0.5rem'
      }}>
        <span style={{fontWeight: '600', color: 'var(--text-primary)'}}>{skill}</span>
        <span style={{
          fontSize: '0.8rem', 
          color: 'var(--text-muted)',
          backgroundColor: 'var(--bg-tertiary)',
          padding: '0.2rem 0.5rem',
          borderRadius: '1rem'
        }}>
          {category}
        </span>
      </div>
      <div style={{
        width: '100%',
        height: '8px',
        backgroundColor: 'var(--bg-tertiary)',
        borderRadius: '4px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${level}%`,
          height: '100%',
          background: 'var(--gradient-primary)',
          borderRadius: '4px',
          transition: 'width 1s ease-in-out'
        }}></div>
      </div>
      <div style={{
        textAlign: 'right',
        fontSize: '0.8rem',
        color: 'var(--text-secondary)',
        marginTop: '0.25rem'
      }}>
        {level}%
      </div>
    </div>
  );

  return (
    <div className="page-container">
      <section className="section">
        <h1 className="section-title">Technical Skills</h1>
        <p className="section-subtitle">
          A comprehensive overview of my technical expertise across various domains of computer science and software development.
        </p>
      </section>

      {/* Skills Categories */}
      <section className="section">
        <div className="grid grid-2">
          {skillCategories.map((category, index) => (
            <div key={index} className="card">
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '50%',
                  background: category.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '1rem'
                }}>
                  <i className={category.icon} style={{color: 'white', fontSize: '1.2rem'}}></i>
                </div>
                <h3 className="card-title" style={{marginBottom: 0}}>{category.title}</h3>
              </div>
              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Proficiency Levels */}
      <section className="section">
        <h2 className="section-title">Proficiency Levels</h2>
        <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
          {proficiencyLevels.map((item, index) => (
            <ProgressBar 
              key={index} 
              skill={item.skill} 
              level={item.level} 
              category={item.category} 
            />
          ))}
        </div>
      </section>

      {/* Certifications Preview */}
      <section className="section">
        <h2 className="section-title">Key Certifications</h2>
        <div className="grid grid-2">
          <div className="card">
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <i className="fas fa-certificate" style={{
                color: 'var(--accent-color)',
                fontSize: '1.5rem',
                marginRight: '1rem'
              }}></i>
              <h3 className="card-title" style={{marginBottom: 0}}>IBM Build Your Own Chatbot</h3>
            </div>
            <p className="card-content">
              Comprehensive training in chatbot development using IBM Watson and natural language processing.
            </p>
          </div>

          <div className="card">
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <i className="fas fa-certificate" style={{
                color: 'var(--secondary-color)',
                fontSize: '1.5rem',
                marginRight: '1rem'
              }}></i>
              <h3 className="card-title" style={{marginBottom: 0}}>Google Cloud Computing Foundations</h3>
            </div>
            <p className="card-content">
              Foundational knowledge in cloud architecture, services, and deployment strategies on Google Cloud Platform.
            </p>
          </div>

          <div className="card">
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <i className="fas fa-certificate" style={{
                color: 'var(--primary-color)',
                fontSize: '1.5rem',
                marginRight: '1rem'
              }}></i>
              <h3 className="card-title" style={{marginBottom: 0}}>Machine Learning with Python</h3>
            </div>
            <p className="card-content">
              Hands-on experience with Python libraries for machine learning including scikit-learn and pandas.
            </p>
          </div>

          <div className="card">
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <i className="fas fa-certificate" style={{
                color: '#8b5cf6',
                fontSize: '1.5rem',
                marginRight: '1rem'
              }}></i>
              <h3 className="card-title" style={{marginBottom: 0}}>Statistics 101</h3>
            </div>
            <p className="card-content">
              Statistical analysis fundamentals essential for data science and machine learning applications.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Learning Journey */}
      <section className="section">
        <div className="card text-center" style={{maxWidth: '600px', margin: '0 auto'}}>
          <h3 className="card-title">Continuous Learning</h3>
          <p className="card-content" style={{marginBottom: '2rem'}}>
            I believe in staying updated with the latest technologies and continuously expanding my skill set. 
            Currently exploring advanced topics in generative AI and cloud-native architectures.
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            <div style={{textAlign: 'center'}}>
              <div style={{
                width: '4rem',
                height: '4rem',
                borderRadius: '50%',
                background: 'var(--gradient-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem',
                color: 'white',
                fontSize: '1.5rem'
              }}>
                <i className="fas fa-book-open"></i>
              </div>
              <span style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>Learning</span>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{
                width: '4rem',
                height: '4rem',
                borderRadius: '50%',
                background: 'var(--gradient-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem',
                color: 'white',
                fontSize: '1.5rem'
              }}>
                <i className="fas fa-code"></i>
              </div>
              <span style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>Practicing</span>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{
                width: '4rem',
                height: '4rem',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--accent-color), #fbbf24)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem',
                color: 'white',
                fontSize: '1.5rem'
              }}>
                <i className="fas fa-rocket"></i>
              </div>
              <span style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>Building</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skills;
