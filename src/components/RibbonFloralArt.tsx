import React from 'react';

export function TopSatinRibbonBow({className = ''}: {className?: string}) {
  return (
    <div className={`w-full overflow-hidden select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 420 120"
        className="w-full h-auto block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ribbonBandLeft" x1="0" y1="20" x2="210" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1B1816" />
            <stop offset="55%" stopColor="#2D2724" />
            <stop offset="100%" stopColor="#161311" />
          </linearGradient>
          <linearGradient id="ribbonBandRight" x1="210" y1="38" x2="420" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#161311" />
            <stop offset="45%" stopColor="#2D2724" />
            <stop offset="100%" stopColor="#1B1816" />
          </linearGradient>
          <linearGradient id="bowLoopLeft" x1="88" y1="8" x2="205" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2E2825" />
            <stop offset="40%" stopColor="#3B332F" />
            <stop offset="85%" stopColor="#1E1A18" />
            <stop offset="100%" stopColor="#141110" />
          </linearGradient>
          <linearGradient id="bowLoopRight" x1="332" y1="8" x2="215" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2B2522" />
            <stop offset="42%" stopColor="#3A322E" />
            <stop offset="85%" stopColor="#1E1A18" />
            <stop offset="100%" stopColor="#141110" />
          </linearGradient>
          <linearGradient id="bowTailLeft" x1="195" y1="44" x2="115" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1B1715" />
            <stop offset="50%" stopColor="#2E2825" />
            <stop offset="100%" stopColor="#181513" />
          </linearGradient>
          <linearGradient id="bowTailRight" x1="225" y1="44" x2="305" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1B1715" />
            <stop offset="50%" stopColor="#2E2825" />
            <stop offset="100%" stopColor="#181513" />
          </linearGradient>
          <filter id="ribbonShadow" x="-10%" y="-10%" width="120%" height="135%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#1A1512" floodOpacity="0.18" />
          </filter>
        </defs>

        <g filter="url(#ribbonShadow)">
          {/* Horizontal draped satin bands across edge */}
          <path d="M-8 14 C70 23, 145 27, 200 31 L200 45 C140 41, 68 37, -8 29 Z" fill="url(#ribbonBandLeft)" />
          <path d="M428 14 C350 23, 275 27, 220 31 L220 45 C280 41, 352 37, 428 29 Z" fill="url(#ribbonBandRight)" />

          {/* Flowing ribbon tails */}
          <path
            d="M196 42 C175 68, 152 91, 134 114 L158 106 L169 116 C181 94, 196 69, 207 46 Z"
            fill="url(#bowTailLeft)"
          />
          <path
            d="M224 42 C245 68, 268 91, 286 114 L262 106 L251 116 C239 94, 224 69, 213 46 Z"
            fill="url(#bowTailRight)"
          />

          {/* Left & Right voluminous satin bow loops */}
          <path
            d="M198 32 C152 5, 96 6, 86 27 C79 44, 118 59, 196 44 Z"
            fill="url(#bowLoopLeft)"
          />
          <path
            d="M195 36 C154 20, 115 21, 106 31 C115 41, 154 44, 195 40 Z"
            fill="#14110F"
            opacity="0.45"
          />

          <path
            d="M222 32 C268 5, 324 6, 334 27 C341 44, 302 59, 224 44 Z"
            fill="url(#bowLoopRight)"
          />
          <path
            d="M225 36 C266 20, 305 21, 314 31 C305 41, 266 44, 225 40 Z"
            fill="#14110F"
            opacity="0.45"
          />

          {/* Satin sheen highlights on loops */}
          <path
            d="M108 20 C130 14, 160 19, 188 31"
            stroke="#594E48"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M312 20 C290 14, 260 19, 232 31"
            stroke="#594E48"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.55"
          />

          {/* Center knot */}
          <rect x="196" y="25" width="28" height="23" rx="7" fill="#1F1A18" />
          <path
            d="M201 29 C207 27, 213 27, 219 29"
            stroke="#524843"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M201 43 C207 45, 213 45, 219 43"
            stroke="#100E0C"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}

export function SweepingInkFlourish({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 360 46"
      className={`w-full h-auto block pointer-events-none select-none ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0 24 C65 24, 118 39, 152 24 C172 15, 165 4, 151 8 C139 11, 141 28, 166 32 C202 38, 255 12, 360 19"
        stroke="#2E2926"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function BotanicalFlowerSprig({
  className = '',
  flip = false,
  tint = '#5C544E',
}: {
  className?: string;
  flip?: boolean;
  tint?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 80"
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Main graceful stem */}
      <path
        d="M12 70 C32 56, 56 42, 92 20"
        stroke={tint}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M44 50 C52 36, 55 24, 62 14"
        stroke={tint}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M66 36 C78 39, 92 42, 105 38"
        stroke={tint}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Delicate leaves */}
      <path
        d="M32 58 C24 50, 26 40, 35 42 C41 44, 39 54, 32 58 Z"
        stroke={tint}
        strokeWidth="0.9"
        opacity="0.6"
      />
      <path
        d="M52 46 C59 54, 69 54, 68 45 C67 39, 57 41, 52 46 Z"
        stroke={tint}
        strokeWidth="0.9"
        opacity="0.6"
      />

      {/* Five-petal botanical blossom at tip */}
      <g transform="translate(94, 19)" stroke={tint} strokeWidth="0.9" opacity="0.78">
        <path d="M0 0 C-3 -7, 3 -10, 5 -4 C7 1, 2 3, 0 0 Z" />
        <path d="M0 0 C5 -5, 11 -1, 7 4 C3 8, -1 3, 0 0 Z" />
        <path d="M0 0 C6 2, 6 9, 0 8 C-5 7, -3 2, 0 0 Z" />
        <path d="M0 0 C-5 5, -10 1, -6 -4 C-3 -7, 1 -3, 0 0 Z" />
        <circle cx="0" cy="0" r="1.4" fill={tint} />
      </g>

      {/* Secondary bud */}
      <g transform="translate(63, 13)" stroke={tint} strokeWidth="0.85" opacity="0.7">
        <path d="M0 0 C-4 -5, 1 -9, 4 -4 C6 0, 2 2, 0 0 Z" />
        <path d="M0 0 C4 -3, 8 1, 4 5 C1 7, -2 2, 0 0 Z" />
        <circle cx="0" cy="0" r="1.1" fill={tint} />
      </g>

      {/* Tiny trailing baby's breath dots */}
      <circle cx="106" cy="38" r="2" stroke={tint} strokeWidth="0.85" opacity="0.65" />
      <circle cx="99" cy="44" r="1.6" stroke={tint} strokeWidth="0.85" opacity="0.55" />
    </svg>
  );
}

export function SmallRibbonMotif({
  className = '',
  color = '#1F1C1A',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 36"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M31 16 C20 5, 6 7, 6 16 C6 24, 21 25, 31 18 Z"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33 16 C44 5, 58 7, 58 16 C58 24, 43 25, 33 18 Z"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 19 C25 25, 20 30, 15 33"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M34 19 C39 25, 44 30, 49 33"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="32" cy="17" r="2.6" fill={color} />
    </svg>
  );
}
