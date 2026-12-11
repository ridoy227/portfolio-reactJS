import React from 'react';
import './ExperienceSection.css';
import { LuArrowUpRight } from 'react-icons/lu';

import imgLine4 from '../assets/5d823b16500fe64a9e716475fe807dc83a527305.svg';
import imgFrame70 from '../assets/d21533f2df854db622c2b3a5a897dc42611f6299.svg';
import imgFrame71 from '../assets/9053a0fc7c95436cb334dd5309b5a8638843b004.svg';

export const ExperienceSection = () => {
  // Newest first. Dot colour alternates by position (orange, dark, orange, ...).
  const experiences = [
    {
      id: 5,
      company: "Fiverr",
      date: "February 2022 - Present",
      role: "Freelance Flutter Developer",
      desc: "Building cross-platform mobile apps for clients worldwide: Figma-to-Flutter UI, Firebase and REST API integration, bug fixing, and App Store and Play Store publishing",
      link: { url: "http://fiverr.com/ridoyflutterpro", label: "Visit now" }
    },
    {
      id: 4,
      company: "The Double R Studio",
      date: "November 2026 - Present",
      role: "Co-Founder",
      desc: "Co-founded a Dhaka-based studio that designs and builds websites, landing pages and e-commerce sites for clients worldwide, with a free first preview before they buy",
      link: { url: "https://thedoublerstudio.com/", label: "Visit site" }
    },
    {
      id: 3,
      company: "Softvence Agency",
      date: "July 2024 - Present",
      role: "Sr Flutter Developer",
      desc: "Led a team of Flutter developers and managed the full mobile app lifecycle from architecture to deployment for international clients "
    },
    {
      id: 2,
      company: "IRD Foundation, Dhaka",
      date: "Nov 2023- April 2024",
      role: "Flutter Developer",
      desc: "Resolved critical production bugs, enhancing app stability and user experience"
    },
    {
      id: 1,
      company: "Asia Solution XYZ",
      date: "Oct 2022- oct 2023",
      role: "Junior Flutter Developer",
      desc: "Worked closely with UI/UX designers and backend developers to deliver production-ready apps"
    }
  ];

  return (
    <section className="experience-container" id="resume">
      <h2 className="experience-title">
        My <span className="highlight">Work Experince</span>
      </h2>

      <div className="experience-list">
        {experiences.map((exp, index) => (
          <div key={exp.id} className="experience-row">
            <div className="experience-company-col">
              <h3 className="company-name">{exp.company}</h3>
              <p className="company-date">{exp.date}</p>
            </div>

            <div className="experience-timeline-col">
              <div className="timeline-line"></div>
              <img className="timeline-dot" src={index % 2 === 0 ? imgFrame70 : imgFrame71} alt="" />
            </div>

            <div className="experience-role-col">
              <h3 className="role-title">{exp.role}</h3>
              {exp.desc && <p className="role-desc">{exp.desc}</p>}
              {exp.link && (
                <a className="role-link" href={exp.link.url} target="_blank" rel="noopener noreferrer">
                  {exp.link.label}
                  <LuArrowUpRight aria-hidden="true" />
                  <span className="sr-only"> (opens {exp.company} in a new tab)</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
