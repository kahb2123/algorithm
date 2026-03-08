import React from 'react';
import { clients } from '../../data/clients';
import '../../styles/clients-section.css';

const ClientsSection = () => {
  // Duplicate clients for infinite scroll effect
  const duplicatedClients = [...clients, ...clients];

  return (
    <section className="clients-section">
      <div className="container">
        <h2 className="section-title">Our Valued Clients</h2>
        <p className="clients-subtitle">
          Trusted by leading institutions across Ethiopia
        </p>
        
        <div className="clients-scroll-container">
          <div className="clients-track">
            {duplicatedClients.map((client, index) => (
              <div key={`${client.id}-${index}`} className="client-item">
                <div className="client-logo-wrapper">
                  <img 
                    src={client.logo} 
                    alt={client.alt}
                    className="client-logo"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/clients/placeholder.png';
                    }}
                  />
                </div>
                <p className="client-name">{client.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;