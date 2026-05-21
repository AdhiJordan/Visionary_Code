// Icons.jsx

export const IconBeaker = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M9 3h6M9 3v8l-4 9h14l-4-9V3M9 3H6M15 3h3" />
  </svg>
);

export const IconInput = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <rect x="3" y="5" width="18" height="14" rx="2" opacity="0.3" />
    <path d="M7 9h10M7 12h7" />
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

export const IconSparkle = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.09 6.26L20 10l-5.91 1.74L12 18l-2.09-6.26L4 10l5.91-1.74z" />
  </svg>
);

export const IconSearch = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

export const IconChart = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M3 3v18h18" />
    <path d="m7 16 4-4 4 4 4-6" />
  </svg>
);

export const IconDiscord = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#5f6368">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
  </svg>
);

// Book + Waves Illustration
export const TrendsIllustration = () => (
  <svg
    viewBox="0 0 200 160"
    width="200"
    height="160"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Book pages */}
    <ellipse cx="100" cy="120" rx="75" ry="18" fill="#c8b560" opacity="0.5" />
    <path
      d="M30 110 Q60 90 100 95 Q140 90 170 110 L170 125 Q140 105 100 110 Q60 105 30 125Z"
      fill="#e8d080"
    />
    <path d="M30 110 Q60 90 100 95 L100 110 Q60 105 30 125Z" fill="#f0e090" />
    <path
      d="M100 95 Q140 90 170 110 L170 125 Q140 105 100 110Z"
      fill="#e0d075"
    />
    {/* Layered waves on book */}
    <path
      d="M45 100 Q65 80 100 85 Q135 80 155 100"
      stroke="#5ba8a0"
      strokeWidth="14"
      fill="none"
      strokeLinecap="round"
      opacity="0.9"
    />
    <path
      d="M50 105 Q70 88 100 92 Q130 88 150 105"
      stroke="#7dc4bc"
      strokeWidth="10"
      fill="none"
      strokeLinecap="round"
      opacity="0.85"
    />
    <path
      d="M55 108 Q75 93 100 97 Q125 93 145 108"
      stroke="#f0c070"
      strokeWidth="7"
      fill="none"
      strokeLinecap="round"
      opacity="0.9"
    />
    <path
      d="M58 110 Q78 97 100 100 Q122 97 142 110"
      stroke="#e8a050"
      strokeWidth="5"
      fill="none"
      strokeLinecap="round"
      opacity="0.85"
    />
    {/* Small pebble shapes */}
    <ellipse cx="75" cy="90" rx="6" ry="4" fill="#a0b8a0" opacity="0.7" />
    <ellipse cx="130" cy="88" rx="5" ry="3.5" fill="#90a890" opacity="0.6" />
    <ellipse cx="100" cy="82" rx="4" ry="3" fill="#b0c8b0" opacity="0.5" />
    {/* Arrow/mast */}
    <line
      x1="100"
      y1="62"
      x2="100"
      y2="88"
      stroke="#8b7355"
      strokeWidth="2.5"
    />
    <polygon points="96,62 104,62 100,54" fill="#8b7355" />
  </svg>
);
