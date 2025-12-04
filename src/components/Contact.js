import React, { useState } from 'react';
import { resumeData } from '../data/resumeData';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTwitter, FaCode } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const { personalInfo } = resumeData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend
    // For now, we'll just show a success message
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus(''), 3000);
  };

  const contactInfo = [
    { icon: FaEnvelope, text: personalInfo.email, link: `mailto:${personalInfo.email}` },
    ...(personalInfo.phone ? [{ icon: FaPhone, text: personalInfo.phone, link: `tel:${personalInfo.phone}` }] : []),
    { icon: FaMapMarkerAlt, text: personalInfo.location, link: null }
  ];

  const socialLinks = [
    { icon: FaLinkedin, url: personalInfo.socialLinks.linkedin, label: 'LinkedIn' },
    { icon: FaGithub, url: personalInfo.socialLinks.github, label: 'GitHub' },
    { icon: FaCode, url: personalInfo.socialLinks.leetcode, label: 'LeetCode' },
    { icon: FaTwitter, url: personalInfo.socialLinks.twitter, label: 'Twitter' }
  ].filter(item => item.url); // Only show icons with URLs

  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's Connect</h3>
          <p>
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          
          <div className="contact-details">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              const content = item.link ? (
                <a href={item.link} className="contact-link">
                  <Icon />
                  <span>{item.text}</span>
                </a>
              ) : (
                <div className="contact-item">
                  <Icon />
                  <span>{item.text}</span>
                </div>
              );
              return <div key={index}>{content}</div>;
            })}
          </div>

          <div className="contact-social">
            {socialLinks.map(({ icon: Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label={label}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" className="submit-btn">
            Send Message
          </button>
          {status === 'success' && (
            <p className="form-status success">Message sent successfully!</p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;

