import React from 'react';
import './ContactSection.css';

import imgVuesaxBoldShieldTick from '../assets/adc227e8b3631a95969d2bd01fb389e91ed98d1b.svg';
import imgVuesaxBoldAward from '../assets/c7903ef191d853013f37cbf584651c1cdebefc86.svg';
import imgVuesaxBoldStar from '../assets/ea1f66ce91d56e38d5116b44fc22986378630a6f.svg';
import imgVuesaxBoldSms from '../assets/a2ab69b658e0167dd47b8b3d6ae3daea49629842.svg';

export const ContactSection = () => {
  return (
    <section className="contact-container" id="contact">
      <h2 className="contact-title">
        Have an app idea? <span className="highlight">Let's discuss</span>
      </h2>

      <div className="contact-form-wrapper">
        <div className="contact-form">
          <div className="contact-input-group">
            <div className="contact-icon-wrapper">
              <img src={imgVuesaxBoldSms} alt="" style={{ width: '24px', height: '24px' }} />
            </div>
            <input
              type="email"
              className="contact-input"
              placeholder="Your email"
              aria-label="Your email"
            />
          </div>
          <button className="contact-btn">Send</button>
        </div>

        <div className="contact-badges">
          <div className="contact-badge">
            <img src={imgVuesaxBoldStar} alt="" style={{ width: '24px', height: '24px' }} />
            <span className="contact-badge-text">4.9/5 average rating</span>
          </div>
          <div className="contact-badge">
            <img src={imgVuesaxBoldAward} alt="" style={{ width: '24px', height: '24px' }} />
            <span className="contact-badge-text">25+ awards won</span>
          </div>
          <div className="contact-badge">
            <img src={imgVuesaxBoldShieldTick} alt="" style={{ width: '24px', height: '24px' }} />
            <span className="contact-badge-text">Certified product designer</span>
          </div>
        </div>
      </div>
    </section>
  );
};
