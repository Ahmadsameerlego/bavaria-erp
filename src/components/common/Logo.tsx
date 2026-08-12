import React from 'react';

interface LogoProps {
  variant?: 'full' | 'mark' | 'horizontal';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  lightOnDark?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  lightOnDark = true,
  className = ''
}) => {
  // Dimensions
  const sizeDimensions = {
    sm: { height: 32, emblemSize: 28, fontSize: 'text-base' },
    md: { height: 42, emblemSize: 36, fontSize: 'text-xl' },
    lg: { height: 56, emblemSize: 50, fontSize: 'text-2xl' },
    xl: { height: 90, emblemSize: 80, fontSize: 'text-4xl' }
  }[size];

  const primaryColor = lightOnDark ? '#F3EEE4' : '#5A0718';
  const subtitleColor = lightOnDark ? 'rgba(243, 238, 228, 0.7)' : 'rgba(90, 7, 24, 0.7)';

  // SVG Architectural Ribbon Emblem (Reproduction of reference image crest)
  const Emblem = ({ size = 36 }: { size?: number }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 hover:scale-105"
    >
      {/* Outer subtle guideline ring */}
      <circle cx="50" cy="50" r="48" stroke={primaryColor} strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="3 3" />
      
      {/* Organic Architectural Pillars / Flowing L-Ribbon */}
      <path
        d="M38 72 C38 48, 42 35, 48 20 C50 15, 54 18, 52 24 C48 35, 45 48, 45 70 C45 74, 38 76, 38 72 Z"
        fill={primaryColor}
      />
      <path
        d="M48 70 C48 45, 54 30, 60 15 C62 10, 66 14, 64 20 C58 35, 54 48, 54 68 C54 75, 62 70, 76 80 C80 83, 75 88, 70 85 C58 78, 48 78, 48 70 Z"
        fill={primaryColor}
      />
    </svg>
  );

  // Full Circular Badge / Emblem Seal (Direct homage to attached reference photo)
  if (variant === 'full') {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <svg
          width={sizeDimensions.emblemSize * 2.2}
          height={sizeDimensions.emblemSize * 2.2}
          viewBox="0 0 200 200"
          className="select-none"
        >
          <defs>
            <path
              id="textCircle"
              d="M 100, 100 m -78, 0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
            />
          </defs>
          
          {/* Outer Ring */}
          <circle cx="100" cy="100" r="92" stroke={primaryColor} strokeWidth="1.2" strokeOpacity="0.4" fill="none" />
          
          {/* Circular Architectural Text */}
          <text fill={primaryColor} fontSize="9.5" letterSpacing="4.5" className="uppercase font-light">
            <textPath href="#textCircle" startOffset="0%">
              ARCHITECTURE - INTERIOR DESIGN - DECORATIONS -
            </textPath>
          </text>
          
          {/* Central Logo Emblem */}
          <g transform="translate(50, 50) scale(1.0)">
            <path
              d="M38 72 C38 48, 42 35, 48 20 C50 15, 54 18, 52 24 C48 35, 45 48, 45 70 C45 74, 38 76, 38 72 Z"
              fill={primaryColor}
            />
            <path
              d="M48 70 C48 45, 54 30, 60 15 C62 10, 66 14, 64 20 C58 35, 54 48, 54 68 C54 75, 62 70, 76 80 C80 83, 75 88, 70 85 C58 78, 48 78, 48 70 Z"
              fill={primaryColor}
            />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'mark') {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <Emblem size={sizeDimensions.emblemSize} />
      </div>
    );
  }

  // Horizontal variant (default)
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <Emblem size={sizeDimensions.emblemSize} />
      <div className="flex flex-col">
        <span
          className={`font-serif tracking-widest leading-none font-semibold ${sizeDimensions.fontSize}`}
          style={{ color: primaryColor, letterSpacing: '0.18em' }}
        >
          LUXNEST
        </span>
        <span
          className="text-[9px] font-sans tracking-wider uppercase mt-1"
          style={{ color: subtitleColor, letterSpacing: '0.12em' }}
        >
          Architecture & Interior Design
        </span>
      </div>
    </div>
  );
};
