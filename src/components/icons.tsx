import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 98" {...props}>
      <g>
        {/* Top Face - Slightly up */}
        <path fill="#f3732a" fillOpacity="0.7" d="M54 0 L28 15 L54 30 L80 15 L54 0Z"/>
        {/* Left Face - Slightly left */}
        <path fill="#6c4ce3" fillOpacity="0.7" d="M26 17 L0 32 L26 47 L52 32 L26 17Z"/>
        {/* Right Face - Slightly right */}
        <path fill="#fcdb1f" fillOpacity="0.7" d="M56 32 L82 47 L108 32 L82 17 L56 32Z"/>
        {/* Bottom Left Face - Slightly left and down */}
        <path fill="#28256a" fillOpacity="0.7" d="M26 51 L0 66 L26 81 L52 66 L26 51Z"/>
        {/* Bottom Right Face - Slightly right and down */}
        <path fill="#da1e3c" fillOpacity="0.7" d="M56 66 L82 81 L108 66 L82 51 L56 66Z"/>
        {/* Bottom Face - Slightly down */}
        <path fill="#46a3d9" fillOpacity="0.7" d="M54 68 L28 83 L54 98 L80 83 L54 68Z"/>
      </g>
    </svg>
  ),
};
