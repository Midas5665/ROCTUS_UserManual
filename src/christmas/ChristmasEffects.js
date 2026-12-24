import React, {Suspense, lazy, useEffect, useState} from 'react';
import {toggleChristmasMode, useChristmasMode} from './state';

const Snowfall = lazy(() => import('./Snowfall'));
const SleighFlight = lazy(() => import('./SleighFlight'));

const TAP_WINDOW_MS = 2000;
const TAPS_REQUIRED = 5;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!query) return undefined;
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}

export default function ChristmasEffects() {
  const active = useChristmasMode();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let taps = [];
    const onClick = (event) => {
      if (!event.target.closest?.('.navbar__logo')) return;
      const now = Date.now();
      taps = [...taps.filter((time) => now - time <= TAP_WINDOW_MS), now];
      if (taps.length > 1) {
        event.preventDefault();
        event.stopPropagation();
      }
      if (taps.length >= TAPS_REQUIRED) {
        taps = [];
        toggleChristmasMode();
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  if (!active || reducedMotion) return null;

  return (
    <div className="christmas-overlay" aria-hidden="true">
      <Suspense fallback={null}>
        <Snowfall />
        <SleighFlight />
      </Suspense>
    </div>
  );
}
