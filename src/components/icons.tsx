import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" {...props}>
      <rect width="256" height="256" fill="none"/>
      <path d="M180.1,208H75.9a16,16,0,0,1-13.8-8.1L25.9,136a16,16,0,0,1,0-16l36.2-63.9A16,16,0,0,1,75.9,48h104.2a16,16,0,0,1,13.8,8.1L230.1,120a16,16,0,0,1,0,16l-36.2,63.9A16,16,0,0,1,180.1,208Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"/>
      <path d="M128,128l44-24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"/>
      <path d="M128,128V80L84,56" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"/>
      <path d="M128,128,84,152" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"/>
    </svg>
  ),
};
