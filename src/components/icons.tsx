import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" {...props}>
      <defs>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#000000" floodOpacity="0.15" />
        </filter>
      </defs>
      <g filter="url(#shadow)">
        {/* Top Surface (Light Blue) */}
        <path d="M60 10 L85 25 L60 40 L35 25 Z" fill="#4FC3F7"/>
        {/* Right Surfaces (Red, Yellow) */}
        <path d="M85 25 L110 40 L110 70 L85 85 L85 25 Z" fill="#F44336"/>
        <path d="M85 85 L60 100 L60 40 L85 25 L85 85 Z" fill="#FFEB3B"/>
        {/* Left Surfaces (Dark Blue, Purple) */}
        <path d="M35 25 L10 40 L10 70 L35 85 L35 25 Z" fill="#303F9F"/>
        <path d="M35 85 L60 100 L60 40 L35 25 L35 85 Z" fill="#7B1FA2"/>
        {/* Bottom Surface (Orange) */}
        <path d="M60 100 L85 85 L110 70 L60 110 L10 70 L35 85 Z" fill="#FF9800" opacity="0"/>
         <path d="M35 85 L10 70 L60 110 L110 70 L85 85 L60 100 Z" fill="#FF9800"/>
      </g>
    </svg>
  ),
};
