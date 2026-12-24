import React from 'react';
import {toggleChristmasMode, useChristmasMode} from '@site/src/christmas/state';

function SnowflakeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      {[0, 60, 120].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 12 12)`}>
          <line x1="12" y1="2" x2="12" y2="22" />
          <path d="M9.4 4.6 12 7.2l2.6-2.6M9.4 19.4 12 16.8l2.6 2.6" />
        </g>
      ))}
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ChristmasNavbarItem() {
  const on = useChristmasMode();
  const label = on ? 'Turn off Christmas mode' : 'Turn on Christmas mode';
  return (
    <button
      type="button"
      className={`christmas-toggle${on ? ' is-on' : ''}`}
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={() => toggleChristmasMode()}>
      <SnowflakeIcon />
      <span className="christmas-toggle-label">Christmas</span>
    </button>
  );
}
