import React from 'react';
import './WhyHireMeSection.css';

import imgMaskGroup from '../assets/why_me.png';

export const WhyHireMeSection = () => {
  return (
    <section className="why-hire-me-wrapper" id="about">
      <div className="why-hire-me-container">
        <div className="why-hire-me-content">
          <div className="why-hire-me-images">
            <img className="why-hire-me-mask" src={imgMaskGroup} alt="Ridoy pointing to his work" loading="lazy" />
          </div>

          <div className="why-hire-me-details">
            <h2 className="why-title">
              Why <span className="highlight">hire me</span>?
            </h2>
            <p className="why-desc">
              Mobile app developer with 7+ years of experience building fast, reliable apps for international clients. I specialize in
              Clean Architecture and complex features such as real-time chat, payment systems and offline-first apps, and I have published
              production apps on both the App Store and Play Store while leading small development teams.
            </p>

            <div className="why-stats">
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Projects completed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">1M+</span>
                <span className="stat-label">Downloads on the stores</span>
              </div>
            </div>

            <button
              className="why-hire-btn"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Hire me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
