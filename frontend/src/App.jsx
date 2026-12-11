import React, { useRef } from 'react';
import './index.css';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServiceSection } from './components/ServiceSection';
import { ExperienceSection } from './components/ExperienceSection';
import { WhyHireMeSection } from './components/WhyHireMeSection';
import { PortfolioSection } from './components/PortfolioSection';
import { MarqueeSection } from './components/MarqueeSection';
import { TestimonialSection } from './components/TestimonialSection';
import { ContactSection } from './components/ContactSection';
import { BlogSection } from './components/BlogSection';
import { Footer } from './components/Footer';
import { useSectionReveal } from './hooks/useSectionReveal';

function App() {
  const containerRef = useRef(null);
  useSectionReveal(containerRef);

  return (
    <div className="app-container" ref={containerRef}>
      <Header />
      <HeroSection />
      <ServiceSection />
      <PortfolioSection />
      <WhyHireMeSection />
      <ExperienceSection />
      <MarqueeSection />
      <TestimonialSection />
      <ContactSection />
      <BlogSection />
      <Footer />
    </div>
  );
}

export default App;
