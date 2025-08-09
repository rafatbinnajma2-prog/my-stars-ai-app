import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" {...props}>
      <defs>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#000000" floodOpacity="0.1" />
        </filter>
      </defs>
      <g>
        <path d="M60 100 L35 85 L60 70 L85 85 Z" fill="#FF9800" fillOpacity="0.9"/>
        <path d="M35 55 L10 70 L35 85 L60 70 Z" fill="#7B1FA2" fillOpacity="0.9"/>
        <path d="M35 25 L10 40 L35 55 L35 25 Z" fill="#303F9F" fillOpacity="0.9"/>
        <path d="M60 10 L85 25 L60 40 L35 25 Z" fill="#4FC3F7" fillOpacity="0.9"/>
        <path d="M85 55 L110 70 L85 85 L60 70 Z" fill="#F44336" fillOpacity="0.9"/>
        <path d="M85 25 L110 40 L85 55 L85 25 Z" fill="#FFEB3B" fillOpacity="0.9"/>
        <ellipse cx="60" cy="110" rx="40" ry="5" fill="#000000" fillOpacity="0.2"/>
      </g>
    </svg>
  ),
};
