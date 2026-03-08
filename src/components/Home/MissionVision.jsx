import React from 'react';
import { Target, Eye } from 'lucide-react';
import '../../styles/mission-vision.css';

const MissionVision = () => {
  return (
    <section className="mission-vision">
      <div className="container">
        <div className="mv-grid">
          <div className="mv-card mission">
            <Target size={48} />
            <h3>Our Mission</h3>
            <p>
              To garner competitive returns to our shareholders through selling latest 
              high-quality laboratory equipment and chemicals at affordable prices backed 
              by excellent customer services.
            </p>
          </div>
          <div className="mv-card vision">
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
  );
};

export default MissionVision;