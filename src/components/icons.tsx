import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" {...props}>
      <ellipse cx="400" cy="610" rx="160" ry="40" fill="#d0d0d0" opacity="0.45"/>
      <polygon points="280,380 400,300 520,380 400,460" fill="#f49f6e"/>
      <polygon points="240,260 360,180 360,340 240,420" fill="#6f2f7a" opacity="0.95"/>
      <polygon points="440,180 560,260 560,420 440,340" fill="#d93a3a" opacity="0.95"/>
      <polygon points="360,180 440,180 520,220 400,300 280,220" fill="#9fe0ea"/>
      <polygon points="200,220 320,140 360,180 240,260" fill="#3f3fb0" opacity="0.95"/>
      <polygon points="480,140 600,220 560,260 440,180" fill="#f6df2e" opacity="0.95"/>
      <polygon points="280,220 360,180 400,300 280,380" fill="#0000ff" opacity="0.10"/>
      <polygon points="520,220 440,180 400,300 520,380" fill="#ff0000" opacity="0.10"/>
      <g fill="white">
        <rect x="385" y="240" width="30" height="120" rx="4"/>
        <rect x="340" y="275" width="120" height="30" rx="4"/>
      </g>
      <polygon points="280,380 400,300 520,380 400,460" fill="none" stroke="#000" stroke-opacity="0.03"/>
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
