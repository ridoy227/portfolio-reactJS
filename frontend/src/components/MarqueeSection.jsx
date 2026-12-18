import React from 'react';
import './MarqueeSection.css';

export const MarqueeSection = () => {
  // what the page says Ridoy builds, separated by a small dot
  const marqueeItems = [
    "Flutter", "·",
    "Real-time chat", "·",
    "Payment systems", "·",
    "Offline-first apps", "·",
    "Clean Architecture", "·",
    "App Store and Play Store", "·"
  ];

  return (
    <div className="marquee-section-container" aria-hidden="true">
      <div className="marquee-section-wrapper">
        <div className="marquee-section-track">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="marquee-section-content">
              {marqueeItems.map((tag, j) => (
                <span key={j} className="marquee-section-tag">{tag}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
