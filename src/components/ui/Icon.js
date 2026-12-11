// Inline SVG icons (no icon library needed). Stroke icons inherit currentColor.
const paths = {
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.5-4.5" /></>,
  video: <><rect x="3" y="4" width="18" height="14" rx="3" /><path d="m10 8.5 4.5 2.5-4.5 2.5z" /><path d="M8 21h8" /></>,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M7 13h6M7 16h4" /></>,
  list: <><path d="M4 6h16M4 12h10M4 18h6" /><path d="m15 17 2 2 4-4.5" /></>,
  doctor: <><circle cx="12" cy="8" r="4" /><path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" /></>,
  alert: <><circle cx="12" cy="12" r="9.5" /><path d="M12 7v6" /><circle cx="12" cy="16.5" r="0.6" fill="currentColor" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  phone: <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5V18a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></>,
  pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>,
  arrowRight: <path d="M4 12h15m-5.5-5.5L19 12l-5.5 5.5" />,
  asterisk: <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  logout: <><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" /><path d="m10 16-4-4 4-4M6 12h10" /></>,
  download: <><path d="M12 4v11m0 0 4-4m-4 4-4-4" /><path d="M5 19h14" /></>,
  panelClose: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16" /><path d="m16.5 9.5-2.5 2.5 2.5 2.5" /></>,
  panelOpen: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16" /><path d="m14 9.5 2.5 2.5-2.5 2.5" /></>,
  pen: <><path d="M4 20h4.5L19 9.5a2.1 2.1 0 0 0-3-3L5.5 17 4 20z" /><path d="m14.5 8 3 3" /></>,
  arrowUp: <path d="M12 19V5m0 0-5.5 5.5M12 5l5.5 5.5" />,
  arrowDown: <path d="M12 5v14m0 0-5.5-5.5M12 19l5.5-5.5" />,
  trash: <><path d="M4 7h16M9.5 7V4.5h5V7" /><path d="m6.5 7 .8 12.5h9.4L17.5 7" /></>,
};

export default function Icon({ name, size = 24, strokeWidth = 1.8, className = "", ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
