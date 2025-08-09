import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <defs>
        <radialGradient id="shadow-gradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" style={{stopColor: 'hsl(var(--foreground))', stopOpacity: 0.15}} />
          <stop offset="100%" style={{stopColor: 'hsl(var(--foreground))', stopOpacity: 0}} />
        </radialGradient>
      </defs>
      
      <circle cx="50" cy="88" r="35" fill="url(#shadow-gradient)" />

      <g transform="translate(0, -5)">
        <path d="M50 15 L78 30 L50 45 L22 30 Z" fill="#42A5F5" />
        <path d="M22 30 L50 45 L50 75 L22 60 Z" fill="#1A237E" />
        <path d="M22 30 L22 60 L-6 45 Z" fill="#673AB7" />
        <path d="M78 30 L78 60 L50 75 L50 45 Z" fill="#FFCA28" />
        <path d="M78 30 L106 45 L106 15 Z" fill="#EF5350" />
        <path d="M50 75 L78 60 L106 75 L78 90 Z" fill="#FF9800" />
      </g>
    </svg>
  ),
};