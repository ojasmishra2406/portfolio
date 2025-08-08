import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate form submission (replace with actual form handling)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      id: 1,
      icon: 'fas fa-envelope',
      title: 'Email',
      value: 'mishraojas2406@gmail.com',
      link: 'mailto:mishraojas2406@gmail.com',
      color: 'var(--primary-color)'
    },
    {
      id: 2,
      icon: 'fas fa-phone',
      title: 'Phone',
      value: '+91 87657 16288',
      link: 'tel:+918765716288',
      color: 'var(--secondary-color)'
    },
    {
      id: 3,
      icon: 'fas fa-map-marker-alt',
      title: 'Location',
      value: '295/8 Lucknow - 226031',
      link: null,
      color: 'var(--accent-color)'
    },
    {
      id: 4,
      icon: 'fas fa-clock',
      title: 'Response Time',
      value: 'Within 24 hours',
      link: null,
      color: '#8b5cf6'
    }
  ];

  const socialLinks = [
    {
      id: 1,
      name: 'LinkedIn',
      icon: 'fab fa-linkedin-in',
      url: 'https://linkedin.com/in/ojasmishra2406/',
      color: '#0077b5'
    },
    {
      id: 2,
      name: 'GitHub',
      icon: 'fab fa-github',
      url: 'https://github.com/ojasmishra2406',
      color: '#333'
    },
    {
      id: 3,
      name: 'Email',
      icon: 'fas fa-envelope',
      url: 'mailto:mishraojas2406@gmail.com',
      color: 'var(--primary-color)'
    },
    {
      id: 4,
      name: 'WhatsApp',
      icon: 'fab fa-whatsapp',
      url: 'https://wa.me/918765716288',
      color: '#25d366'
    }
  ];

  const quickQuestions = [
    "I'd like to discuss a project collaboration",
    "I'm interested in hiring you for a role",
    "I have questions about your experience",
    "I'd like to connect for networking",
    "I want to discuss internship opportunities"
  ];

  return (
    <div className="page-container">
      <section className="section">
        <h1 className="section-title">Get In Touch</h1>
        <p className="section-subtitle">
          I'm always excited to connect with fellow developers, potential collaborators, and anyone 
          interested in discussing technology, AI, or innovative projects. Let's start a conversation!
        </p>
      </section>

      {/* Contact Information */}
      <section className="section">
        <div className="contact-info">
          {contactInfo.map(info => (
            <div key={info.id} className="contact-item">
              <div className="contact-icon" style={{background: info.color}}>
                <i className={info.icon}></i>
              </div>
              <div className="contact-details">
                <h3>{info.title}</h3>
                {info.link ? (
                  <a 
                    href={info.link}
                    style={{
                      color: 'var(--text-secondary)',
                      textDecoration: 'none'
                    }}
                    onMouseEnter={(e) => e.target.style.color = info.color}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                  >
                    {info.value}
                  </a>
                ) : (
                  <p>{info.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form and Quick Actions */}
      <section className="section">
        <div className="grid grid-2" style={{gap: '3rem', alignItems: 'flex-start'}}>
          {/* Contact Form */}
          <div className="card">
            <h2 className="card-title">Send a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  <i className="fas fa-user" style={{marginRight: '0.5rem', color: 'var(--primary-color)'}}></i>
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  <i className="fas fa-envelope" style={{marginRight: '0.5rem', color: 'var(--primary-color)'}}></i>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  <i className="fas fa-tag" style={{marginRight: '0.5rem', color: 'var(--primary-color)'}}></i>
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="What's this about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  <i className="fas fa-comment" style={{marginRight: '0.5rem', color: 'var(--primary-color)'}}></i>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-textarea"
                  required
                  rows="5"
                  placeholder="Tell me more about your project, opportunity, or just say hello!"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{width: '100%'}}
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin" style={{marginRight: '0.5rem'}}></i>
                    Sending...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane" style={{marginRight: '0.5rem'}}></i>
                    Send Message
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div style={{
                  marginTop: '1rem',
                  padding: '1rem',
                  backgroundColor: 'var(--secondary-color)',
                  color: 'white',
                  borderRadius: '0.5rem',
                  textAlign: 'center'
                }}>
                  <i className="fas fa-check-circle" style={{marginRight: '0.5rem'}}></i>
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}

              {submitStatus === 'error' && (
                <div style={{
                  marginTop: '1rem',
                  padding: '1rem',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  borderRadius: '0.5rem',
                  textAlign: 'center'
                }}>
                  <i className="fas fa-exclamation-circle" style={{marginRight: '0.5rem'}}></i>
                  Something went wrong. Please try again or contact me directly.
                </div>
              )}
            </form>
          </div>

          {/* Quick Actions */}
          <div>
            <div className="card" style={{marginBottom: '2rem'}}>
              <h3 className="card-title">Quick Connect</h3>
              <p className="card-content" style={{marginBottom: '1.5rem'}}>
                Choose your preferred way to connect with me:
              </p>
              <div className="social-links" style={{justifyContent: 'flex-start', gap: '1rem'}}>
                {socialLinks.map(social => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    style={{
                      width: '3.5rem',
                      height: '3.5rem',
                      fontSize: '1.2rem'
                    }}
                    title={social.name}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="card-title">Common Inquiries</h3>
              <p className="card-content" style={{marginBottom: '1.5rem'}}>
                Here are some topics people often reach out about:
              </p>
              <ul style={{listStyle: 'none', padding: 0}}>
                {quickQuestions.map((question, index) => (
                  <li key={index} style={{
                    marginBottom: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: '0.25rem',
                    transition: 'background-color 0.3s ease'
                  }}
                  onClick={() => setFormData(prev => ({...prev, subject: question}))}
                  onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--bg-tertiary)'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    <i className="fas fa-arrow-right" style={{
                      color: 'var(--primary-color)',
                      marginRight: '0.75rem',
                      fontSize: '0.8rem'
                    }}></i>
                    {question}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Availability & Preferences */}
      <section className="section">
        <div className="grid grid-2">
          <div className="card">
            <h3 className="card-title">
              <i className="fas fa-calendar-check" style={{marginRight: '0.5rem', color: 'var(--primary-color)'}}></i>
              Availability
            </h3>
            <div className="card-content">
              <ul style={{listStyle: 'none', padding: 0}}>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-check-circle" style={{color: 'var(--secondary-color)', marginRight: '0.75rem'}}></i>
                  <div>
                    <strong>Open for:</strong> Full-time opportunities, internships, and freelance projects
                  </div>
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-clock" style={{color: 'var(--accent-color)', marginRight: '0.75rem'}}></i>
                  <div>
                    <strong>Response Time:</strong> Within 24 hours on weekdays
                  </div>
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-globe" style={{color: 'var(--primary-color)', marginRight: '0.75rem'}}></i>
                  <div>
                    <strong>Time Zone:</strong> IST (GMT+5:30)
                  </div>
                </li>
                <li style={{display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-handshake" style={{color: '#8b5cf6', marginRight: '0.75rem'}}></i>
                  <div>
                    <strong>Meeting Preference:</strong> Video calls or in-person (Lucknow)
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="card">
            <h3 className="card-title">
              <i className="fas fa-heart" style={{marginRight: '0.5rem', color: 'var(--accent-color)'}}></i>
              Let's Collaborate On
            </h3>
            <div className="card-content">
              <ul style={{listStyle: 'none', padding: 0}}>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-robot" style={{color: 'var(--primary-color)', marginRight: '0.75rem'}}></i>
                  <div>AI/ML projects and research initiatives</div>
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-cloud" style={{color: 'var(--secondary-color)', marginRight: '0.75rem'}}></i>
                  <div>Cloud computing and scalable solutions</div>
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-code" style={{color: 'var(--accent-color)', marginRight: '0.75rem'}}></i>
                  <div>Open-source contributions and communities</div>
                </li>
                <li style={{marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-graduation-cap" style={{color: '#8b5cf6', marginRight: '0.75rem'}}></i>
                  <div>Educational content and mentorship</div>
                </li>
                <li style={{display: 'flex', alignItems: 'center'}}>
                  <i className="fas fa-lightbulb" style={{color: 'var(--secondary-color)', marginRight: '0.75rem'}}></i>
                  <div>Innovative startup ideas and hackathons</div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section">
        <div className="card text-center" style={{maxWidth: '600px', margin: '0 auto'}}>
          <h3 className="card-title">Ready to Start Something Amazing?</h3>
          <p className="card-content" style={{marginBottom: '2rem'}}>
            Whether you have a specific project in mind or just want to explore possibilities, 
            I'm here to help bring your ideas to life. Let's create something impactful together!
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap'
          }}>
            <a 
              href="mailto:mishraojas2406@gmail.com?subject=Let's%20Collaborate!&body=Hi%20Ojas,%0A%0AI'd%20like%20to%20discuss..."
              className="btn btn-primary"
            >
              <i className="fas fa-envelope"></i>
              Email Me Directly
            </a>
            <a 
              href="https://linkedin.com/in/ojasmishra2406/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <i className="fab fa-linkedin-in"></i>
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
