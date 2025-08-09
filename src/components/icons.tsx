import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 86.6" {...props}>
      <g opacity="0.8">
        <path fill="#6c4ce3" d="M50 0L25 14.43v28.87L0 57.73l25 14.44L50 86.6l25-14.43V43.3L50 28.87 25 43.3v-14.44L50 14.43 75 28.87v14.43L50 57.73l25-14.43L100 28.87 75 14.43 50 0z"/>
        <path fill="#46a3d9" d="M50 28.87L25 43.3v14.43L50 72.17l25-14.44V43.3L50 28.87z"/>
        <path fill="#f3732a" d="M25 14.43L0 28.87l25 14.43v28.87l-25-14.44v-28.87L25 14.43z"/>
        <path fill="#fcdb1f" d="M75 14.43l25 14.44-25 14.43v28.87l25-14.43v-28.87L75 14.43z"/>
        <path fill="#da1e3c" d="M75 43.3l25 14.43L75 72.17V43.3z"/>
        <path fill="#28256a" d="M25 43.3l-25 14.44L25 72.17V43.3z"/>
      </g>
    </svg>
  ),
};