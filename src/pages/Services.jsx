import React from 'react';
import { 
  Wrench, 
  Settings, 
  Hammer,
  Cpu, 
  Users, 
  Award,
  Truck,
  Package,
  PenTool as Tool,
  Zap,
  Shield,
  Headphones
} from 'lucide-react';
import '../styles/services.css';

const Services = () => {
  const services = [
    {
      icon: <Truck size={48} />,
      title: 'Import & Distribution',
      description: 'Efficient import and distribution of wide range of products across Ethiopia.'
    },
    {
      icon: <Hammer size={48} />,
      title: 'Installation Services',
      description: 'Professional installation of equipment and machinery at your premises.'
    },
    {
      icon: <Settings size={48} />,
      title: 'Configuration',
      description: 'Expert configuration of systems and equipment for optimal performance.'
    },
    {
      icon: <Wrench size={48} />,
      title: 'Maintenance',
      description: 'Regular maintenance services to ensure longevity of your equipment.'
    },
    {
      icon: <Zap size={48} />,
      title: 'Commissioning',
      description: 'Complete commissioning services for new installations.'
    },
    {
      icon: <Users size={48} />,
      title: 'Training',
      description: 'Comprehensive training programs for your staff and operators.'
    },
    {
      icon: <Package size={48} />,
      title: 'Supply Chain Solutions',
      description: 'End-to-end supply chain management for your business needs.'
    },
    {
      icon: <Shield size={48} />,
      title: 'Quality Assurance',
      description: 'Strict quality control and assurance for all products and services.'
    },
    {
      icon: <Headphones size={48} />,
      title: 'Technical Support',
      description: '24/7 technical support and customer service.'
    },
    {
      icon: <Award size={48} />,
      title: 'Consultancy Services',
      description: 'Expert consultancy for equipment selection and procurement.'
    }
  ];

  return (
    <div className="services-page">
      <section className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive Support and Solutions</p>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-hover-content">
                  <span>Learn More →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-features">
        <div className="container">
          <h2 className="section-title">Why Choose Our Services</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">✓</div>
              <h4>Expert Team</h4>
              <p>Highly trained and certified professionals</p>
            </div>
            <div className="feature">
              <div className="feature-icon">✓</div>
              <h4>Quick Response</h4>
              <p>24/7 emergency service available</p>
            </div>
            <div className="feature">
              <div className="feature-icon">✓</div>
              <h4>Quality Guarantee</h4>
              <p>100% satisfaction guaranteed</p>
            </div>
            <div className="feature">
              <div className="feature-icon">✓</div>
              <h4>Competitive Pricing</h4>
              <p>Best prices in the market</p>
            </div>
          </div>
        </div>
      </section>

      <section className="service-areas">
        <div className="container">
          <h2 className="section-title">Industries We Serve</h2>
          <div className="areas-list">
            <div className="area-item">Schools & Educational Colleges</div>
            <div className="area-item">TVET Institutions</div>
            <div className="area-item">Agricultural Research Centers</div>
            <div className="area-item">Universities</div>
            <div className="area-item">Industrial Factories</div>
            <div className="area-item">UN Agencies</div>
            <div className="area-item">NGOs</div>
            <div className="area-item">Hospitals & Medical Colleges</div>
            <div className="area-item">Research Laboratories</div>
            <div className="area-item">Government Institutions</div>
          </div>
        </div>
      </section>

      <section className="service-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Need Our Services?</h2>
            <p>Contact us today for professional service and support</p>
            <div className="cta-buttons">
              <a href="tel:+251-XXX-XXXXXX" className="btn btn-outline">
                Call Now
              </a>
              <a href="/contact" className="btn btn-primary">
                Request Service
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;