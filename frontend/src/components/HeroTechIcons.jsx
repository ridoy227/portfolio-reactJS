import React from 'react';
import {
  SiFlutter, SiDart, SiReact, SiKotlin, SiSwift, SiFirebase, SiNodedotjs, SiTypescript,
  SiFigma, SiAndroidstudio, SiXcode, SiGithub, SiPostman,
  SiClaude, SiGooglegemini, SiGithubcopilot, SiCursor, SiPerplexity,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { RiOpenaiFill } from 'react-icons/ri';

// Positions are in px relative to the 811.8 x 405.9 portrait wrapper (desktop),
// converted to % so they scale with the wrapper on smaller screens.
const W = 811.8;
const H = 405.9;

// minor: hidden on screens up to 1024px wide to avoid clutter
const ICONS = [
  // Frameworks & languages
  { label: 'Flutter', Icon: SiFlutter, color: '#02569B', x: 130, y: -10 },
  { label: 'Dart', Icon: SiDart, color: '#0175C2', x: 625, y: 145 },
  { label: 'React Native', Icon: SiReact, color: '#61DAFB', x: 120, y: 145 },
  { label: 'Kotlin', Icon: SiKotlin, color: '#7F52FF', x: 735, y: 185, minor: true },
  { label: 'Swift', Icon: SiSwift, color: '#F05138', x: 20, y: 185 },
  { label: 'Firebase', Icon: SiFirebase, color: '#FFCA28', x: 735, y: 110 },
  { label: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E', x: 120, y: 295, minor: true },
  { label: 'TypeScript', Icon: SiTypescript, color: '#3178C6', x: 625, y: 295, minor: true },

  // Tools
  { label: 'Figma', Icon: SiFigma, color: '#F24E1E', x: 250, y: -45 },
  { label: 'VS Code', Icon: VscVscode, color: '#007ACC', x: 500, y: -45 },
  { label: 'Android Studio', Icon: SiAndroidstudio, color: '#3DDC84', x: 20, y: 260, minor: true },
  { label: 'Xcode', Icon: SiXcode, color: '#147EFB', x: 735, y: 260 },
  { label: 'GitHub', Icon: SiGithub, color: '#181717', x: 20, y: 335, minor: true },
  { label: 'Postman', Icon: SiPostman, color: '#FF6C37', x: 735, y: 335, minor: true },

  // AI tools
  { label: 'ChatGPT', Icon: RiOpenaiFill, color: '#10A37F', x: 20, y: 30 },
  { label: 'Claude', Icon: SiClaude, color: '#D97757', x: 640, y: -10 },
  { label: 'Gemini', Icon: SiGooglegemini, color: '#8E75B2', x: 760, y: 30 },
  { label: 'GitHub Copilot', Icon: SiGithubcopilot, color: '#181717', x: 625, y: 220, minor: true },
  { label: 'Cursor', Icon: SiCursor, color: '#181717', x: 120, y: 220, minor: true },
  { label: 'Perplexity', Icon: SiPerplexity, color: '#1FB8CD', x: 20, y: 110, minor: true },
];

export const HeroTechIcons = () => (
  <ul className="hero-tech-icons" aria-label="Technologies and tools">
    {ICONS.map(({ label, Icon, color, x, y, minor }, i) => (
      <li
        key={label}
        className={`hero-tech-icon${minor ? ' hero-tech-icon--minor' : ''}`}
        data-label={label}
        style={{
          left: `${(x / W) * 100}%`,
          top: `${(y / H) * 100}%`,
          '--float-delay': `${(i % 7) * -0.6}s`,
          '--float-duration': `${4 + (i % 4) * 0.7}s`,
          '--pop-delay': `${0.6 + i * 0.05}s`,
        }}
      >
        <span className="hero-tech-icon-box">
          <Icon color={color} aria-hidden="true" />
          <span className="sr-only">{label}</span>
        </span>
      </li>
    ))}
  </ul>
);
