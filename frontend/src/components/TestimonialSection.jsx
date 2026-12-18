import React, { useState, useEffect, useRef } from 'react';
import './TestimonialSection.css';

import imgQuote from '../assets/99cfc081232e79e81df105877a17091f4e93cdef.svg';
import imgRatingStar from '../assets/e6ca78e450aec2993a4f0a3b564dca05c8305bc9.svg';

export const TestimonialSection = () => {
  const testimonials = [
    {
      id: 2,
      name: 'Sarah Jenkins',
      role: 'Product Lead, FinTech',
      rating: '5.0',
      quote: 'Exceptional mobile app development! Ridoy delivered our project ahead of schedule with clean code, robust architecture, and great responsiveness. Our app store rating went from 3.5 to 4.8 stars!'
    },
    {
      id: 3,
      name: 'Alex Mercer',
      role: 'Founder, Startup X',
      rating: '5.0',
      quote: 'Working with Ridoy was an absolute pleasure. His expertise in React Native and Clean Architecture saved us months of development. The real-time messaging and payment systems work flawlessly.'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);

  const containerRef = useRef(null);

  // Minimum distance required for a swipe action
  const minSwipeDistance = 50;

  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && currentIndex < testimonials.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else if (isRightSwipe && currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // Desktop Drag-to-Swipe functionality
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setDragOffset(0);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const currentX = e.clientX;
    const diff = currentX - startX;
    setDragOffset(diff);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragOffset < -minSwipeDistance && currentIndex < testimonials.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else if (dragOffset > minSwipeDistance && currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
    setDragOffset(0);
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      setDragOffset(0);
    }
  };

  return (
    <section className="testimonial-section-wrapper" id="testimonials">
      <div className="testimonial-container">
        {/* Header Section */}
        <div className="testimonial-header">
          <h2 className="testimonial-title">
            Testimonials that
            <br />
            speak to <span className="highlight">my results</span>
          </h2>

          <p className="testimonial-subtitle">
            What founders and product leads say after shipping an app with me
          </p>
        </div>

        {/* Carousel Slider */}
        <div
          className="testimonial-carousel-viewport"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          ref={containerRef}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
          <div
            className="testimonial-carousel-track"
            style={{
              transform: `translateX(calc(var(--card-width) / -2 - ${currentIndex} * (var(--card-width) + var(--card-gap)) + ${dragOffset}px))`,
              transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }}
          >
            {testimonials.map((item, idx) => {
              const isActive = idx === currentIndex;
              return (
                <div
                  key={item.id}
                  className={`testimonial-card ${isActive ? 'active' : ''}`}
                >
                  {/* Quote Icon */}
                  <div className="card-quote-icon">
                    <img src={imgQuote} alt="" />
                  </div>

                  {/* User Profile */}
                  <div className="card-profile-header">
                    <div className="card-avatar-wrapper" aria-hidden="true">
                      {item.name.split(' ').map((part) => part[0]).join('')}
                    </div>
                    <div className="card-user-info">
                      <h3 className="card-username">{item.name}</h3>
                      <p className="card-userrole">{item.role}</p>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="card-rating-container">
                    <div className="card-stars" aria-label={`Rated ${item.rating} out of 5`}>
                      {[...Array(5)].map((_, i) => (
                        <img
                          key={i}
                          className="card-star-icon"
                          src={imgRatingStar}
                          alt=""
                        />
                      ))}
                    </div>
                    <span className="card-rating-value">{item.rating}</span>
                  </div>

                  {/* Quote Text */}
                  <p className="card-quote-text">
                    {item.quote}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="testimonial-pagination">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              className={`pagination-dot ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

    </section>

  );
};
