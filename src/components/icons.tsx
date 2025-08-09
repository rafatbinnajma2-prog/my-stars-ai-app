import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" {...props}>
      <ellipse cx="250" cy="420" rx="90" ry="20" fill="#999" opacity="0.3"/>
      <polygon points="200,150 300,150 350,190 250,250 150,190" fill="#6ec8d9"/>
      <polygon points="150,190 200,150 200,270 150,310" fill="#5b3f9a"/>
      <polygon points="300,150 350,190 350,310 300,270" fill="#d93732"/>
      <polygon points="200,270 300,270 250,350" fill="#f48a4b"/>
      <polygon points="120,170 200,120 200,150 150,190" fill="#39489c"/>
      <polygon points="300,120 380,170 350,190 300,150" fill="#f4d028"/>
      <polygon points="240,230 260,230 260,270 240,270" fill="white"/>
      <polygon points="220,250 280,250 280,270 220,270" fill="white"/>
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
