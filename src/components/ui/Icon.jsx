const PATHS = {
  pin:        <><path d="M12 21s-7-7.5-7-12a7 7 0 1 1 14 0c0 4.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></>,
  home:       <path d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2v-9z"/>,
  arrow:      <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  check:      <path d="M5 12.5l4.5 4.5L19 7"/>,
  bell:       <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8z"/><path d="M10 21a2 2 0 0 0 4 0"/></>,
  user:       <><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7"/></>,
  users:      <><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/><circle cx="17" cy="7" r="3"/><path d="M22 18c0-3-2-4.5-5-4.5"/></>,
  eye:        <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>,
  ear:        <><path d="M6 12a6 6 0 1 1 12 0c0 3-2 4-3 5s-1 3-3 3-3-2-3-3"/><path d="M9 11a3 3 0 0 1 6 0"/></>,
  wheelchair: <><circle cx="9" cy="4" r="1.5"/><path d="M9 6v6h6l3 6"/><circle cx="11" cy="17" r="5"/><path d="M16 17h2"/></>,
  mic:        <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></>,
  chat:       <path d="M21 12a8 8 0 0 1-12 7l-5 1 1-4A8 8 0 1 1 21 12z"/>,
  phone:      <path d="M22 16.92V21a1 1 0 0 1-1.1 1A19 19 0 0 1 2 4.1 1 1 0 0 1 3 3h4.09a1 1 0 0 1 1 .75l1 4a1 1 0 0 1-.27 1L7.21 10.21a16 16 0 0 0 6.58 6.58L15.25 15a1 1 0 0 1 1-.27l4 1a1 1 0 0 1 .75 1z"/>,
  shield:     <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z"/>,
  sos:        <><circle cx="12" cy="12" r="9"/><path d="M9 10s.5-1 2-1 2 .5 2 1.5-3 1-3 2.5.5 1.5 2 1.5 2-1 2-1"/></>,
  car:        <><path d="M5 16h14"/><path d="M5 16l1.5-5a2 2 0 0 1 2-1.5h7a2 2 0 0 1 2 1.5L19 16"/><path d="M5 16v3"/><path d="M19 16v3"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/></>,
  clock:      <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  wallet:     <><path d="M3 7a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M16 13h2"/></>,
  map:        <><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14"/><path d="M15 6v14"/></>,
  flag:       <><path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/></>,
  globe:      <><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/></>,
  building:   <><rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 8h.01M12 8h.01M15 8h.01M9 12h.01M12 12h.01M15 12h.01M10 21v-4h4v4"/></>,
  document:   <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h4"/></>,
  waves:      <><path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></>,
  vibrate:    <><rect x="9" y="4" width="6" height="16" rx="1.5"/><path d="M5 8v8M3 10v4M19 8v8M21 10v4"/></>,
  mail:       <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  menu:       <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>,
  close:      <><path d="M6 6l12 12"/><path d="M18 6 6 18"/></>,
};

export default function Icon({ name, size = 24, stroke = 2, color = 'currentColor', className = '', style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {PATHS[name] || null}
    </svg>
  );
}
