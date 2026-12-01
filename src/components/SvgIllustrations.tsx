import React from 'react';

export const PatioLandmarkSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-full drop-shadow-sm',
}) => (
  <svg className={className} fill="none" viewBox="0 0 80 80" aria-hidden="true">
    <rect fill="#ffffff" height="48" rx="6" stroke="#d9d6ff" strokeWidth="2" width="60" x="10" y="22" />
    <path d="M26 70 V42 C26 32 54 32 54 42 V70 Z" fill="#ffdea5" stroke="#fcbf3b" strokeWidth="2" />
    <path d="M6 24 L40 8 L74 24 Z" fill="#ba1a1a" />
    <circle cx="18" cy="36" fill="#00723b" r="4" />
    <circle cx="18" cy="34" fill="#ba1a1a" r="2.5" />
    <circle cx="62" cy="36" fill="#00723b" r="4" />
    <circle cx="62" cy="34" fill="#ba1a1a" r="2.5" />
    <polygon fill="#b8851b" points="14,70 22,70 20,62 16,62" />
    <circle cx="18" cy="59" fill="#71dc92" r="5" />
  </svg>
);

export const DonEuroWalkingSvg: React.FC<{ className?: string }> = ({
  className = 'w-20 h-22 drop-shadow-md',
}) => (
  <svg className={className} fill="none" viewBox="0 0 80 88" aria-hidden="true">
    <ellipse cx="40" cy="18" fill="#2b2a5c" rx="24" ry="5" />
    <rect fill="#161446" height="11" rx="2" width="28" x="26" y="7" />
    <rect fill="#ba1a1a" height="3" width="28" x="26" y="14" />
    <circle cx="40" cy="46" fill="#fcbf3b" r="22" stroke="#b8851b" strokeWidth="3" />
    <circle cx="40" cy="46" fill="#ffdea5" opacity="0.45" r="17" />
    <circle cx="33" cy="42" fill="#ffffff" r="5.5" stroke="#161446" strokeWidth="2" />
    <circle cx="47" cy="42" fill="#ffffff" r="5.5" stroke="#161446" strokeWidth="2" />
    <line stroke="#161446" strokeWidth="2" x1="38.5" x2="41.5" y1="42" y2="42" />
    <circle cx="33" cy="42" fill="#161446" r="2" />
    <circle cx="47" cy="42" fill="#161446" r="2" />
    <path d="M31 51 Q36 47 40 50 Q44 47 49 51 Q44 54 40 51 Q36 54 31 51 Z" fill="#5d4200" />
    <rect fill="#1f5fbf" height="18" rx="2" stroke="#161446" strokeWidth="1.5" width="14" x="55" y="46" />
    <rect fill="#8df9ac" height="4" width="10" x="57" y="48" />
    <circle cx="59" cy="55" fill="#ffffff" r="1" />
    <circle cx="62" cy="55" fill="#ffffff" r="1" />
    <circle cx="65" cy="55" fill="#ffffff" r="1" />
    <circle cx="59" cy="59" fill="#ffffff" r="1" />
    <circle cx="62" cy="59" fill="#ffffff" r="1" />
    <circle cx="65" cy="59" fill="#ffffff" r="1" />
    <path d="M33 67 L29 79" stroke="#5d4200" strokeLinecap="round" strokeWidth="3.5" />
    <path d="M47 67 L52 78" stroke="#5d4200" strokeLinecap="round" strokeWidth="3.5" />
    <ellipse cx="27" cy="80" fill="#161446" rx="5" ry="2.5" />
    <ellipse cx="54" cy="79" fill="#161446" rx="5" ry="2.5" />
  </svg>
);

export const DonEuroCheeringSvg: React.FC<{ className?: string }> = ({
  className = 'w-10 h-10',
}) => (
  <svg className={className} fill="none" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="34" fill="#FCBF3B" r="22" stroke="#7B5800" strokeWidth="3" />
    <circle cx="32" cy="34" fill="#FFDEA5" r="17" />
    <path d="M24 30 C25 27, 28 27, 29 30" stroke="#271900" strokeLinecap="round" strokeWidth="2.5" />
    <path d="M35 30 C36 27, 39 27, 40 30" stroke="#271900" strokeLinecap="round" strokeWidth="2.5" />
    <path d="M25 38 C28 43, 36 43, 39 38" stroke="#271900" strokeLinecap="round" strokeWidth="2.5" />
    <path d="M12 28 L6 18" stroke="#7B5800" strokeLinecap="round" strokeWidth="3.5" />
    <path d="M52 28 L58 18" stroke="#7B5800" strokeLinecap="round" strokeWidth="3.5" />
    <path d="M22 14 L26 8 L32 12 L38 8 L42 14 Z" fill="#1F5FBF" stroke="#161446" strokeWidth="2" />
  </svg>
);

export const HotelLandmarkSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg className={className} fill="none" viewBox="0 0 64 64" aria-hidden="true">
    <rect fill="#ffffff" height="42" rx="4" stroke="#d9d6ff" strokeWidth="2" width="44" x="10" y="16" />
    <path d="M8 18 L32 6 L56 18 Z" fill="#1f5fbf" />
    <rect fill="#aec6ff" height="10" rx="4" width="8" x="17" y="24" />
    <rect fill="#aec6ff" height="10" rx="4" width="8" x="39" y="24" />
    <rect fill="#fcbf3b" height="18" rx="6" width="12" x="26" y="40" />
  </svg>
);

export const HikingLandmarkSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg className={className} fill="none" viewBox="0 0 96 80" aria-hidden="true">
    <path d="M4 68 Q28 24 52 52 Q72 28 92 68 Z" fill="#8df9ac" stroke="#00723b" strokeWidth="2" />
    <path d="M34 68 Q46 56 42 46 Q40 40 50 36" fill="none" stroke="#ffdea5" strokeLinecap="round" strokeWidth="4" />
    <ellipse cx="22" cy="48" fill="#00572b" rx="6" ry="11" />
    <rect fill="#5d4200" height="7" width="2" x="21" y="57" />
    <ellipse cx="74" cy="44" fill="#00723b" rx="7" ry="12" />
    <rect fill="#5d4200" height="8" width="2" x="73" y="54" />
  </svg>
);

export const VaultLockSvg: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg className={className} fill="none" viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" fill="#c2c6d4" r="18" stroke="#737784" strokeWidth="2.5" />
    <circle cx="24" cy="24" fill="#737784" r="6" />
    <line stroke="#424752" strokeLinecap="round" strokeWidth="2.5" x1="24" x2="24" y1="10" y2="38" />
    <line stroke="#424752" strokeLinecap="round" strokeWidth="2.5" x1="10" x2="38" y1="24" y2="24" />
    <circle cx="24" cy="24" fill="#fcbf3b" r="2.5" />
  </svg>
);

export const AuditorCharacterSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-full drop-shadow-md',
}) => (
  <svg className={className} fill="none" viewBox="0 0 96 128" aria-hidden="true">
    <rect fill="#424752" height="62" rx="4" stroke="#161446" strokeWidth="2" width="40" x="28" y="48" />
    <polygon fill="#ba1a1a" points="48,50 44,72 48,78 52,72" />
    <rect fill="#e2dfff" height="32" rx="3" stroke="#161446" strokeWidth="2" width="34" x="31" y="14" />
    <rect fill="#ffffff" height="9" rx="1.5" stroke="#161446" strokeWidth="2.5" width="12" x="34" y="23" />
    <rect fill="#ffffff" height="9" rx="1.5" stroke="#161446" strokeWidth="2.5" width="12" x="50" y="23" />
    <line stroke="#161446" strokeWidth="2.5" x1="46" x2="50" y1="27" y2="27" />
    <circle cx="40" cy="27.5" fill="#161446" r="2" />
    <circle cx="56" cy="27.5" fill="#161446" r="2" />
    <line stroke="#161446" strokeLinecap="round" strokeWidth="2" x1="41" x2="55" y1="39" y2="39" />
    <g transform="rotate(-14 26 78)">
      <rect fill="#ffdad6" height="16" rx="2" stroke="#ba1a1a" strokeWidth="2" width="46" x="4" y="68" />
      <text
        fill="#ba1a1a"
        fontFamily="Nunito Sans, sans-serif"
        fontSize="8.5"
        fontWeight="900"
        textAnchor="middle"
        x="27"
        y="79"
      >
        OVERDUE
      </text>
    </g>
  </svg>
);

export const BloomingPotSvg: React.FC<{ className?: string }> = ({
  className = 'w-16 h-20',
}) => (
  <svg aria-label="Córdoba-blue flower pot with a blooming flower" className={className} viewBox="0 0 80 96">
    <path d="M40 44 C40 32, 38 26, 40 18" fill="none" stroke="#00723b" strokeLinecap="round" strokeWidth="4" />
    <path d="M40 34 C30 30, 26 24, 32 20 C36 22, 39 28, 40 34 Z" fill="#71dc92" />
    <path d="M40 30 C50 26, 54 20, 48 16 C44 18, 41 24, 40 30 Z" fill="#00723b" />
    <circle cx="40" cy="16" fill="#fcbf3b" r="8" />
    <circle cx="32" cy="14" fill="#ffdea5" r="5" />
    <circle cx="48" cy="14" fill="#ffdea5" r="5" />
    <circle cx="40" cy="8" fill="#ffdea5" r="5" />
    <circle cx="40" cy="16" fill="#7b5800" r="4" />
    <path d="M20 44 L60 44 L54 84 C53 87, 50 88, 47 88 L33 88 C30 88, 27 87, 26 84 Z" fill="#1f5fbf" />
    <rect fill="#00479c" height="8" rx="4" width="48" x="16" y="40" />
    <circle cx="40" cy="64" fill="#d8e2ff" opacity="0.6" r="5" />
  </svg>
);

export const AzulejoPatternSvg: React.FC<{ id?: string; strokeColor?: string; dotColor?: string }> = ({
  id = 'azulejo-pattern',
  strokeColor = '#fcbf3b',
  dotColor = '#aec6ff',
}) => (
  <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" aria-hidden="true">
    <defs>
      <pattern height="40" id={id} patternUnits="userSpaceOnUse" width="40">
        <path d="M20 0 L40 20 L20 40 L0 20 Z" fill="none" stroke={strokeColor} strokeWidth="1.5" />
        <circle cx="20" cy="20" fill={dotColor} r="4" />
      </pattern>
    </defs>
    <rect fill={`url(#${id})`} height="100%" width="100%" />
  </svg>
);
