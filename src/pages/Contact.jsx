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
  Instagram,
  CheckCircle,
  AlertCircle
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

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    submitting: false,
    success: false,
    error: false,
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({
      submitted: true,
      submitting: true,
      success: false,
      error: false,
      message: 'Sending message...'
    });

    try {
      const response = await fetch("https://formspree.io/f/mdawkbpq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          _replyto: formData.email,
          _subject: `New Contact Form Submission: ${formData.subject}`
        })
      });

      if (response.ok) {
        setFormStatus({
          submitted: true,
          submitting: false,
          success: true,
          error: false,
          message: 'Thank you! Your message has been sent successfully. We will get back to you soon.'
        });
        
        // Clear form
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      } else {
        const data = await response.json();
        setFormStatus({
          submitted: true,
          submitting: false,
          success: false,
          error: true,
          message: data.error || 'Something went wrong. Please try again or email us directly.'
        });
      }
    } catch (error) {
      setFormStatus({
        submitted: true,
        submitting: false,
        success: false,
        error: true,
        message: 'Network error. Please check your connection and try again.'
      });
    }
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
              <p>Addis Ababa, Arada Sub-city, Woreda 02,</p>
              <p>Lemat Ledget Building, Second Floor,</p>
              <p>Office No: 210, Addis Ababa, Ethiopia</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <Phone size={32} />
              </div>
              <h3>Call Us</h3>
              <p>+251978008888</p>
              <p className="small">Mon-Fri: 8:00 AM - 5:00 PM</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <Mail size={32} />
              </div>
              <h3>Email Us</h3>
              <p>info@algorithmtrading.com</p>
              <p>sales@algorithmtrading.com</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <Clock size={32} />
              </div>
              <h3>Working Hours</h3>
              <p>Monday - Friday</p>
              <p>8:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-container">
              <h2>Send Us a Message</h2>
              
              {/* Status Messages */}
              {formStatus.submitting && (
                <div className="status-message sending">
                  <div className="spinner"></div>
                  <span>{formStatus.message}</span>
                </div>
              )}
              
              {formStatus.success && !formStatus.submitting && (
                <div className="status-message success">
                  <CheckCircle size={20} />
                  <span>{formStatus.message}</span>
                </div>
              )}
              
              {formStatus.error && !formStatus.submitting && (
                <div className="status-message error">
                  <AlertCircle size={20} />
                  <span>{formStatus.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={formStatus.submitting}
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email *"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={formStatus.submitting}
                    />
                  </div>
                  
                  <div className="form-group">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Your Phone"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={formStatus.submitting}
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject *"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    disabled={formStatus.submitting}
                  />
                </div>
                
                <div className="form-group">
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Your Message *"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={formStatus.submitting}
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className={`btn btn-primary ${formStatus.submitting ? 'disabled' : ''}`}
                  disabled={formStatus.submitting}
                >
                  {formStatus.submitting ? (
                    <>Sending...</>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
            
            <div className="map-container">
              <h2>Our Location</h2>
              <div className="map-placeholder">
                <iframe
                  title="Company Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126110.6058728165!2d38.683333!3d9.033333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab5c6d%3A0x8464f6b2feafd97!2sAddis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Google Map - Addis Ababa"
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