import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  Facebook,
  Twitter,
  Linkedin,
  Instagram
} from 'lucide-react';
import { COMPANY_INFO } from '../utils/constants';
import '../styles/contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // You can add API call here
  };

  return (
    <div className="contact-page">
      <section className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in Touch with Our Team</p>
        </div>
      </section>

      <section className="contact-info-section">
        <div className="container">
          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-icon">
                <MapPin size={32} />
              </div>
              <h3>Visit Us</h3>
              <p>{COMPANY_INFO.address}</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <Phone size={32} />
              </div>
              <h3>Call Us</h3>
              <p>{COMPANY_INFO.phone}</p>
              <p className="small">Mon-Fri: 8:00 AM - 5:00 PM</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <Mail size={32} />
              </div>
              <h3>Email Us</h3>
              <p>{COMPANY_INFO.email}</p>
              <p>sales@algorithmtrading.com</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <Clock size={32} />
              </div>
              <h3>Working Hours</h3>
              <p>{COMPANY_INFO.workingHours}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-container">
              <h2>Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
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
                    type="tel"
                    name="phone"
                    placeholder="Your Phone"
                    value={formData.phone}
                    onChange={handleChange}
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
                    rows="5"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            </div>
            <div className="map-container">
              <h2>Our Location</h2>
              <div className="map-placeholder">
                {/* Add Google Maps iframe here */}
                <iframe
                  title="Company Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126110.6058728165!2d38.683333!3d9.033333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab5c6d%3A0x8464f6b2feafd97!2sAddis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="social-section">
        <div className="container">
          <h2>Connect With Us</h2>
          <div className="social-links-large">
            <a href={COMPANY_INFO.socialMedia.facebook} target="_blank" rel="noopener noreferrer">
              <Facebook size={24} />
              <span>Facebook</span>
            </a>
            <a href={COMPANY_INFO.socialMedia.twitter} target="_blank" rel="noopener noreferrer">
              <Twitter size={24} />
              <span>Twitter</span>
            </a>
            <a href={COMPANY_INFO.socialMedia.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={24} />
              <span>LinkedIn</span>
            </a>
            <a href={COMPANY_INFO.socialMedia.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram size={24} />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;