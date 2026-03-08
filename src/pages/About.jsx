import React from 'react';
import { Target, Eye, Heart, Award, Users, TrendingUp } from 'lucide-react';
import '../styles/about.css';

const About = () => {
  const strategies = [
    'Ensuring suitable growth and profitability',
    'Enlarge the capital accumulation',
    'Transforming human resource',
    'Enhancing customer service',
    'Ensuring operational efficiency and effectiveness',
    'Application of technology solution',
    'Managing risks'
  ];

  return (
    <div className="about-page">
      <section className="page-header">
        <div className="container">
          <h1>About Us</h1>
          <p>Your Trusted Partner in Import and Distribution</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Who We Are</h2>
              <p>
                Our company, Algorithm Trading PLC, is a renowned importer and distributor of 
                pharmaceuticals, scientific equipments, educational aids, laboratory chemicals & 
                reagents, glassware, agricultural & veterinary equipment, poultry materials, 
                engineering machineries & materials, industry & construction machineries, 
                computers & electronics, renewable energy generation equipment & materials such 
                as off grid solar panels and Solar pumps, electrical equipment & appliance, 
                radiation emitting equipment & radioactive materials, robotics technology 
                equipment & materials, sporting goods & equipments as well as house appliance 
                & office furniture.
              </p>
              <p>
                We supply such wide range of goods and services to schools, educational colleges, 
                TVET, agricultural research centers and institutions, universities, industrial 
                factories, UN Agencies, NGOs, as well as hospitals & medical colleges throughout 
                Ethiopia. We also deliver training, installation, configuration, maintenance and 
                commissioning services to our customers.
              </p>
            </div>
            <div className="about-highlights">
              <div className="highlight-card">
                <Users size={32} />
                <h3>1000+ Clients</h3>
                <p>Serving institutions across Ethiopia</p>
              </div>
              <div className="highlight-card">
                <Award size={32} />
                <h3>10+ Years</h3>
                <p>Of industry experience</p>
              </div>
              <div className="highlight-card">
                <TrendingUp size={32} />
                <h3>16+ Categories</h3>
                <p>Diverse product range</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-vision-section">
        <div className="container">
          <div className="mv-grid">
            <div className="mission-card">
              <Target size={48} />
              <h3>Our Mission</h3>
              <p>
                To garner competitive returns to our shareholders through selling latest 
                high-quality laboratory equipment and chemicals at affordable prices backed 
                by excellent customer services.
              </p>
            </div>
            <div className="vision-card">
              <Eye size={48} />
              <h3>Our Vision</h3>
              <p>
                To be a leading importer and distributor of medical laboratory equipment, 
                engineering laboratory machines and chemicals in East Africa by 2040.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Key Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <Heart size={24} />
              <span>Customer first</span>
            </div>
            <div className="value-item">
              <Heart size={24} />
              <span>One window solution</span>
            </div>
            <div className="value-item">
              <Heart size={24} />
              <span>Help laboratory man</span>
            </div>
            <div className="value-item">
              <Heart size={24} />
              <span>Research, innovation and commercialization</span>
            </div>
            <div className="value-item">
              <Heart size={24} />
              <span>Help create knowledge-based economy</span>
            </div>
            <div className="value-item">
              <Heart size={24} />
              <span>Help create virtual environment</span>
            </div>
            <div className="value-item">
              <Heart size={24} />
              <span>Help end natural death</span>
            </div>
          </div>
        </div>
      </section>

      <section className="strategies-section">
        <div className="container">
          <h2 className="section-title">Our Key Strategies</h2>
          <div className="strategies-grid">
            {strategies.map((strategy, index) => (
              <div key={index} className="strategy-card">
                <span className="strategy-number">{index + 1}</span>
                <p>{strategy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;