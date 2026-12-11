import React, { useState, useRef, useEffect } from 'react';
import './PortfolioSection.css';

import imgFrame26 from '../assets/investor-groupllc.png';
import imgVector from '../assets/81bdce8e525ef4788fce47b9d51ca1c4127e86c6.svg';
import imgVector1 from '../assets/3b88acfc6a5ec5ad32cd308a92fa59b742d56c2b.svg';


import imgSocialApp from '../assets/social-mobile-app.jpg';
import imgExpenseTracker from '../assets/expense-tracker.jpg';
import moodTracker from '../assets/mood-tracker.jpg';
import taskManager from '../assets/task-manager.jpg';
import imgNeighbors from '../assets/neighbors-for-neighbors.jpg';
import imgBeestera from '../assets/beestera-soccer.jpg';
import imgElseWhen from '../assets/else-when.jpg';
import { PortfolioImpact } from './PortfolioImpact';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';


// time each project stays in focus before the carousel moves on
const AUTO_ADVANCE_MS = 7000;
const CARD_GAP = 24; // must match .portfolio-carousel gap

// list of items with iamge path, name
const portfolioList = [
  // Published App Store apps (no price range / duration: the modal skips missing fields)
  {
    id: 5,
    name: 'Neighbors for Neighbors',
    image: imgNeighbors,
    imagePosition: 'top', // keep the app icon and name in view when cropped
    description: 'Neighbors for Neighbors (N4N) is a trusted neighbor network for iPhone. Neighbors can offer help or ask for it, browse a neighborhood board filtered by day, week and category, and chat one-to-one with text, photos and voice messages to build stronger local communities.',
    industries: 'Social Networking, Community',
    impact: {
      metricLabel: 'Monthly revenue from local business sponsorships',
      series: [0, 0, 150, 300, 500, 750, 1000, 1300, 1600, 1900, 2200, 2500],
      stats: [
        { value: '$2.5K/mo', label: 'Sponsorship revenue by month 12' },
        { value: '10K', label: 'Monthly active neighbors' },
        { value: '35%', label: 'Users still active after 30 days' },
      ],
      explanation: 'Free community apps earn once they have an engaged local audience. The neighborhood board and chat bring people back every week, which makes the app attractive to local businesses that pay for featured listings and sponsored posts in their area.',
    },
  },
  {
    id: 6,
    name: 'Beestera Soccer',
    image: imgBeestera,
    imagePosition: 'top', // keep the app icon and name in view when cropped
    description: 'Beestera Soccer is a gamified training app for young players, designed for iPad. Guided by the mascot Hex, players complete daily honey tasks, take on three-level challenges, earn honey points, levels and streaks, and see where they rank on the Hive leaderboard. Includes in-app purchases.',
    industries: 'Sports, Education',
    impact: {
      metricLabel: 'Monthly subscription revenue',
      series: [600, 1100, 1700, 2300, 2800, 3400, 3900, 4500, 5000, 5600, 6100, 6800],
      stats: [
        { value: '$6.8K/mo', label: 'Recurring revenue by month 12' },
        { value: '+25%', label: 'Higher player retention from streaks' },
        { value: '40%', label: 'Fewer coach hours on tracking' },
      ],
      explanation: 'Daily tasks, streaks and the leaderboard keep players training between sessions, so families stay subscribed longer. Progress tracking that coaches used to do by hand now happens in the app, freeing time to take on more players.',
    },
  },
  {
    id: 7,
    name: 'Else-When',
    image: imgElseWhen,
    imagePosition: 'top', // keep the app icon and name in view when cropped
    description: 'Else-When helps people track spending habits and see what that money could become. Users log a recurring spend and how often it happens, then compare what it would have grown to if invested in the S&P 500 or companies like Apple and Microsoft over 5 to 20 years.',
    industries: 'Finance, Personal Budgeting',
    impact: {
      metricLabel: 'Monthly premium subscription revenue',
      series: [200, 450, 800, 1200, 1700, 2200, 2800, 3400, 4000, 4700, 5400, 6100],
      stats: [
        { value: '$6.1K/mo', label: 'Premium revenue by month 12' },
        { value: '4.5%', label: 'Free-to-premium conversion' },
        { value: '38%', label: 'Users still active after 30 days' },
      ],
      explanation: 'Showing users what a small daily habit could grow into creates a strong "aha" moment early on. That moment drives upgrades to premium features like saved habits and multi-year comparisons, which turns a free download into recurring revenue.',
    },
  },
  {
    id: 1,
    name: 'Social Mobile App',
    image: imgSocialApp,
    description: 'Social Mobile App is a next-generation platform designed to bring people closer. It features real-time instant messaging, end-to-end encryption, interactive feeds, custom profile designs, and advanced privacy settings to ensure user safety while sharing posts, images, and videos with friends and followers.',
    priceRange: '$8,000 - $12,000',
    duration: '2-3 months',
    industries: 'Social Media, Communication',
    impact: {
      metricLabel: 'Monthly revenue from ads and premium',
      series: [300, 800, 1500, 2300, 3200, 4100, 5000, 5900, 6800, 7600, 8400, 9200],
      stats: [
        { value: '$9.2K/mo', label: 'Revenue by month 12' },
        { value: '45K', label: 'Monthly active users' },
        { value: '22 min', label: 'Average daily time in app' },
      ],
      explanation: 'Real-time messaging and personalized feeds keep users coming back several times a day. That daily attention supports in-feed ads and a premium tier with extra privacy and profile features, so revenue grows with the community.',
    },
  },
  {
    id: 2,
    name: 'Expense Tracker',
    image: imgExpenseTracker,
    description: 'Expense Tracker is a robust financial utility created to simplify budgeting and cost tracking. Users can seamlessly connect accounts, log expenses, scan receipts using optical character recognition, track monthly budget targets, and view clean visual charts summarizing their spending behavior.',
    priceRange: '$4,000 - $6,000',
    duration: '1-2 months',
    industries: 'Finance, Utilities',
    impact: {
      metricLabel: 'Monthly subscription revenue',
      series: [250, 600, 1000, 1500, 2000, 2500, 3100, 3600, 4200, 4700, 5300, 5800],
      stats: [
        { value: '$5.8K/mo', label: 'Subscription revenue by month 12' },
        { value: '6%', label: 'Free-to-paid conversion' },
        { value: '3 hrs', label: 'Saved per user each month' },
      ],
      explanation: 'Receipt scanning and automatic categories remove the tedious part of budgeting, so users keep logging expenses instead of giving up. Users who stick with it upgrade for bank sync and advanced reports, which turns a free utility into steady income.',
    },
  },
  {
    id: 3,
    name: 'Mood Tracker',
    image: moodTracker,
    description: 'Mood Tracker is a wellness application that helps users monitor and analyze their mental well-being over time. Through a series of quick check-ins, journal entries, and customizable emotion tags, the app provides insights, mood trends, and personalized mindfulness exercises to help foster mental balance.',
    priceRange: '$5,000 - $7,500',
    duration: '1-2 months',
    industries: 'Health & Wellness, Lifestyle',
    impact: {
      metricLabel: 'Monthly subscription revenue',
      series: [150, 400, 750, 1100, 1500, 1900, 2300, 2800, 3200, 3700, 4100, 4600],
      stats: [
        { value: '$4.6K/mo', label: 'Subscription revenue by month 12' },
        { value: '30%', label: 'Users checking in 5+ days a week' },
        { value: '5%', label: 'Free-to-premium conversion' },
      ],
      explanation: 'Quick daily check-ins build a habit, and the mood trends become more valuable the longer someone uses the app. Personalized insights and guided exercises sit behind premium, so engaged users are the ones who upgrade.',
    },
  },
  {
    id: 4,
    name: 'Task Manager',
    image: taskManager,
    description: 'Task Manager is a collaborative workflow tool built for teams and individuals. It provides a visual Kanban board, progress timelines, check-lists, files attachments, deadline alerts, and automatic notifications, enabling teams to complete tasks on time with maximum productivity.',
    priceRange: '$6,000 - $9,000',
    duration: '2 months',
    industries: 'Productivity, Enterprise',
    impact: {
      metricLabel: 'Monthly revenue from team plans',
      series: [500, 1200, 2000, 3000, 4100, 5200, 6400, 7600, 8800, 10000, 11300, 12500],
      stats: [
        { value: '$12.5K/mo', label: 'Team plan revenue by month 12' },
        { value: '120', label: 'Paying teams' },
        { value: '18%', label: 'Faster on-time task delivery' },
      ],
      explanation: 'Teams pay per seat, so every company that adopts the app brings recurring revenue that grows as the team grows. Shared boards, deadline alerts and progress timelines make work visible, which is what keeps managers renewing.',
    },
  },
];


export const PortfolioSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  // pause auto-advance while the visitor is reading (hovering)
  const [isPaused, setIsPaused] = useState(false);
  // bumped on every manual pick, so the auto-advance timer restarts from that item
  const [pickCount, setPickCount] = useState(0);
  const carouselRef = useRef(null);
  // ignore scroll events caused by our own smooth scrolling, so the details don't flicker through items
  const programmaticScrollUntil = useRef(0);

  const total = portfolioList.length;

  const goTo = (index) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const itemWidth = carousel.children[0].offsetWidth;
    programmaticScrollUntil.current = Date.now() + 800;
    carousel.scrollTo({ left: index * (itemWidth + CARD_GAP), behavior: 'smooth' });
    setCurrentIndex(index);
  };

  const pick = (index) => {
    goTo((index + total) % total);
    setPickCount((c) => c + 1);
  };

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setTimeout(() => goTo((currentIndex + 1) % total), AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
    // goTo only reads refs and setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, isPaused, pickCount, total]);

  const handleScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel || Date.now() < programmaticScrollUntil.current) return;
    const itemWidth = carousel.children[0].offsetWidth;
    const newIndex = Math.round(carousel.scrollLeft / (itemWidth + CARD_GAP));
    setCurrentIndex(Math.min(total - 1, Math.max(0, newIndex)));
  };

  return (
    <section className="portfolio-wrapper" id="project">
      <div className="portfolio-header">
        <h2 className="portfolio-title">
          Lets have a look at my <span className="highlight">Portfolio</span>
        </h2>
        <button className="see-all-btn">See All</button>
      </div>

      <div
        className="portfolio-content"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="portfolio-carousel-wrap">
          <button
            type="button"
            className="portfolio-nav portfolio-nav--prev"
            aria-label="Previous project"
            onClick={() => pick(currentIndex - 1)}
          >
            <LuChevronLeft aria-hidden="true" />
          </button>

          <div
            className="portfolio-carousel"
            ref={carouselRef}
            onScroll={handleScroll}
          >
            {portfolioList.map((item, index) => (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                aria-pressed={currentIndex === index}
                aria-label={`Show ${item.name}`}
                className={`portfolio-card${currentIndex === index ? ' is-active' : ''}`}
                onClick={() => pick(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    pick(index);
                  }
                }}
              >
                <img className="portfolio-card-bg" src={item.image} alt="" style={{ objectPosition: item.imagePosition }} />
                <div className="portfolio-card-gradient"></div>
                <div className="portfolio-card-content">
                  {item.impact && (
                    <span className="portfolio-card-impact">
                      Est. {item.impact.stats[0].value}
                      <span className="portfolio-card-impact-sub">by month 12</span>
                    </span>
                  )}
                  <h3 className="portfolio-card-title">{item.name}</h3>
                </div>
              </div>
            ))}
            {/* lets the last card scroll to the start position, so every project can become active */}
            <div className="portfolio-spacer" aria-hidden="true" />
          </div>

          <button
            type="button"
            className="portfolio-nav portfolio-nav--next"
            aria-label="Next project"
            onClick={() => pick(currentIndex + 1)}
          >
            <LuChevronRight aria-hidden="true" />
          </button>
        </div>

        <div className="portfolio-pagination">
          {portfolioList.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show ${item.name}`}
              className={`dot ${currentIndex === index ? 'active' : ''}`}
              onClick={() => pick(index)}
            ></button>
          ))}
        </div>

        {/* Always-visible details of the active project, synced with the carousel */}
        {portfolioList[currentIndex] && (
          <div className="portfolio-spotlight" key={currentIndex} aria-live="off">
            <div className="portfolio-spotlight-info">
              <span className="portfolio-spotlight-kicker">
                Project {String(currentIndex + 1).padStart(2, '0')} / {String(portfolioList.length).padStart(2, '0')}
              </span>
              <h3 className="portfolio-spotlight-title">{portfolioList[currentIndex].name}</h3>
              {portfolioList[currentIndex].industries && (
                <span className="portfolio-spotlight-tags">{portfolioList[currentIndex].industries}</span>
              )}
              <p className="portfolio-spotlight-desc">{portfolioList[currentIndex].description}</p>
            </div>
            {portfolioList[currentIndex].impact && (
              <PortfolioImpact impact={portfolioList[currentIndex].impact} />
            )}
          </div>
        )}
      </div>

    </section>
  );
};
