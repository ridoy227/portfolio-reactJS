import React, { useRef } from 'react';
import './HeroSection.css';
import { HeroTechIcons } from './HeroTechIcons';
import { HeroCursor } from './HeroCursor';

// Using provided local figma assets
import imgVector1 from '../assets/1b029b506cdf9d283a1fad3bf79fc6a93df82af7.svg';
import imgVuesaxBoldQuoteUp from '../assets/0a9145f1e53199d3e0ff8c0da06aba2e473fa614.svg';
import imgStar from '../assets/e6ca78e450aec2993a4f0a3b564dca05c8305bc9.svg';
import imgEllipse2 from '../assets/4fb3a80914193c828437132c8f102e4e79500408.svg';
import imgPortrait from '../assets/hero_me.webp';

export const HeroSection = () => {
  const heroRef = useRef(null);

  return (
    <section className="hero-container" id="home" ref={heroRef}>
      <HeroCursor heroRef={heroRef} />

      <div className="hero-content">
        <div className="hello-badge-wrapper">
          <div className="hello-badge">Hello</div>
          <img className="hello-icon" src={imgVector1} alt="" />
        </div>

        <h1 className="hero-title">
          I'm <span className="highlight">Ridoy</span>,<br />
          Mobile App Developer
        </h1>
      </div>

      <div className="hero-portrait-wrapper">
        <img className="hero-portrait-bg" src={imgEllipse2} alt="" fetchpriority="high" />
        <img className="hero-portrait-img" src={imgPortrait} alt="Ridoy, mobile app developer" fetchpriority="high" />
        <HeroTechIcons />

        <div className="hero-actions">
          <button
            className="hero-btn-primary"
            onClick={() => document.getElementById('project')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Portfolio
          </button>
          <button
            className="hero-btn-secondary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Hire me
          </button>
        </div>
      </div>

      <div className="hero-quote">
        <img className="hero-quote-icon" src={imgVuesaxBoldQuoteUp} alt="" />
        <p className="hero-quote-text">
          Ridoy's exceptional development<br />
          ensured our app's success.<br />
          Highly recommended
        </p>
      </div>

      <div className="hero-experience">
        <div className="hero-stars">
          {[1, 2, 3, 4, 5].map(i => (
            <img key={i} className="hero-star-icon" src={imgStar} alt="" />
          ))}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="hero-experience-number">7 years</div>
          <div className="hero-experience-text">of experience</div>
        </div>
      </div>
    </section>
  );
};
