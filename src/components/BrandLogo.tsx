import React from 'react';

interface BrandLogoProps {
  color?: string;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ color = '#38bdf8', className = 'w-9 h-9' }) => {
  return (
    <div className={`relative ${className} shrink-0 flex items-center justify-center group/logo`}>
      {/* Ambient background bloom */}
      <div
        className="absolute inset-0 rounded-xl blur-md opacity-40 group-hover/logo:opacity-80 transition-opacity"
        style={{ backgroundColor: color }}
      />

      {/* Cyber Geometric Isometric Logo Mark */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 drop-shadow-md transition-transform duration-300 group-hover/logo:scale-110"
      >
        {/* Outer Hexagon Shield */}
        <polygon
          points="22,3 39,12 39,32 22,41 5,32 5,12"
          fill="#09090b"
          stroke={color}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Angular Geometric "M" Monogram & Vertex Vectors */}
        <path
          d="M12 28V16L22 25L32 16V28"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Dynamic Center Node / Cyber Core */}
        <circle cx="22" cy="25" r="2.2" fill={color} />
        <circle cx="22" cy="11" r="1.5" fill={color} />
        <circle cx="12" cy="16" r="1.5" fill="#ffffff" />
        <circle cx="32" cy="16" r="1.5" fill="#ffffff" />
      </svg>
    </div>
  );
};
