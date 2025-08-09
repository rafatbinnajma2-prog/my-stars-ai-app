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
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor" {...props}>
      <path d="M62.5,22.7L75,30.2v15l-12.5,7.5v15L50,75.2l-12.5-7.5v-15L25,45.2v-15l12.5-7.5V10.2L50,2.7l12.5,7.5V22.7z M37.5,51.8v10l12.5,7.5l12.5-7.5v-10L62.5,44.3V34.3l-12.5-7.5l-12.5,7.5v10L37.5,51.8z" />
    </svg>
  ),
  logoOption2: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor" {...props}>
      <path d="M50,2.5L6.7,26.2v47.5L50,97.5l43.3-23.8V26.2L50,2.5z M43.3,85.4V64.6L22.5,54.2v20.8L43.3,85.4z M15,49.2l20.8,10.4v20.8 l-20.8-10.4V49.2z M22.5,45.8L43.3,35.4V14.6L22.5,25V45.8z M15,20.8l20.8-10.4v20.8L15,41.7V20.8z M50,42.1L29.2,52.5L50,62.9 l20.8-10.4L50,42.1z M56.7,14.6v20.8L77.5,45.8V25L56.7,14.6z M56.7,64.6v20.8l20.8-10.4V54.2L56.7,64.6z M85,70.1L64.2,80.5V59.7 l20.8-10.4V70.1z M85,41.7L64.2,52.1V31.3L85,20.8V41.7z"/>
    </svg>
  ),
  logoOption3: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor" {...props}>
      <path d="M84.4,31.3L50,10.6L15.6,31.3v41.3L50,93.1l34.4-20.6V31.3z M71.9,64.4L50,77L28.1,64.4V39.4L50,26.9l21.9,12.5V64.4z"/>
    </svg>
  ),
  logoOption4: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="5" {...props}>
      <path d="M50 97.5L6.7 73.8V26.2L50 2.5l43.3 23.7v47.6L50 97.5z" />
      <path d="M28.1 39.4L50 26.9l21.9 12.5-21.9 12.5L28.1 39.4zM28.1 39.4v25l21.9 12.5v-25L28.1 39.4zM50 51.9l21.9-12.5v25L50 76.9v-25z" fill="currentColor" />
    </svg>
  ),
  logoOption5: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor" {...props}>
      <path d="M50,2.5L6.7,26.2v47.5L50,97.5l43.3-23.8V26.2L50,2.5z M31.2,73.8V43.8h-15V26.2h37.5v47.5h15v-47.5h-15V45h15V26.2h15v47.5H68.8V26.2H52.5v47.5H31.2z"/>
      <path d="M43.8,43.8h-12.5V30h12.5V43.8z M68.8,43.8H56.2V30h12.5V43.8z"/>
    </svg>
  ),
  logoOption6: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props} fill="none" stroke="currentColor" strokeWidth="5">
      <path d="M15,35V75h40V35H15z M35,75V35 M55,55H15" stroke="currentColor" fill="none"/>
      <path d="M35,15l20,20V15H35z" stroke="currentColor"/>
      <path d="M75,35,55,55V75h20V35H75z" stroke="currentColor"/>
      <circle cx="35" cy="55" r="10" stroke="currentColor"/>
    </svg>
  ),
  logoOption7: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor" {...props}>
      <path d="M15,35.2V75h20V55.2H15z M55,35.2v20H35v20H15v-40H55z"/>
      <path d="M35,15.2l20,20V15.2H35z M75,35.2V15.2H55l-20,20H75z M75,55.2h-20V35.2h40v20H75z"/>
      <path d="M55,75h20V55.2H55V75z"/>
    </svg>
  ),
  logoOption8: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor" {...props}>
      <path d="M50,97.5L6.7,73.8V26.2L50,2.5l43.3,23.8V73.8L50,97.5z M31.2,66.2h37.5V56.2h-25v-10h25V36.2h-25v-10h25V16.2H31.2V66.2z"/>
    </svg>
  ),
};
