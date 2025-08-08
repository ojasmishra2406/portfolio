import React from 'react';

const Achievements = () => {
  const achievements = [
    {
      id: 1,
      title: "Vice President – GeekRoom Integral Chapter",
      category: "Leadership",
      description: "Founded Lucknow's first Student Web Community, organizing workshops and tech events to build a thriving developer ecosystem.",
      details: [
        "Founded Lucknow's first Student Web Community",
        "Organized workshops for 100+ students",
        "Built active tech community with regular meetups",
        "Coordinated with industry professionals for mentorship",
        "Managed team of 15+ core members"
      ],
      impact: "100+ Students Impacted",
      date: "2024 - Present",
      icon: "fas fa-users",
      color: "var(--primary-color)",
      type: "ongoing"
    },
    {
      id: 2,
      title: "Design Team Coordinator – Editorial Committee",
      category: "Leadership",
      description: "Led the design team at Integral University's Editorial Committee, managing creative projects and ensuring timely delivery of design assets.",
      details: [
        "Managed design team for university publications",
        "Coordinated design projects and events",
        "Ensured timely delivery of all creative assets",
        "Collaborated with editorial team for cohesive branding",
        "Mentored junior designers in best practices"
      ],
      impact: "Enhanced University Publications",
      date: "2024",
      icon: "fas fa-palette",
      color: "var(--secondary-color)",
      type: "completed"
    }
  ];

  const hackathons = [
    {
      id: 1,
      name: "Adobe Hackathon 2025",
      status: "Participated",
      description: "Developed innovative solutions using Adobe's creative technologies and AI tools.",
      category: "National",
      color: "var(--primary-color)"
    },
    {
      id: 2,
      name: "Walmart Hackathon",
      status: "Participated", 
      description: "Built e-commerce and retail technology solutions for improved customer experience.",
      category: "Corporate",
      color: "var(--secondary-color)"
    },
    {
      id: 3,
      name: "Sparkathon",
      status: "Participated",
      description: "Created innovative tech solutions addressing real-world problems.",
      category: "Inter-College",
      color: "var(--accent-color)"
    },
    {
      id: 4,
      name: "GDSC Solution Challenge 2025",
      status: "Participated",
      description: "Developed solutions using Google technologies to solve UN Sustainable Development Goals.",
      category: "International",
      color: "#8b5cf6"
    },
    {
      id: 5,
      name: "Smart India Hackathon (SIH'24)",
      status: "Participated",
      description: "National-level hackathon focused on innovative solutions for government and industry challenges.",
      category: "National",
      color: "#f59e0b"
    },
    {
      id: 6,
      name: "Google Summer of Code (GSOC'25)",
      status: "Applied",
      description: "Applied for contributing to open-source projects under Google's mentorship program.",
      category: "International",
      color: "#10b981"
    },
    {
      id: 7,
      name: "IdeaThon SRMCEM",
      status: "Participated",
      description: "Innovation-focused competition for developing breakthrough ideas and solutions.",
      category: "Inter-College",
      color: "#ef4444"
    }
  ];

  const recognitions = [
    {
      id: 1,
      title: "Academic Excellence",
      description: "Maintaining 8.2 CGPA throughout the academic journey",
      icon: "fas fa-star",
      color: "var(--primary-color)"
    },
    {
      id: 2,
      title: "Community Builder",
      description: "Successfully built and led tech communities with 100+ active members",
      icon: "fas fa-handshake",
      color: "var(--secondary-color)"
    },
    {
      id: 3,
      title: "Innovation Leader",
      description: "Participated in 7+ hackathons showcasing innovative problem-solving skills",
      icon: "fas fa-lightbulb",
      color: "var(--accent-color)"
    },
    {
      id: 4,
      title: "Technical Expertise",
      description: "Multiple certifications in AI, ML, and Cloud Computing",
      icon: "fas fa-cogs",
      color: "#8b5cf6"
    }
  ];

  const LeadershipCard = ({ achievement }) => (
    <div className="card" style={{borderLeft: `4px solid ${achievement.color}`, height: '100%'}}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginBottom: '1rem'
      }}>
        <div style={{
          width: '3.5rem',
          height: '3.5rem',
          borderRadius: '50%',
          background: achievement.color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: '1rem',
          color: 'white'
        }}>
          <i className={achievement.icon} style={{fontSize: '1.3rem'}}></i>
        </div>
        <div style={{flex: 1}}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}>
            <div>
              <h3 className="card-title" style={{marginBottom: '0.25rem'}}>
                {achievement.title}
              </h3>
              <span style={{
                background: achievement.type === 'ongoing' ? 'var(--secondary-color)' : 'var(--bg-tertiary)',
                color: achievement.type === 'ongoing' ? 'white' : 'var(--text-primary)',
                padding: '0.25rem 0.75rem',
                borderRadius: '1rem',
                fontSize: '0.8rem',
                fontWeight: '600'
              }}>
                {achievement.category}
              </span>
            </div>
            <span style={{
              color: 'var(--text-muted)',
              fontSize: '0.9rem'
            }}>
              {achievement.date}
            </span>
          </div>
        </div>
      </div>

      <p className="card-content" style={{marginBottom: '1.5rem'}}>
        {achievement.description}
      </p>

      <div style={{marginBottom: '1.5rem'}}>
        <h4 style={{
          fontSize: '1rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: 'var(--text-primary)'
        }}>
          Key Contributions:
        </h4>
        <ul style={{
          listStyle: 'none',
          padding: 0,
          display: 'grid',
          gap: '0.75rem'
        }}>
          {achievement.details.map((detail, index) => (
            <li key={index} style={{
              display: 'flex',
              alignItems: 'flex-start',
              fontSize: '0.95rem',
              color: 'var(--text-secondary)'
            }}>
              <i className="fas fa-check-circle" style={{
                color: achievement.color,
                marginRight: '0.75rem',
                marginTop: '0.1rem',
                fontSize: '0.9rem'
              }}></i>
              {detail}
            </li>
          ))}
        </ul>
      </div>

      <div style={{
        padding: '1rem',
        backgroundColor: 'var(--bg-tertiary)',
        borderRadius: '0.5rem',
        borderLeft: `4px solid ${achievement.color}`
      }}>
        <p style={{
          fontSize: '0.9rem',
          fontWeight: '600',
          margin: 0,
          color: 'var(--text-primary)',
          textAlign: 'center'
        }}>
          <i className="fas fa-chart-line" style={{marginRight: '0.5rem', color: achievement.color}}></i>
          {achievement.impact}
        </p>
      </div>
    </div>
  );

  const HackathonCard = ({ hackathon }) => (
    <div className="card">
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem'
      }}>
        <h3 className="card-title" style={{marginBottom: 0, flex: 1}}>
          {hackathon.name}
        </h3>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem'}}>
          <span style={{
            background: hackathon.status === 'Applied' ? 'var(--accent-color)' : 'var(--secondary-color)',
            color: 'white',
            padding: '0.25rem 0.75rem',
            borderRadius: '1rem',
            fontSize: '0.8rem',
            fontWeight: '600'
          }}>
            {hackathon.status}
          </span>
          <span style={{
            background: 'var(--bg-tertiary)',
            color: 'var(--text-primary)',
            padding: '0.25rem 0.75rem',
            borderRadius: '1rem',
            fontSize: '0.7rem',
            fontWeight: '500'
          }}>
            {hackathon.category}
          </span>
        </div>
      </div>
      <p className="card-content">
        {hackathon.description}
      </p>
    </div>
  );

  return (
    <div className="page-container">
      <section className="section">
        <h1 className="section-title">Achievements & Leadership</h1>
        <p className="section-subtitle">
          A showcase of my leadership roles, community contributions, and competitive programming achievements 
          that demonstrate my commitment to excellence and innovation.
        </p>
      </section>

      {/* Key Recognitions */}
      <section className="section">
        <h2 className="section-title">Key Recognitions</h2>
        <div className="grid grid-4">
          {recognitions.map(recognition => (
            <div key={recognition.id} className="card text-center">
              <div style={{
                width: '4rem',
                height: '4rem',
                borderRadius: '50%',
                background: recognition.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                color: 'white',
                fontSize: '1.5rem'
              }}>
                <i className={recognition.icon}></i>
              </div>
              <h3 className="card-title">{recognition.title}</h3>
              <p className="card-content">{recognition.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Roles */}
      <section className="section">
        <h2 className="section-title">Leadership Roles</h2>
        <div className="grid grid-2" style={{alignItems: 'stretch'}}>
          {achievements.map(achievement => (
            <LeadershipCard key={achievement.id} achievement={achievement} />
          ))}
        </div>
      </section>

      {/* Community Impact */}
      <section className="section">
        <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
          <h2 className="card-title text-center">Community Impact</h2>
          <p className="card-content text-center" style={{marginBottom: '2rem'}}>
            Through my leadership roles and community initiatives, I've been able to make a meaningful 
            impact on the tech ecosystem in Lucknow and beyond.
          </p>
          
          <div className="grid grid-3">
            <div style={{textAlign: 'center'}}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                color: 'var(--primary-color)',
                marginBottom: '0.5rem'
              }}>
                100+
              </div>
              <p style={{color: 'var(--text-secondary)', margin: 0}}>Students Mentored</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                color: 'var(--secondary-color)',
                marginBottom: '0.5rem'
              }}>
                15+
              </div>
              <p style={{color: 'var(--text-secondary)', margin: 0}}>Workshops Organized</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                color: 'var(--accent-color)',
                marginBottom: '0.5rem'
              }}>
                1st
              </div>
              <p style={{color: 'var(--text-secondary)', margin: 0}}>Student Web Community</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hackathons & Competitions */}
      <section className="section">
        <h2 className="section-title">Hackathons & Competitions</h2>
        <div className="grid grid-2">
          {hackathons.map(hackathon => (
            <HackathonCard key={hackathon.id} hackathon={hackathon} />
          ))}
        </div>
      </section>

      {/* Skills Developed */}
      <section className="section">
        <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
          <h2 className="card-title text-center">Skills Developed Through Leadership</h2>
          <p className="card-content text-center" style={{marginBottom: '2rem'}}>
            My leadership experiences have helped me develop essential soft skills alongside technical expertise.
          </p>
          
          <div className="grid grid-2">
            <div>
              <h4 style={{
                fontSize: '1.1rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--primary-color)'
              }}>
                <i className="fas fa-users" style={{marginRight: '0.5rem'}}></i>
                Leadership Skills:
              </h4>
              <ul style={{
                listStyle: 'none',
                padding: 0
              }}>
                <li style={{
                  marginBottom: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-check" style={{
                    color: 'var(--secondary-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  Team Management & Coordination
                </li>
                <li style={{
                  marginBottom: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-check" style={{
                    color: 'var(--secondary-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  Event Planning & Execution
                </li>
                <li style={{
                  marginBottom: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-check" style={{
                    color: 'var(--secondary-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  Community Building
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-check" style={{
                    color: 'var(--secondary-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  Strategic Planning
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
                <i className="fas fa-comments" style={{marginRight: '0.5rem'}}></i>
                Communication Skills:
              </h4>
              <ul style={{
                listStyle: 'none',
                padding: 0
              }}>
                <li style={{
                  marginBottom: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-check" style={{
                    color: 'var(--accent-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  Public Speaking & Presentations
                </li>
                <li style={{
                  marginBottom: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-check" style={{
                    color: 'var(--accent-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  Cross-functional Collaboration
                </li>
                <li style={{
                  marginBottom: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <i className="fas fa-check" style={{
                    color: 'var(--accent-color)',
                    marginRight: '0.75rem',
                    fontSize: '0.8rem'
                  }}></i>
                  Mentoring & Teaching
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
                  Stakeholder Management
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="section">
        <div className="card text-center" style={{maxWidth: '600px', margin: '0 auto'}}>
          <h3 className="card-title">Future Leadership Goals</h3>
          <p className="card-content" style={{marginBottom: '2rem'}}>
            I'm committed to continuing my leadership journey and making an even greater impact 
            in the tech community and beyond.
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap'
          }}>
            <span className="skill-tag">Scale GeekRoom Community</span>
            <span className="skill-tag">Industry Partnerships</span>
            <span className="skill-tag">Open Source Contributions</span>
            <span className="skill-tag">Mentorship Programs</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Achievements;
