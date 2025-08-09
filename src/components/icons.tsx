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
  logoOption1: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <path d="M50 2.5L95.5 28.25V79.75L50 105.5L4.5 79.75V28.25L50 2.5Z" fill="hsl(var(--primary))" stroke="hsl(var(--primary))" strokeWidth="5" />
      <path d="M50 2.5L95.5 28.25L50 54L4.5 28.25Z" fill="hsl(var(--primary-foreground))" opacity="0.3" />
      <path d="M4.5 28.25V79.75L50 105.5V54Z" fill="hsl(var(--primary-foreground))" opacity="0.5" />
      <path d="M95.5 28.25V79.75L50 105.5V54Z" fill="hsl(var(--primary-foreground))" opacity="0.2" />
    </svg>
  ),
  logoOption2: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <path d="M50,15 L15,35 L15,75 L50,95 L85,75 L85,35 Z" fill="none" stroke="hsl(var(--primary))" strokeWidth="5"/>
      <path d="M15,35 L50,55 L85,35" fill="none" stroke="hsl(var(--primary))" strokeWidth="5"/>
      <path d="M50,55 L50,95" fill="none" stroke="hsl(var(--primary))" strokeWidth="5"/>
      <path d="M50,15 L15,35" fill="none" stroke="hsl(var(--primary))" strokeWidth="5"/>
      <path d="M50,15 L85,35" fill="none" stroke="hsl(var(--primary))" strokeWidth="5"/>
    </svg>
  ),
  logoOption3: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <path d="M50 5L95 30V80L50 105L5 80V30L50 5Z" fill="hsl(var(--primary))" strokeWidth="0" />
      <path d="M50 5L95 30L50 55L5 30Z" fill="hsl(var(--primary-foreground))" opacity="0.5" />
      <path d="M5 30L5 80L50 105L50 55Z" fill="hsl(var(--primary-foreground))" opacity="0.7" />
      <path d="M95 30L95 80L50 105L50 55Z" fill="hsl(var(--primary-foreground))" opacity="0.3" />
    </svg>
  ),
  logoOption4: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 114 103" {...props}>
      <g>
        {/* Top face */}
        <path fill="#FBB03B" d="M57.5,3.5 L32.5,18.5 L57.5,33.5 L82.5,18.5 L57.5,3.5 Z" />
        <path fill="#F7931E" d="M57.5,33.5 L82.5,18.5 L57.5,3.5 L57.5,33.5 Z" />

        {/* Left face */}
        <path fill="#0071BC" d="M30,21 L5,36 L30,51 L55,36 L30,21 Z" />
        <path fill="#28256A" d="M30,51 L5,36 L30,21 L30,51 Z" />

        {/* Right face */}
        <path fill="#F15A24" d="M59,36 L84,51 L109,36 L84,21 L59,36 Z" />
        <path fill="#DA1E3C" d="M59,36 L84,21 L84,51 L59,36 Z" />
      </g>
    </svg>
  ),
  logoOption5: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
      <path d="M50 15L85 35 85 75 50 95 15 75 15 35Z" fill="currentColor"/>
    </svg>
  ),
  logoOption6: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 114 103" {...props}>
      <g>
        {/* Top face */}
        <path fill="#FBB03B" d="M57.5,3.5 L32.5,18.5 L57.5,33.5 L82.5,18.5 L57.5,3.5 Z" />
        <path fill="#F7931E" d="M57.5,33.5 L82.5,18.5 L57.5,3.5 L57.5,33.5 Z" />
        {/* Left face */}
        <path fill="#28256A" d="M30,21 L5,36 L30,51 L55,36 L30,21 Z" />
        <path fill="#0071BC" d="M30,51 L5,36 L30,21 L30,51 Z" />
        {/* Right face */}
        <path fill="#DA1E3C" d="M59,36 L84,51 L109,36 L84,21 L59,36 Z" />
        <path fill="#F15A24" d="M59,36 L84,21 L84,51 L59,36 Z" />
      </g>
    </svg>
  ),
  logoOption7: (props: SVGProps<SVGSVGElement>) => (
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
  )
};
