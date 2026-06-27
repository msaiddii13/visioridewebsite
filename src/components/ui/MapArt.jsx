import { useId } from 'react';

export default function MapArt({ height = 320, route = true, driver = true, radius = 0, style = {} }) {
  const gid = useId().replace(/[:]/g, '');
  const bg = '#ECF0E8', land = '#E0E8DC', water = '#CAD8E4', road = '#F8F6F2', roadMinor = '#E8E4DC';

  return (
    <div style={{ position: 'relative', width: '100%', height, background: bg, overflow: 'hidden', borderRadius: radius, ...style }}>
      <svg width="100%" height="100%" viewBox="0 0 390 400" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
        <rect width="390" height="400" fill={bg} />
        <path d="M0 280 Q120 240 220 270 T390 250 V400 H0 Z" fill={water} opacity="0.7" />
        <path d="M40 60 L160 50 L170 130 L60 145 Z" fill={land} />
        <path d="M200 40 L340 50 L335 160 L210 155 Z" fill={land} />
        <path d="M50 180 L180 175 L190 260 L60 268 Z" fill={land} />
        <path d="M210 180 L350 178 L348 270 L220 265 Z" fill={land} />
        <path d="M-10 100 Q100 120 200 100 T410 110" stroke={road} strokeWidth="14" fill="none" />
        <path d="M180 -10 Q200 100 195 200 T210 410" stroke={road} strokeWidth="12" fill="none" />
        <path d="M-10 230 Q120 240 220 235 T410 240" stroke={road} strokeWidth="10" fill="none" />
        <path d="M80 -10 V200" stroke={roadMinor} strokeWidth="4" />
        <path d="M280 30 V250" stroke={roadMinor} strokeWidth="4" />
        <path d="M0 160 H390" stroke={roadMinor} strokeWidth="4" />
        <path d="M0 320 H390" stroke={roadMinor} strokeWidth="4" />
        {route && (
          <g>
            <defs>
              <linearGradient id={'rg' + gid} x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#1A4A8C" />
                <stop offset="1" stopColor="#3AB97D" />
              </linearGradient>
            </defs>
            <path d="M70 320 Q120 280 160 230 T240 130 Q280 100 320 80" stroke={'url(#rg' + gid + ')'} strokeWidth="6" fill="none" strokeLinecap="round" />
            <circle cx="70" cy="320" r="9" fill="#fff" stroke="#1A4A8C" strokeWidth="3" />
            <circle cx="320" cy="80" r="14" fill="#3AB97D" opacity="0.25" />
            <circle cx="320" cy="80" r="6" fill="#3AB97D" />
          </g>
        )}
        {driver && (
          <g transform="translate(182,198)">
            <circle r="22" fill="#1A4A8C" opacity="0.15" />
            <circle r="14" fill="#1A4A8C" opacity="0.3" />
            <circle r="9" fill="#1A4A8C" />
            <circle r="9" fill="none" stroke="#fff" strokeWidth="2.5" />
          </g>
        )}
      </svg>
    </div>
  );
}
