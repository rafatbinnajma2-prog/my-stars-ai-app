import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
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
    
    {/* Bottom-left face */}
    <path fill="#6C4CE3" d="M30,54 L5,69 L30,84 L55,69 L30,54 Z" />
    <path fill="#28256A" d="M30,54 L55,69 L30,84 L30,54 Z" />

    {/* Bottom-right face */}
    <path fill="#F15A24" d="M59,69 L84,84 L109,69 L84,54 L59,69 Z" />
    <path fill="#DA1E3C" d="M59,69 L84,54 L109,69 L59,69 Z" />

    {/* Bottom face */}
    <path fill="#46A3D9" d="M57.5,71.5 L32.5,86.5 L57.5,101.5 L82.5,86.5 L57.5,71.5 Z" />
    <path fill="#0071BC" d="M57.5,71.5 L82.5,86.5 L57.5,101.5 L57.5,71.5 Z" />
  </g>
</svg>
  ),
};
