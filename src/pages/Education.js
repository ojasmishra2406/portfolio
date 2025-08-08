import React from 'react';

const Education = () => {
  const education = [
    {
      id: 1,
      degree: "B.Tech in Computer Science (AI and Cloud Computing)",
      institution: "Integral University",
      duration: "2023 – 2027",
      cgpa: "8.2",
      status: "Current",
      location: "Lucknow, India",
      description: "Specialized program focusing on artificial intelligence, machine learning, and cloud computing technologies with hands-on project experience.",
      subjects: [
        "Machine Learning & Deep Learning",
        "Cloud Computing & Architecture",
        "Data Structures & Algorithms",
        "Artificial Intelligence",
        "Software Engineering",
        "Database Management Systems",
        "Computer Networks",
        "Statistics & Probability"
      ],
      achievements: [
        "Maintaining 8.2 CGPA consistently",
        "Active member of tech communities",
        "Participated in multiple hackathons",
        "Led various technical workshops"
      ],
      icon: "fas fa-university",
      color: "var(--primary-color)"
    },
    {
      id: 2,
      degree: "Class XII (Senior Secondary)",
      institution: "Central Academy",
      duration: "2022 – 2023",
      percentage: "85%",
      status: "Completed",
      location: "Lucknow, India",
      board: "CBSE Board",
      description: "Science stream with focus on Mathematics, Physics, and Chemistry, building strong analytical and problem-solving foundations.",
      subjects: [
        "Mathematics",
        "Physics", 
        "Chemistry",
        "English",
        "Computer Science"
      ],
      achievements: [
        "Scored 85% in CBSE Board exams",
        "Strong performance in Mathematics and Computer Science",
        "Participated in science exhibitions",
        "Active in extracurricular activities"
      ],
      icon: "fas fa-school",
      color: "var(--secondary-color)"
    },
    {
      id: 3,
      degree: "Class X (Secondary)",
      institution: "City Montessori School",
      duration: "2020 – 2021",
      percentage: "90%",
      status: "Completed",
      location: "Lucknow, India",
      board: "ICSE Board",
      description: "Comprehensive secondary education with strong emphasis on analytical thinking and foundational knowledge across multiple disciplines.",
      subjects: [
        "Mathematics",
        "Science (Physics, Chemistry, Biology)",
        "English Language & Literature",
        "Hindi",
        "Social Studies",
        "Computer Applications"
      ],
      achievements: [
        "Achieved 90% in ICSE Board exams",
        "Consistent academic performance",
        "Participation in inter-school competitions",
        "Recognition for academic excellence"
      ],
      icon: "fas fa-graduation-cap",
      color: "var(--accent-color)"
    }
  ];

  const certifications = [
    {
      id: 1,
      name: "IBM Build Your Own Chatbot",
      issuer: "IBM",
      date: "2024",
      type: "Professional",
      description: "Comprehensive training in chatbot development using IBM Watson and natural language processing technologies.",
      skills: ["Natural Language Processing", "IBM Watson", "Chatbot Development", "AI Conversational Interfaces"],
      icon: "fab fa-ibm",
      color: "var(--primary-color)"
    },
    {
      id: 2,
      name: "Machine Learning with Python",
      issuer: "Various Platforms",
      date: "2024",
      type: "Technical",
      description: "Hands-on experience with Python libraries for machine learning including scikit-learn, pandas, and data visualization.",
      skills: ["Python Programming", "Scikit-learn", "Pandas", "Data Analysis", "Model Development"],
      icon: "fab fa-python",
      color: "var(--secondary-color)"
    },
    {
      id: 3,
      name: "Google Cloud Computing Foundations",
      issuer: "Google Cloud",
      date: "2024",
      type: "Cloud",
      description: "Foundational knowledge in cloud architecture, services, and deployment strategies on Google Cloud Platform.",
      skills: ["Google Cloud Platform", "Cloud Architecture", "Cloud Services", "Deployment Strategies"],
      icon: "fab fa-google",
      color: "var(--accent-color)"
    },
    {
      id: 4,
      name: "Statistics 101",
      issuer: "Online Learning Platform",
      date: "2024",
      type: "Academic",
      description: "Statistical analysis fundamentals essential for data science and machine learning applications.",
      skills: ["Statistical Analysis", "Data Science", "Probability", "Hypothesis Testing"],
      icon: "fas fa-chart-bar",
      color: "#8b5cf6"
    }
  ];

  const EducationCard = ({ edu }) => (
    <div className="card" style={{marginBottom: '2rem', borderLeft: `4px solid ${edu.color}`}}>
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
              width: '3.5rem',
              height: '3.5rem',
              borderRadius: '50%',
              background: edu.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '1rem',
              color: 'white'
            }}>
              <i className={edu.icon} style={{fontSize: '1.3rem'}}></i>
            </div>
            <div>
              <h3 className="card-title" style={{marginBottom: '0.25rem'}}>
                {edu.degree}
              </h3>
              <p style={{
                color: 'var(--primary-color)',
                fontWeight: '600',
                fontSize: '1.1rem',
                margin: 0
              }}>
                {edu.institution}
              </p>
              {edu.board && (
                <p style={{
                  color: 'var(--text-muted)',
                  fontSize: '0.9rem',
                  margin: 0
                }}>
                  {edu.board}
                </p>
              )}
            </div>
          </div>
        </div>
        <div style={{textAlign: 'right'}}>
          <span style={{
            background: edu.status === 'Current' ? 'var(--secondary-color)' : 'var(--bg-tertiary)',
            color: edu.status === 'Current' ? 'white' : 'var(--text-primary)',
            padding: '0.25rem 0.75rem',
            borderRadius: '1rem',
            fontSize: '0.8rem',
            fontWeight: '600',
            display: 'inline-block',
            marginBottom: '0.5rem'
          }}>
            {edu.status}
          </span>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            margin: 0
          }}>
            {edu.duration}
          </p>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '0.8rem',
            margin: 0
          }}>
            {edu.location}
          </p>
          {edu.cgpa && (
            <p style={{
              color: 'var(--primary-color)',
              fontSize: '1.1rem',
              fontWeight: '600',
              margin: '0.5rem 0 0 0'
            }}>
              CGPA: {edu.cgpa}
            </p>
          )}
          {edu.percentage && (
            <p style={{
              color: 'var(--primary-color)',
              fontSize: '1.1rem',
              fontWeight: '600',
              margin: '0.5rem 0 0 0'
            }}>
              {edu.percentage}
            </p>
          )}
        </div>
      </div>

      <p className="card-content" style={{marginBottom: '1.5rem'}}>
        {edu.description}
      </p>

      <div className="grid grid-2" style={{gap: '1.5rem'}}>
        <div>
          <h4 style={{
            fontSize: '1rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: 'var(--text-primary)'
          }}>
            Key Subjects:
          </h4>
          <ul style={{
            listStyle: 'none',
            padding: 0,
            display: 'grid',
            gap: '0.5rem'
          }}>
            {edu.subjects.map((subject, index) => (
              <li key={index} style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: '0.9rem',
                color: 'var(--text-secondary)'
              }}>
                <i className="fas fa-book" style={{
                  color: edu.color,
                  marginRight: '0.75rem',
                  fontSize: '0.8rem'
                }}></i>
                {subject}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{
            fontSize: '1rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: 'var(--text-primary)'
          }}>
            Achievements:
          </h4>
          <ul style={{
            listStyle: 'none',
            padding: 0,
            display: 'grid',
            gap: '0.5rem'
          }}>
            {edu.achievements.map((achievement, index) => (
              <li key={index} style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: '0.9rem',
                color: 'var(--text-secondary)'
              }}>
                <i className="fas fa-trophy" style={{
                  color: 'var(--accent-color)',
                  marginRight: '0.75rem',
                  fontSize: '0.8rem'
                }}></i>
                {achievement}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  const CertificationCard = ({ cert }) => (
    <div className="card">
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginBottom: '1rem'
      }}>
        <div style={{
          width: '3rem',
          height: '3rem',
          borderRadius: '50%',
          background: cert.color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: '1rem',
          color: 'white'
        }}>
          <i className={cert.icon}></i>
        </div>
        <div style={{flex: 1}}>
          <h3 className="card-title" style={{marginBottom: '0.25rem'}}>
            {cert.name}
          </h3>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            margin: 0
          }}>
            {cert.issuer} • {cert.date}
          </p>
        </div>
        <span style={{
          background: 'var(--bg-tertiary)',
          color: 'var(--text-primary)',
          padding: '0.25rem 0.75rem',
          borderRadius: '1rem',
          fontSize: '0.8rem',
          fontWeight: '600'
        }}>
          {cert.type}
        </span>
      </div>

      <p className="card-content" style={{marginBottom: '1.5rem'}}>
        {cert.description}
      </p>

      <div>
        <h4 style={{
          fontSize: '0.9rem',
          fontWeight: '600',
          marginBottom: '0.75rem',
          color: 'var(--text-primary)'
        }}>
          Skills Covered:
        </h4>
        <div className="skill-list">
          {cert.skills.map((skill, index) => (
            <span key={index} className="skill-tag" style={{fontSize: '0.8rem'}}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="page-container">
      <section className="section">
        <h1 className="section-title">Education & Certifications</h1>
        <p className="section-subtitle">
          My academic journey and professional certifications that have shaped my expertise 
          in computer science, AI, and cloud computing.
        </p>
      </section>

      {/* Education Section */}
      <section className="section">
        <h2 className="section-title">Academic Background</h2>
        <div style={{maxWidth: '900px', margin: '0 auto'}}>
          {education.map(edu => (
            <EducationCard key={edu.id} edu={edu} />
          ))}
        </div>
      </section>

      {/* Academic Stats */}
      <section className="section">
        <div className="grid grid-3">
          <div className="card text-center">
            <div style={{
              width: '4rem',
              height: '4rem',
              borderRadius: '50%',
              background: 'var(--gradient-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              color: 'white',
              fontSize: '1.5rem'
            }}>
              <i className="fas fa-trophy"></i>
            </div>
            <h3 className="card-title">8.2 CGPA</h3>
            <p className="card-content">Current Academic Performance</p>
          </div>

          <div className="card text-center">
            <div style={{
              width: '4rem',
              height: '4rem',
              borderRadius: '50%',
              background: 'var(--gradient-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              color: 'white',
              fontSize: '1.5rem'
            }}>
              <i className="fas fa-calendar-alt"></i>
            </div>
            <h3 className="card-title">2027</h3>
            <p className="card-content">Expected Graduation</p>
          </div>

          <div className="card text-center">
            <div style={{
              width: '4rem',
              height: '4rem',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent-color), #fbbf24)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              color: 'white',
              fontSize: '1.5rem'
            }}>
              <i className="fas fa-certificate"></i>
            </div>
            <h3 className="card-title">4+</h3>
            <p className="card-content">Professional Certifications</p>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="section">
        <h2 className="section-title">Professional Certifications</h2>
        <div className="grid grid-2">
          {certifications.map(cert => (
            <CertificationCard key={cert.id} cert={cert} />
          ))}
        </div>
      </section>

      {/* Future Learning Goals */}
      <section className="section">
        <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
          <h2 className="card-title text-center">Continuous Learning Goals</h2>
          <p className="card-content text-center" style={{marginBottom: '2rem'}}>
            I believe in lifelong learning and am constantly working towards expanding my knowledge 
            and skills in emerging technologies.
          </p>
          
          <div className="grid grid-2">
            <div>
              <h4 style={{
                fontSize: '1.1rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--primary-color)'
              }}>
                <i className="fas fa-target" style={{marginRight: '0.5rem'}}></i>
                Next Certifications:
              </h4>
              <ul style={{
                listStyle: 'none',
                padding: 0
              }}>
                <li style={{
                  marginBottom: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-arrow-right" style={{
                    color: 'var(--secondary-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  AWS Solutions Architect
                </li>
                <li style={{
                  marginBottom: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-arrow-right" style={{
                    color: 'var(--secondary-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  TensorFlow Developer Certificate
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-arrow-right" style={{
                    color: 'var(--secondary-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  Advanced React Development
                </li>
              </ul>
            </div>

            <div>
              <h4 style={{
                fontSize: '1.1rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--primary-color)'
              }}>
                <i className="fas fa-lightbulb" style={{marginRight: '0.5rem'}}></i>
                Learning Areas:
              </h4>
              <ul style={{
                listStyle: 'none',
                padding: 0
              }}>
                <li style={{
                  marginBottom: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-check" style={{
                    color: 'var(--accent-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  Generative AI & LLMs
                </li>
                <li style={{
                  marginBottom: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-check" style={{
                    color: 'var(--accent-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  Kubernetes & DevOps
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-check" style={{
                    color: 'var(--accent-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  Advanced System Design
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Education;
