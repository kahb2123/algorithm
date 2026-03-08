import React, { useState } from 'react';
import { Phone, Mail, X } from 'lucide-react';
import { COMPANY_INFO } from '../../utils/constants';
import '../../styles/contact-buttons.css';

const ContactButtons = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleCall = () => {
    window.location.href = `tel:${COMPANY_INFO.phone}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:${COMPANY_INFO.email}`;
  };

  return (
    <div className="contact-buttons">
      <button 
        className="contact-toggle" 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Contact options"
      >
        {isOpen ? <X size={24} /> : <Phone size={24} />}
      </button>
      
      {isOpen && (
        <div className="contact-options">
          <button className="contact-option call" onClick={handleCall}>
            <Phone size={20} />
            <span>Call Us</span>
          </button>
          <button className="contact-option email" onClick={handleEmail}>
            <Mail size={20} />
            <span>Email Us</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ContactButtons;