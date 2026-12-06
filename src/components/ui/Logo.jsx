import { useId } from 'react';

/** Text logo "Jen Craftz" in Great Vibes with a gradient heart + sparkle. */
export default function Logo({ className = '', light = false }) {
  const gid = `jc-logo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const fill = light ? '#ffffff' : `url(#${gid})`;

  return (
    <svg viewBox="0 0 240 72" className={className} role="img" aria-label="Jen Craftz">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF6FB5" />
          <stop offset="1" stopColor="#8E44AD" />
        </linearGradient>
      </defs>
      <text
        x="6"
        y="52"
        fontFamily="'Great Vibes', cursive"
        fontSize="48"
        fill={fill}
        textLength="190"
        lengthAdjust="spacingAndGlyphs"
      >
        Jen Craftz
      </text>
      <path
        d="M214 30s-11-6.6-11-14.6a6 6 0 0 1 11-3.5 6 6 0 0 1 11 3.5c0 8-11 14.6-11 14.6z"
        fill={fill}
      />
      <path
        d="M228 34l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z"
        fill={light ? '#ffffff' : '#FF6FB5'}
      />
    </svg>
  );
}
