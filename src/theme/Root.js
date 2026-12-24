import React from 'react';
import ChristmasEffects from '@site/src/christmas/ChristmasEffects';
import FoxyOverlay from '@site/src/foxy/FoxyOverlay';

export default function Root({children}) {
  return (
    <>
      {children}
      <ChristmasEffects />
      <FoxyOverlay />
    </>
  );
}
