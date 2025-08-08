import React, { useState } from 'react';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Customer Support Agent",
      description: "An AI-powered agent that resolves queries, automates ticket creation, and integrates with CRM platforms. Built with Python and machine learning for end-to-end support.",
      tech: ["Python", "Machine Learning", "NLP", "API Integration"],
      category: "ai",
      image: "project1.jpg",
      githubLink: "#",
      demoLink: "#",
      features: [
        "Automated query resolution",
        "CRM platform integration", 
        "Ticket creation and management",
        "Natural language processing"
      ],
      impact: "Reduced response time by 60% and improved customer satisfaction"
    },
    {
      id: 2,
      title: "Invoice Processing Agent",
      description: "Extracts and classifies invoice data using OCR and AI, automating accounts payable tasks with high accuracy.",
      tech: ["Python", "OCR", "AI Models", "Data Processing"],
      category: "ai",
      image: "project2.jpg",
      githubLink: "#",
      demoLink: "#",
      features: [
        "OCR-based data extraction",
        "AI-powered classification",
        "Automated workflow integration",
        "High accuracy processing"
      ],
      impact: "Streamlined financial workflows and reduced manual processing time by 80%"
    },
    {
      id: 3,
      title: "Predictive Analytics Dashboard",
      description: "Built during analytics internship - a comprehensive dashboard for data visualization and predictive modeling with 85%+ accuracy.",
      tech: ["Python", "Pandas", "Scikit-learn", "Data Visualization"],
      category: "analytics",
      image: "project3.jpg",
      githubLink: "#",
      demoLink: "#",
      features: [
        "Interactive data visualization",
        "Predictive modeling",
        "Real-time analytics",
        "Custom reporting"
      ],
      impact: "Improved decision-making outcomes by 15% through accurate predictions"
    },
    {
      id: 4,
      title: "Responsive WordPress Sites",
      description: "Collection of custom WordPress websites with optimized performance, multimedia integration, and responsive design.",
      tech: ["WordPress", "PHP", "MySQL", "JavaScript", "CSS"],
      category: "web",
      image: "project4.jpg",
      githubLink: "#",
      demoLink: "#",
      features: [
        "Custom theme development",
        "Performance optimization",
        "Multimedia integration",
        "Responsive design"
      ],
      impact: "Boosted site interaction and audience engagement significantly"
    },
    {
      id: 5,
      title: "Hackathon Project - Smart Campus",
      description: "Developed during Adobe Hackathon 2025 - an AI-powered campus management system with IoT integration.",
      tech: ["React", "Node.js", "IoT", "AI/ML"],
      category: "hackathon",
      image: "project5.jpg",
      githubLink: "#",
      demoLink: "#",
      features: [
        "IoT sensor integration",
        "Real-time monitoring",
        "AI-powered insights",
        "Mobile-responsive interface"
      ],
      impact: "Presented to industry experts and received positive feedback"
    },
    {
      id: 6,
      title: "GeekRoom Community Platform",
      description: "Founded and developed platform for Lucknow's first Student Web Community, facilitating workshops and tech events.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      category: "web",
      image: "project6.jpg",
      githubLink: "#",
      demoLink: "#",
      features: [
        "Event management system",
        "Community networking",
        "Workshop registration",
        "Resource sharing"
      ],
      impact: "Organized workshops for 100+ students and built active tech community"
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects', icon: 'fas fa-th' },
    { id: 'ai', label: 'AI/ML', icon: 'fas fa-brain' },
    { id: 'web', label: 'Web Dev', icon: 'fas fa-globe' },
    { id: 'analytics', label: 'Analytics', icon: 'fas fa-chart-line' },
    { id: 'hackathon', label: 'Hackathons', icon: 'fas fa-trophy' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const ProjectCard = ({ project }) => (
    <div className="card project-card" style={{height: '100%'}}>
      {/* Project Image Placeholder */}
      <div style={{
        width: '100%',
        height: '200px',
        backgroundColor: 'var(--bg-tertiary)',
        borderRadius: '0.5rem',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--gradient-primary)',
        color: 'white'
      }}>
        <i className="fas fa-image" style={{fontSize: '3rem', opacity: 0.7}}></i>
      </div>

      <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-content" style={{marginBottom: '1.5rem', flex: 1}}>
          {project.description}
        </p>

        {/* Tech Stack */}
        <div style={{marginBottom: '1.5rem'}}>
          <h4 style={{
            fontSize: '0.9rem',
            fontWeight: '600',
            marginBottom: '0.5rem',
            color: 'var(--text-primary)'
          }}>
            Technologies:
          </h4>
          <div className="skill-list">
            {project.tech.map((tech, index) => (
              <span key={index} className="skill-tag" style={{fontSize: '0.8rem'}}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div style={{marginBottom: '1.5rem'}}>
          <h4 style={{
            fontSize: '0.9rem',
            fontWeight: '600',
            marginBottom: '0.5rem',
            color: 'var(--text-primary)'
          }}>
            Key Features:
          </h4>
          <ul style={{
            listStyle: 'none',
            padding: 0,
            fontSize: '0.9rem',
            color: 'var(--text-secondary)'
          }}>
            {project.features.map((feature, index) => (
              <li key={index} style={{
                marginBottom: '0.25rem',
                display: 'flex',
                alignItems: 'center'
              }}>
                <i className="fas fa-check" style={{
                  color: 'var(--secondary-color)',
                  marginRight: '0.5rem',
                  fontSize: '0.8rem'
                }}></i>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Impact */}
        {project.impact && (
          <div style={{
            padding: '1rem',
            backgroundColor: 'var(--bg-tertiary)',
            borderRadius: '0.5rem',
            marginBottom: '1.5rem',
            borderLeft: '4px solid var(--secondary-color)'
          }}>
            <p style={{
              fontSize: '0.9rem',
              fontWeight: '500',
              margin: 0,
              color: 'var(--text-primary)'
            }}>
              <i className="fas fa-chart-line" style={{marginRight: '0.5rem', color: 'var(--secondary-color)'}}></i>
              {project.impact}
            </p>
          </div>
        )}

        {/* Project Links */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center'
        }}>
          <a 
            href={project.githubLink}
            className="btn btn-secondary"
            style={{padding: '0.5rem 1rem', fontSize: '0.9rem'}}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-github"></i>
            Code
          </a>
          <a 
            href={project.demoLink}
            className="btn btn-primary"
            style={{padding: '0.5rem 1rem', fontSize: '0.9rem'}}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fas fa-external-link-alt"></i>
            Demo
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page-container">
      <section className="section">
        <h1 className="section-title">My Projects</h1>
        <p className="section-subtitle">
          A showcase of my technical projects spanning AI/ML, web development, and innovative solutions 
          built during hackathons and internships.
        </p>
      </section>

      {/* Filter Buttons */}
      <section className="section">
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '3rem'
        }}>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`btn ${filter === category.id ? 'btn-primary' : 'btn-secondary'}`}
              style={{padding: '0.5rem 1.5rem'}}
            >
              <i className={category.icon} style={{marginRight: '0.5rem'}}></i>
              {category.label}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section">
        <div className="grid grid-2" style={{alignItems: 'stretch'}}>
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* GitHub CTA */}
      <section className="section">
        <div className="card text-center" style={{maxWidth: '600px', margin: '0 auto'}}>
          <h3 className="card-title">Explore More on GitHub</h3>
          <p className="card-content" style={{marginBottom: '2rem'}}>
            Check out my GitHub profile for more projects, contributions, and code samples. 
            I'm constantly working on new ideas and contributing to open-source projects.
          </p>
          <a 
            href="https://github.com/ojasmishra2406"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <i className="fab fa-github"></i>
            Visit GitHub Profile
          </a>
        </div>
      </section>
    </div>
  );
};

export default Projects;
