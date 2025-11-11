import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitted: false, error: null });

    try {
      // Here you would typically send the form data to your backend
      // For now, we'll simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      setFormStatus({ submitted: true, error: null });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setFormStatus({ submitted: false, error: 'Failed to send message. Please try again.' });
    }
  };

  const contactInfo = [
    {
      icon: '📍',
      title: 'Location',
      content: 'Accra, Ghana'
    },
    {
      icon: '📧',
      title: 'Email',
      content: 'cynthia.daheseydodzi@gmail.com'
    },
    {
      icon: '📱',
      title: 'Phone',
      content: '+(233) 557 339 940'
    }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: 'github',
      url: 'https://github.com/Daessie'
    },
    {
      name: 'LinkedIn',
      icon: 'linkedin',
      url: 'linkedin.com/in/cynthia-dodzi'
    },
    {
      name: 'Twitter',
      icon: 'twitter',
      url: 'https://twitter.com/DodziCynthia'
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">Get In Touch</span>
        </h2>

        <div className="contact-content">
          {/* Contact Information */}
          <div className="contact-info glass">
            <h3 className="contact-subtitle">Contact Information</h3>
            <div className="info-grid">
              {contactInfo.map((info, index) => (
                <div key={index} className="info-item">
                  <span className="info-icon">{info.icon}</span>
                  <div className="info-content">
                    <h4 className="info-title">{info.title}</h4>
                    <p className="info-text">{info.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="social-links">
              <h4 className="social-title">Connect with me</h4>
              <div className="social-grid">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <i className={`fab fa-${social.icon}`}></i>
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form glass">
            <h3 className="contact-subtitle">Send Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  required
                ></textarea>
              </div>
              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>

            {formStatus.submitted && (
              <div className="success-message">
                Message sent successfully!
              </div>
            )}
            {formStatus.error && (
              <div className="error-message">
                {formStatus.error}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 