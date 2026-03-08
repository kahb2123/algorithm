import React from 'react';
import Hero from '../components/Home/Hero';
import AboutSection from '../components/Home/AboutSection';
import MissionVision from '../components/Home/MissionVision';
import KeyValues from '../components/Home/KeyValues';
import CategoriesPreview from '../components/Home/CategoriesPreview';
import ClientsSection from '../components/Home/ClientsSection';
import PartnersSection from '../components/Home/PartnersSection';
import '../styles/home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <AboutSection />
      <MissionVision />
      <KeyValues />
      <ClientsSection />
      <CategoriesPreview />
       <PartnersSection />
    </div>
  );
};

export default Home;