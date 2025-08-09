import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <defs>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="rgba(0,0,0,0.1)" />
        </filter>
      </defs>
      <g filter="url(#shadow)">
        <path d="M50 2.5 L93.3 26.25 V 73.75 L50 97.5 L6.7 73.75 V 26.25 Z" fill="hsl(var(--primary))" stroke="hsl(var(--border))" strokeWidth="1"/>
        <path d="M50 2.5 L93.3 26.25 L50 50 Z" fill="hsl(var(--primary))" opacity="0.7"/>
        <path d="M50 97.5 L93.3 73.75 L50 50 Z" fill="hsl(var(--primary))" opacity="0.9"/>
        <path d="M50 97.5 L6.7 73.75 L50 50 Z" fill="hsl(var(--primary))" opacity="0.8"/>
        <path d="M50 2.5 L6.7 26.25 L50 50 Z" fill="hsl(var(--primary))" opacity="0.6"/>
        <path d="M28.35 37.5 L50 50 L28.35 62.5 L6.7 50 Z" fill="hsl(var(--secondary))" />
        <path d="M50 50 L71.65 37.5 L93.3 50 L71.65 62.5 Z" fill="hsl(var(--secondary))" opacity="0.8"/>
        <path d="M50 75 L71.65 62.5 L50 50 L28.35 62.5 Z" fill="hsl(var(--accent))" />
      </g>
    </svg>
  ),
};