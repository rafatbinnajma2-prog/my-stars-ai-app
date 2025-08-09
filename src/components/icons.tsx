import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" {...props}>
      <defs>
        <linearGradient id="gradTop" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1ea7ff"/>
          <stop offset="1" stopColor="#23b8ff"/>
        </linearGradient>
        <linearGradient id="gradFace" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#cfefff" stopOpacity="0.9"/>
          <stop offset="0.6" stopColor="#c5e9ff" stopOpacity="0.65"/>
          <stop offset="1" stopColor="#b1e0ff" stopOpacity="0.45"/>
        </linearGradient>
        <linearGradient id="gradBack" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#eaf6ff" stopOpacity="0.7"/>
          <stop offset="1" stopColor="#e0f2ff" stopOpacity="0.35"/>
        </linearGradient>
        <linearGradient id="gradBottom" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#bfe7ff" stopOpacity="0.95"/>
          <stop offset="1" stopColor="#9fdcff" stopOpacity="0.9"/>
        </linearGradient>
        <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="18" result="blur"/>
          <feOffset in="blur" dx="0" dy="20" result="offset"/>
          <feMerge>
            <feMergeNode in="offset"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="500" cy="830" rx="180" ry="36" fill="#cfcfcf" opacity="0.25"/>
      <polygon points="720,120 880,220 880,560 720,460" fill="url(#gradBack)" opacity="0.55"/>
      <polygon points="120,120 260,220 260,560 120,460" fill="url(#gradBack)" opacity="0.55"/>
      <polygon id="top" points="200,220 500,80 800,220 500,360"
               fill="url(#gradTop)" stroke="#1aa0f0" strokeOpacity="0.12" strokeWidth="1"/>
      <g id="gap" fill="#ffffff">
        <polygon points="480,360 520,360 540,560 500,590 460,560" />
        <polygon points="350,280 500,170 650,280 620,300 500,230 380,300" />
      </g>
      <polygon id="left-face" points="200,360 380,260 380,660 200,760"
               fill="url(#gradFace)" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
      <polygon id="right-face" points="620,260 800,360 800,760 620,660"
               fill="url(#gradFace)" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
      <polygon id="front-column" points="460,560 540,560 580,700 420,700"
               fill="url(#gradFace)" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1"/>
      <polygon id="bottom" points="300,820 500,720 700,820 500,920"
               fill="url(#gradBottom)" opacity="0.95" />
      <polygon points="200,360 380,260 500,360 320,460" fill="#bfefff" opacity="0.08"/>
      <polygon points="500,360 620,260 800,360 680,460" fill="#bfefff" opacity="0.08"/>
      <polygon points="380,660 500,560 620,660 500,760" fill="#bfefff" opacity="0.06"/>
      <g stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1">
        <polyline points="200,220 500,80 800,220"/>
        <polyline points="200,360 380,260 500,360"/>
        <polyline points="500,360 620,260 800,360"/>
        <polyline points="200,760 380,660 500,760 620,660 800,760"/>
      </g>
    </svg>
  ),
  'logo-1': (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <path d="M50 15 L78 30 L50 45 L22 30 Z" fill="#42A5F5" />
      <path d="M22 30 L50 45 L50 75 L22 60 Z" fill="#1A237E" />
      <path d="M22 30 L22 60 L-6 45 Z" fill="#673AB7" />
      <path d="M78 30 L78 60 L50 75 L50 45 Z" fill="#FFCA28" />
      <path d="M78 30 L106 45 L106 15 Z" fill="#EF5350" />
      <path d="M50 75 L78 60 L106 75 L78 90 Z" fill="#FF9800" />
    </svg>
  ),
  'logo-2': (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <defs>
        <filter id="shadow-2" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="3" dy="5" stdDeviation="5" floodColor="hsl(var(--foreground))" floodOpacity="0.1" />
        </filter>
      </defs>
      <g filter="url(#shadow-2)">
        <path d="M50 15 L78 30 L50 45 L22 30 Z" fill="#42A5F5" />
        <path d="M22 30 L50 45 L50 75 L22 60 Z" fill="#1A237E" />
        <path d="M22 30 L22 60 L-6 45 Z" fill="#673AB7" />
        <path d="M78 30 L78 60 L50 75 L50 45 Z" fill="#FFCA28" />
        <path d="M78 30 L106 45 L106 15 Z" fill="#EF5350" />
        <path d="M50 75 L78 60 L106 75 L78 90 Z" fill="#FF9800" />
      </g>
    </svg>
  ),
  'logo-3': (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <path d="M50,15 L78,30 L50,45 L22,30 Z" fill="#a8b999" />
      <path d="M22,30 L50,45 L50,75 L22,60 Z" fill="#6b8e23" />
      <path d="M22,30 L22,60 L-6,45 Z" fill="#8fbc8f" />
      <path d="M78,30 L78,60 L50,75 L50,45 Z" fill="#556b2f" />
      <path d="M78,30 L106,45 L106,15 Z" fill="#a8b999" />
      <path d="M50,75 L78,60 L106,75 L78,90 Z" fill="#6b8e23" />
    </svg>
  ),
  'logo-4': (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <path d="M50 15 L75 30 L50 45 L25 30 Z" fill="hsl(var(--primary) / 0.8)" />
      <path d="M25 30 L50 45 L50 75 L25 60 Z" fill="hsl(var(--primary))" />
      <path d="M25 30 L25 60 L0 45 Z" fill="hsl(var(--primary) / 0.6)" />
      <path d="M75 30 L75 60 L50 75 L50 45 Z" fill="hsl(var(--primary) / 0.7)" />
      <path d="M75 30 L100 45 L100 15 Z" fill="hsl(var(--primary))" />
      <path d="M50 75 L75 60 L100 75 L75 90 Z" fill="hsl(var(--primary) / 0.5)" />
    </svg>
  ),
  'logo-5': (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <g stroke="hsl(var(--foreground))" strokeWidth="2" fill="none">
        <path d="M50 15 L78 30 L50 45 L22 30 Z" />
        <path d="M22 30 L50 45 L50 75 L22 60 Z" />
        <path d="M78 30 L78 60 L50 75 L50 45 Z" />
      </g>
    </svg>
  ),
  'logo-6': (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <g fill="hsl(var(--primary))">
        <path d="M50 15 L78 30 L50 45 L22 30 Z" />
        <path d="M22 30 L50 45 L50 75 L22 60 Z" opacity="0.8" />
        <path d="M78 30 L78 60 L50 75 L50 45 Z" opacity="0.6" />
      </g>
    </svg>
  ),
  'logo-7': (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <path d="M50 15 L78 30 L50 45 L22 30 Z" fill="hsl(var(--primary))" />
      <path d="M22 30 L50 45 L50 75 L22 60 Z" fill="hsl(var(--primary))" />
      <path d="M22 30 L22 60 L-6 45 Z" fill="hsl(var(--primary))" />
      <path d="M78 30 L78 60 L50 75 L50 45 Z" fill="hsl(var(--primary))" />
      <path d="M78 30 L106 45 L106 15 Z" fill="hsl(var(--primary))" />
      <path d="M50 75 L78 60 L106 75 L78 90 Z" fill="hsl(var(--primary))" />
    </svg>
  ),
  'logo-8': (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <path d="M50 15 L78 30 L50 45 L22 30 Z" fill="blue" />
      <path d="M22 30 L50 45 L50 75 L22 60 Z" fill="blue" />
      <path d="M22 30 L22 60 L-6 45 Z" fill="blue" />
      <path d="M78 30 L78 60 L50 75 L50 45 Z" fill="blue" />
      <path d="M78 30 L106 45 L106 15 Z" fill="blue" />
      <path d="M50 75 L78 60 L106 75 L78 90 Z" fill="blue" />
    </svg>
  ),
};
