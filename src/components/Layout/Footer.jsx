import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  MapPin, 
  Phone, 
  Mail, 
  Clock 
} from 'lucide-react';
import { COMPANY_INFO } from '../../utils/constants';
import '../../styles/footer.css';

const Footer = () => {
  // Icon style to force small size
  const iconStyle = {
    width: '14px',
    height: '14px',
    minWidth: '14px',
    minHeight: '14px',
    maxWidth: '14px',
    maxHeight: '14px'
  };

  const clockIconStyle = {
    width: '12px',
    height: '12px',
    minWidth: '12px',
    minHeight: '12px',
    maxWidth: '12px',
    maxHeight: '12px'
  };

  const socialIconStyle = {
    width: '14px',
    height: '14px',
    minWidth: '14px',
    minHeight: '14px',
    maxWidth: '14px',
    maxHeight: '14px'
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* About Section */}
          <div className="footer-section">
            <h3>About Us</h3>
            <p>
              Algorithm Trading PLC is a leading importer and distributor of 
              pharmaceuticals, scientific equipment, and various industrial 
              products in Ethiopia.
            </p>
            <div className="social-links">
              <a href={COMPANY_INFO.socialMedia.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook style={socialIconStyle} />
              </a>
              <a href={COMPANY_INFO.socialMedia.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter style={socialIconStyle} />
              </a>
              <a href={COMPANY_INFO.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin style={socialIconStyle} />
              </a>
              <a href={COMPANY_INFO.socialMedia.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram style={socialIconStyle} />
              </a>
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Products Section */}
          <div className="footer-section">
            <h3>Our Products</h3>
            <ul>
              <li><Link to="/products?category=pharmaceutical">Pharmaceutical</Link></li>
              <li><Link to="/products?category=scientific">Scientific Equipment</Link></li>
              <li><Link to="/products?category=agricultural">Agricultural</Link></li>
              <li><Link to="/products?category=renewable">Renewable Energy</Link></li>
              <li><Link to="/products">View All Categories</Link></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="contact-info-wrapper">
              {/* Address - Single line */}
              <div className="contact-row">
                <MapPin style={iconStyle} className="contact-icon" />
                <span className="contact-text address-single-line">Addis Ababa, Arada Sub-city, Woreda 02, Lemat Ledget Building, Second Floor, Office No: 210, Addis Ababa, Ethiopia</span>
              </div>
              
              {/* Phone */}
              <div className="contact-row">
                <Phone style={iconStyle} className="contact-icon" />
                <span className="contact-text">+251978008888</span>
              </div>
              
              {/* Email */}
              <div className="contact-row">
                <Mail style={iconStyle} className="contact-icon" />
                <span className="contact-text">info@algorithmtrading.com</span>
              </div>
              
              {/* Working Hours */}
              <div className="contact-row working-hours-row">
                <Clock style={clockIconStyle} className="contact-icon" />
                <span className="contact-text">Mon - Fri: 8:30 AM - 5:30 PM
                  Saturday: 8:30 AM - 12:00 AM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Algorithm Trading PLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;