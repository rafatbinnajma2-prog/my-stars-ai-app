import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <g transform="translate(0, -5) scale(0.9)">
        {/* Top face */}
        <path d="M50 10 L25 25 L50 40 L75 25 Z" fill="#FBB03B" opacity="0.9" transform="translate(0, 5)"/>
        <path d="M50 40 L75 25 L50 10 Z" fill="#F7931E" opacity="0.9" transform="translate(0, 5)"/>
        <path d="M50 10 L25 25 L50 40 L75 25 Z" fill="url(#gradTop)" transform="translate(0, 5)"/>

        {/* Left face */}
        <path d="M22 28 L2 43 L22 58 L42 43 Z" fill="#28256A" opacity="0.9" transform="translate(5, 10)"/>
        <path d="M22 58 L2 43 L22 28 Z" fill="#0071BC" opacity="0.9" transform="translate(5, 10)"/>
        <path d="M22 28 L2 43 L22 58 L42 43 Z" fill="url(#gradLeft)" transform="translate(5, 10)"/>

        {/* Right face */}
        <path d="M53 43 L73 58 L93 43 L73 28 Z" fill="#DA1E3C" opacity="0.9" transform="translate(-5, 10)"/>
        <path d="M53 43 L73 28 L73 58 Z" fill="#F15A24" opacity="0.9" transform="translate(-5, 10)"/>
        <path d="M53 43 L73 58 L93 43 L73 28 Z" fill="url(#gradRight)" transform="translate(-5, 10)"/>
      </g>
      <defs>
        <linearGradient id="gradTop" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{stopColor: '#FBB03B', stopOpacity: 0.8}} />
          <stop offset="100%" style={{stopColor: '#F7931E', stopOpacity: 0.8}} />
        </linearGradient>
        <linearGradient id="gradLeft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{stopColor: '#0071BC', stopOpacity: 0.8}} />
          <stop offset="100%" style={{stopColor: '#28256A', stopOpacity: 0.8}} />
        </linearGradient>
        <linearGradient id="gradRight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{stopColor: '#F15A24', stopOpacity: 0.8}} />
          <stop offset="100%" style={{stopColor: '#DA1E3C', stopOpacity: 0.8}} />
        </linearGradient>
      </defs>
    </svg>
  ),
};