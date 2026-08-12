import React from 'react';

interface LogoProps {
  variant?: 'full' | 'mark' | 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  lightOnDark?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  lightOnDark = false,
  className = ''
}) => {
  // Color tokens
  const tealColor = '#008B8B';
  const tealLightColor = '#14B8A6';
  const darkColor = lightOnDark ? '#F8FAFC' : '#111827';
  const primaryTeal = lightOnDark ? tealLightColor : tealColor;
  const subtitleColor = lightOnDark ? 'rgba(248, 250, 252, 0.85)' : '#1E293B';

  // Size dimensions map
  const sizeDimensions = {
    sm: { emblemSize: 32, fontSize: 'text-sm', subSize: 'text-[9px]', badgeSize: 80 },
    md: { emblemSize: 44, fontSize: 'text-lg', subSize: 'text-[11px]', badgeSize: 120 },
    lg: { emblemSize: 64, fontSize: 'text-2xl', subSize: 'text-[13px]', badgeSize: 180 },
    xl: { emblemSize: 96, fontSize: 'text-4xl', subSize: 'text-[16px]', badgeSize: 260 }
  }[size];

  // Vector SVG Emblem Mark (The stylized geometric 'B')
  const Emblem = ({ size = 44 }: { size?: number }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 hover:scale-105"
    >
      {/* Vertical Parallel Teal Lines (Left Bar of B) */}
      <rect x="15" y="15" width="8" height="110" rx="4" fill={primaryTeal} />
      <rect x="31" y="15" width="8" height="110" rx="4" fill={primaryTeal} />
      <rect x="47" y="15" width="8" height="110" rx="4" fill={primaryTeal} />

      {/* 3 Bottom Figures / Dots */}
      <circle cx="19" cy="137" r="5" fill={primaryTeal} />
      <path d="M15 144 C15 141, 23 141, 23 144 L21 150 L17 150 Z" fill={primaryTeal} />
      
      <circle cx="35" cy="137" r="6" fill={primaryTeal} />
      <path d="M30 145 C30 141, 40 141, 40 145 L37 152 L33 152 Z" fill={primaryTeal} />

      <circle cx="51" cy="137" r="7" fill={primaryTeal} />
      <path d="M45 146 C45 141, 57 141, 57 146 L54 154 L48 154 Z" fill={primaryTeal} />

      {/* Top Loop (Teal & Dark Charcoal Arch with Keyhole) */}
      <path
        d="M 47 15 L 80 15 C 112 15, 126 32, 126 50 C 126 68, 112 85, 80 85 L 60 85 L 60 74 L 80 74 C 98 74, 110 63, 110 50 C 110 37, 98 26, 80 26 L 47 26 Z"
        fill={primaryTeal}
      />

      {/* Inner Dark Arch with Keyhole */}
      <path
        d="M 60 34 L 80 34 C 92 34, 98 42, 98 50 C 98 58, 92 66, 80 66 L 60 66 Z"
        fill={darkColor}
      />

      {/* Keyhole / Pinhole Notch cutout inside top arch */}
      <circle cx="80" cy="50" r="5.5" fill={primaryTeal} />
      <polygon points="77.5,50 82.5,50 85.5,56 74.5,56" fill={primaryTeal} />

      {/* Bottom Bold Loop (Dark Sweeping B-curve) */}
      <path
        d="M 47 92 L 75 92 C 115 92, 135 110, 130 135 C 126 157, 100 168, 60 168 C 40 168, 28 164, 15 156 C 13 154, 15 150, 18 150 C 30 156, 42 157, 60 157 C 88 157, 114 148, 115 131 C 117 113, 102 101, 75 101 L 47 101 Z"
        fill={darkColor}
      />
    </svg>
  );

  // Full Circular Badge Variant (Reference Photo Faithful Seal)
  if (variant === 'full') {
    return (
      <div className={`relative inline-flex items-center justify-center ${className}`}>
        <svg
          width={sizeDimensions.badgeSize}
          height={sizeDimensions.badgeSize}
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="select-none drop-shadow-md"
        >
          {/* Outer Border Ring */}
          <circle cx="150" cy="150" r="142" stroke={primaryTeal} strokeWidth="3.5" fill="none" />

          {/* Central Logo Emblem */}
          <g transform="translate(70, 45) scale(0.95)">
            <rect x="15" y="15" width="8" height="110" rx="4" fill={primaryTeal} />
            <rect x="31" y="15" width="8" height="110" rx="4" fill={primaryTeal} />
            <rect x="47" y="15" width="8" height="110" rx="4" fill={primaryTeal} />

            <circle cx="19" cy="137" r="5" fill={primaryTeal} />
            <path d="M15 144 C15 141, 23 141, 23 144 L21 150 L17 150 Z" fill={primaryTeal} />
            <circle cx="35" cy="137" r="6" fill={primaryTeal} />
            <path d="M30 145 C30 141, 40 141, 40 145 L37 152 L33 152 Z" fill={primaryTeal} />
            <circle cx="51" cy="137" r="7" fill={primaryTeal} />
            <path d="M45 146 C45 141, 57 141, 57 146 L54 154 L48 154 Z" fill={primaryTeal} />

            <path d="M 47 15 L 80 15 C 112 15, 126 32, 126 50 C 126 68, 112 85, 80 85 L 60 85 L 60 74 L 80 74 C 98 74, 110 63, 110 50 C 110 37, 98 26, 80 26 L 47 26 Z" fill={primaryTeal} />
            <path d="M 60 34 L 80 34 C 92 34, 98 42, 98 50 C 98 58, 92 66, 80 66 L 60 66 Z" fill={darkColor} />
            <circle cx="80" cy="50" r="5.5" fill={primaryTeal} />
            <polygon points="77.5,50 82.5,50 85.5,56 74.5,56" fill={primaryTeal} />

            <path d="M 47 92 L 75 92 C 115 92, 135 110, 130 135 C 126 157, 100 168, 60 168 C 40 168, 28 164, 15 156 C 13 154, 15 150, 18 150 C 30 156, 42 157, 60 157 C 88 157, 114 148, 115 131 C 117 113, 102 101, 75 101 L 47 101 Z" fill={darkColor} />
          </g>

          {/* Typography - BAVARIA */}
          <text
            x="150"
            y="226"
            textAnchor="middle"
            fill={primaryTeal}
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontWeight="800"
            fontSize="28"
            letterSpacing="8"
          >
            BAVARIA
          </text>
          {/* Geometric dots on 'A's */}
          <circle cx="95" cy="207" r="2" fill={primaryTeal} />
          <circle cx="178" cy="207" r="2" fill={primaryTeal} />

          {/* Typography Subtitle - INNOVATIONS DESIGNS . BID */}
          <text
            x="150"
            y="248"
            textAnchor="middle"
            fill={darkColor}
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontWeight="600"
            fontSize="11.5"
            letterSpacing="1.8"
          >
            INNOVATIONS DESIGNS . BID
          </text>
        </svg>
      </div>
    );
  }

  // Icon Mark only
  if (variant === 'mark') {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <Emblem size={sizeDimensions.emblemSize} />
      </div>
    );
  }

  // Vertical Variant
  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center text-center select-none gap-2 ${className}`}>
        <Emblem size={sizeDimensions.emblemSize * 1.3} />
        <div className="flex flex-col items-center">
          <span
            className={`font-sans tracking-[0.25em] font-extrabold uppercase leading-none ${sizeDimensions.fontSize}`}
            style={{ color: primaryTeal }}
          >
            BAVARIA
          </span>
          <span
            className={`font-sans tracking-[0.15em] font-semibold uppercase mt-1 ${sizeDimensions.subSize}`}
            style={{ color: subtitleColor }}
          >
            INNOVATIONS DESIGNS . BID
          </span>
        </div>
      </div>
    );
  }

  // Horizontal variant (default)
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <Emblem size={sizeDimensions.emblemSize} />
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5 leading-none">
          <span
            className={`font-sans tracking-[0.22em] font-extrabold uppercase ${sizeDimensions.fontSize}`}
            style={{ color: primaryTeal }}
          >
            BAVARIA
          </span>
        </div>
        <span
          className={`font-sans tracking-[0.14em] font-semibold uppercase mt-1 leading-none ${sizeDimensions.subSize}`}
          style={{ color: subtitleColor }}
        >
          INNOVATIONS DESIGNS . BID
        </span>
      </div>
    </div>
  );
};
