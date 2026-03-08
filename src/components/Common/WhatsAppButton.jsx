import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../../utils/constants';
import '../../styles/whatsapp-button.css';

const WhatsAppButton = () => {
  const handleClick = () => {
    const message = encodeURIComponent('Hello, I would like to inquire about your products and services.');
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <button className="whatsapp-button" onClick={handleClick} aria-label="Chat on WhatsApp">
      <MessageCircle size={24} />
    </button>
  );
};

export default WhatsAppButton;