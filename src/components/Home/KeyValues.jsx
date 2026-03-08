import React from 'react';
import { 
  Heart, 
  Compass, 
  Beaker, 
  Lightbulb, 
  TrendingUp, 
  Globe, 
  Shield 
} from 'lucide-react';
import '../../styles/key-values.css';

const KeyValues = () => {
  const values = [
    { icon: <Heart />, text: 'Customer first' },
    { icon: <Compass />, text: 'One window solution' },
    { icon: <Beaker />, text: 'Help laboratory man' },
    { icon: <Lightbulb />, text: 'Research, innovation and commercialization' },
    { icon: <TrendingUp />, text: 'Help create knowledge-based economy' },
    { icon: <Globe />, text: 'Help create virtual environment' },
    { icon: <Shield />, text: 'Help end natural death' }
  ];

  return (
    <section className="key-values">
      <div className="container">
        <h2 className="section-title">Our Key Values</h2>
        <div className="values-grid">
          {values.map((value, index) => (
            <div key={index} className="value-card">
              <div className="value-icon">{value.icon}</div>
              <p>{value.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyValues;