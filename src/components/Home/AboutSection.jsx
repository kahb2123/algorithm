import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Users, Award, Globe } from 'lucide-react';
import '../../styles/about-section.css';

const AboutSection = () => {
  const stats = [
    { icon: <Truck />, value: '16+', label: 'Product Categories' },
    { icon: <Users />, value: '1000+', label: 'Happy Clients' },
    { icon: <Award />, value: '10+', label: 'Years Experience' },
    { icon: <Globe />, value: '15+', label: 'Countries Served' }
  ];

  return (
    <section className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 className="section-title">About Algorithm Trading PLC</h2>
            <p>
              We are a renowned importer and distributor of pharmaceuticals, scientific equipments, 
              educational aids, laboratory chemicals & reagents, glassware, agricultural & veterinary 
              equipment, and much more.
            </p>
            <p>
              We supply such wide range of goods and services to schools, educational colleges, 
              TVET, agricultural research centers and institutions, universities, industrial factories, 
              UN Agencies, NGOs, as well as hospitals & medical colleges throughout Ethiopia.
            </p>
            <Link to="/about" className="btn btn-primary">Read More</Link>
          </div>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;