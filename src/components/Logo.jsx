import { useId } from 'react';

/* <SB> code-tag monogram — Jupiter palette */
export default function Logo({ size = 34 }) {
  const raw = useId().replace(/[:]/g, '');
  const bg   = `${raw}-bg`;
  const br   = `${raw}-br`;
  const glow = `${raw}-glow`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#13111c" />
          <stop offset="1" stopColor="#050508" />
        </linearGradient>
        <linearGradient id={br} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4A85C" />
          <stop offset="1" stopColor="#E07030" />
        </linearGradient>
        <radialGradient id={glow} cx="0.5" cy="0.52" r="0.5">
          <stop offset="0" stopColor="#E07030" stopOpacity="0.38" />
          <stop offset="1" stopColor="#E07030" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="64" height="64" rx="15" fill={`url(#${bg})`} />
      <rect x="0.9" y="0.9" width="62.2" height="62.2" rx="14.1" fill="none" stroke="#E07030" strokeOpacity="0.38" strokeWidth="1.6" />

      <circle cx="32" cy="33" r="19" fill={`url(#${glow})`} />

      <text
        x="32"
        y="40.5"
        textAnchor="middle"
        fontFamily="'Fira Code', ui-monospace, 'Courier New', monospace"
        fontWeight="700"
        fontSize="21"
        letterSpacing="-0.5"
      >
        <tspan fill={`url(#${br})`}>&lt;</tspan>
        <tspan fill="#F4E3BE">SB</tspan>
        <tspan fill={`url(#${br})`}>&gt;</tspan>
      </text>
    </svg>
  );
}
