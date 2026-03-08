import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Welcome to Algorithm Trading PLC</h1>
          <p>Your Trusted Partner in Import and Distribution of Quality Products</p>
          <p className="hero-description">
            Supplying pharmaceuticals, scientific equipment, educational aids, 
            and industrial machinery to institutions across Ethiopia
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">Our Products</Link>
            <Link to="/contact" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;