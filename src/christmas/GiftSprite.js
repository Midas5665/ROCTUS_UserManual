import React from 'react';

const INK = '#090f0b';

const BOX_COLOURS = {
  cranberry: '#d93838',
  pine: '#3fb96b',
  frost: '#56cbe0',
};

export default function GiftSprite({variant = 'cranberry'}) {
  const box = BOX_COLOURS[variant] ?? BOX_COLOURS.cranberry;
  return (
    <svg width="22" height="34" viewBox="0 0 22 34" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="1" y="8" width="20" height="2" fill={INK} />
      <rect x="3" y="6" width="16" height="2" fill="#f6f8f5" />
      <rect x="6" y="4" width="10" height="2" fill="#f6f8f5" />
      <rect x="8" y="2" width="6" height="2" fill="#f6f8f5" />
      <rect x="10" y="1" width="2" height="1" fill="#f6f8f5" />
      <rect x="5" y="10" width="1" height="7" fill="#b2c4b9" />
      <rect x="10" y="10" width="1" height="7" fill="#b2c4b9" />
      <rect x="16" y="10" width="1" height="7" fill="#b2c4b9" />
      <rect x="5" y="18" width="12" height="12" fill={INK} />
      <rect x="6" y="19" width="10" height="10" fill={box} />
      <rect x="10" y="19" width="2" height="10" fill="#ecc054" />
      <rect x="6" y="22" width="10" height="2" fill="#ecc054" />
      <rect x="7" y="20" width="2" height="2" fill="#ffffff" opacity="0.55" />
    </svg>
  );
}
