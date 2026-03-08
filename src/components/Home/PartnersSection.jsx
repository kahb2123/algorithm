import React from 'react';
import { partners } from '../../data/partners';
import '../../styles/partners-section.css';

const PartnersSection = () => {
  // Duplicate partners for infinite scroll effect
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="partners-section">
      <div className="container">
        <h2 className="section-title">Our Global Partners</h2>
        <p className="partners-subtitle">
          Strategic partnerships with leading international manufacturers and suppliers
        </p>
        
        <div className="partners-scroll-container">
          <div className="partners-track">
            {duplicatedPartners.map((partner, index) => (
              <div key={`${partner.id}-${index}`} className="partner-item">
                <div className="partner-logo-wrapper">
                  <img 
                    src={partner.logo} 
                    alt={partner.alt}
                    className="partner-logo"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/partners/placeholder.png';
                    }}
                  />
                </div>
                <div className="partner-info">
                  <p className="partner-name">{partner.name}</p>
                  <span className="partner-country">{partner.country}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;