import React, { useState, useEffect, useRef } from 'react';
import './ServiceSection.css';

import {
  LuMessagesSquare, LuClipboardList, LuCodeXml, LuShieldCheck, LuSend, LuMessageCircleHeart,
} from 'react-icons/lu';

import imgServiceBg from '../assets/service-bg.png';
import imgServiceStar1 from '../assets/service-star-1.png';
import imgServiceStar2 from '../assets/service-star-2.png';
import imgServiceStar3 from '../assets/service-star-3.png';

// How long each step stays active during the automatic cycle
const STEP_MS = 4500;

const STEPS = [
  {
    label: 'Understand',
    Icon: LuMessagesSquare,
    title: 'Understand Your Goals',
    description:
      'Every project starts with a focused conversation about your business, your users and your constraints. I ask the right questions, clarify the scope and turn ideas into clear requirements we both agree on.',
  },
  {
    label: 'Plan',
    Icon: LuClipboardList,
    title: 'Plan the Right Solution',
    description:
      'I analyze the problem, choose the architecture and tech stack, and break the work into milestones with realistic timelines, so you know exactly what will be built and when.',
  },
  {
    label: 'Develop',
    Icon: LuCodeXml,
    title: 'Build with AI-Powered Speed',
    description:
      'I write clean, scalable code and use AI-powered tools to move faster: generating boilerplate, reviewing code and exploring options, without cutting corners on quality.',
  },
  {
    label: 'Test',
    Icon: LuShieldCheck,
    title: 'Test & Verify Everything',
    description:
      'Each feature is tested on real devices and edge cases with automated and manual checks, so what reaches your users is stable, fast and ready for release.',
  },
  {
    label: 'Update',
    Icon: LuSend,
    title: 'Keep You in the Loop',
    description:
      'You get regular progress updates, demo builds and clear notes on what changed. No surprises, just transparent communication at every milestone.',
  },
  {
    label: 'Feedback',
    Icon: LuMessageCircleHeart,
    title: 'Refine Through Feedback',
    description:
      'I collect your feedback and real user insights, prioritize the improvements and carry them into the next iteration, so the product keeps getting better.',
  },
];

// Circle geometry, in the SVG's 400 x 400 coordinate space
const CENTER = 200;
const RADIUS = 160;
const STEP_ANGLE = 360 / STEPS.length;
const angleOf = (i) => -90 + i * STEP_ANGLE; // step 0 at the top, clockwise
const toRad = (deg) => (deg * Math.PI) / 180;
const pointAt = (deg) => [CENTER + RADIUS * Math.cos(toRad(deg)), CENTER + RADIUS * Math.sin(toRad(deg))];

const arcPath = (fromDeg, toDeg) => {
  const [x1, y1] = pointAt(fromDeg);
  const [x2, y2] = pointAt(toDeg);
  const largeArc = toDeg - fromDeg > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${x2} ${y2}`;
};

const pad = (n) => String(n).padStart(2, '0');

export const ServiceSection = () => {
  const [active, setActive] = useState(0);
  // bumped on every manual click, so clicking the active step still restarts its timer
  const [cycleKey, setCycleKey] = useState(0);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Only cycle while the section is on screen
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const autoPlay = inView && !reducedMotion;

  useEffect(() => {
    if (!autoPlay) return undefined;
    const timer = setTimeout(() => setActive((i) => (i + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, cycleKey, autoPlay]);

  const selectStep = (i) => {
    setActive(i);
    setCycleKey((k) => k + 1);
  };

  const step = STEPS[active];

  return (
    <section className="service-container" id="service" ref={sectionRef}>
      <div className="service-wrapper">
        {/* Background Layer */}
        <div className="service-bg-layer">
          <div className="service-bg-color"></div>
          <img className="service-bg-image" src={imgServiceBg} alt="" />
        </div>

        {/* 3D Abstract Shapes */}
        <div className="service-decorations">
          <img className="service-abstract-1 floating-1" src={imgServiceStar1} alt="" />
          <div className="service-abstract-2-wrapper floating-2">
            <img className="service-abstract-2" src={imgServiceStar3} alt="" />
          </div>
          <div className="service-abstract-3-wrapper floating-3">
            <img className="service-abstract-3" src={imgServiceStar2} alt="" />
          </div>
        </div>

        {/* Content Header */}
        <div className="service-header">
          <h2 className="service-title">
            My <span className="highlight">Services</span>
          </h2>
          <p className="service-subtitle">
            A clear, repeatable workflow, from the first conversation to every next improvement.
          </p>
        </div>

        <div className="workflow">
          {/* Left: circular workflow */}
          <div className="workflow-circle">
            <svg className="workflow-ring" viewBox="0 0 400 400" aria-hidden="true">
              <circle className="workflow-ring-base" cx={CENTER} cy={CENTER} r={RADIUS} />

              {/* steps already passed in this loop */}
              {active > 0 && (
                <path className="workflow-ring-trail" d={arcPath(angleOf(0), angleOf(active))} />
              )}

              {/* fills toward the next step while the current one is active */}
              <path
                key={`${active}-${cycleKey}`}
                className={`workflow-ring-progress${autoPlay ? ' is-running' : ''}`}
                d={arcPath(angleOf(active), angleOf(active + 1))}
                pathLength="1"
                style={{ animationDuration: `${STEP_MS}ms` }}
              />

              {/* direction chevrons between steps */}
              {STEPS.map((_, i) => {
                const mid = angleOf(i) + STEP_ANGLE / 2;
                const [x, y] = pointAt(mid);
                return (
                  <path
                    key={i}
                    className="workflow-ring-chevron"
                    d="M -3 -5 L 3 0 L -3 5"
                    transform={`translate(${x} ${y}) rotate(${mid + 90})`}
                  />
                );
              })}
            </svg>

            <div className="workflow-hub" aria-hidden="true">
              <div className="workflow-hub-orbit" />
              <span className="workflow-hub-number">{pad(active + 1)}</span>
              <span className="workflow-hub-total">of {pad(STEPS.length)}</span>
            </div>

            <div className="workflow-nodes" role="tablist" aria-label="Workflow steps">
              {STEPS.map(({ label, Icon }, i) => {
                const [x, y] = pointAt(angleOf(i));
                const isActive = i === active;
                return (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    id={`workflow-tab-${i}`}
                    aria-selected={isActive}
                    aria-controls="workflow-panel"
                    tabIndex={isActive ? 0 : -1}
                    className={`workflow-node${isActive ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}
                    style={{ left: `${(x / 400) * 100}%`, top: `${(y / 400) * 100}%` }}
                    onClick={() => selectStep(i)}
                    onKeyDown={(e) => {
                      const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
                      if (!dir) return;
                      e.preventDefault();
                      const next = (i + dir + STEPS.length) % STEPS.length;
                      selectStep(next);
                      document.getElementById(`workflow-tab-${next}`)?.focus();
                    }}
                  >
                    <Icon className="workflow-node-icon" aria-hidden="true" />
                    <span className="workflow-node-label">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: details of the active step */}
          <div
            className="workflow-panel"
            id="workflow-panel"
            role="tabpanel"
            aria-labelledby={`workflow-tab-${active}`}
          >
            <div className="workflow-panel-content" key={active}>
              <span className="workflow-panel-kicker">
                Step {pad(active + 1)} <span className="workflow-panel-kicker-sep">/</span> {step.label}
              </span>
              <h3 className="workflow-panel-title">{step.title}</h3>
              <p className="workflow-panel-desc">{step.description}</p>
            </div>

            <div className="workflow-panel-steps" aria-hidden="true">
              {STEPS.map((s, i) => (
                <span
                  key={s.label}
                  className={`workflow-panel-step${i === active ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}
                >
                  {i === active && (
                    <span
                      key={cycleKey}
                      className={`workflow-panel-step-fill${autoPlay ? ' is-running' : ''}`}
                      style={{ animationDuration: `${STEP_MS}ms` }}
                    />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
