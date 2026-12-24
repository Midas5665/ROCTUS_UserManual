import React, {useEffect, useRef, useState} from 'react';
import GiftSprite from './GiftSprite';
import SleighSprite from './SleighSprite';

const PASS_DURATION_MS = 6500;
const FIRST_PASS_DELAY_MS = 2200;
const PASS_INTERVAL_MS = 42000;
const PRESENT_FALL_MS = 1900;

const DROPS = [
  {delay: 1050, x: 12, y: 13, variant: 'cranberry'},
  {delay: 1900, x: 28, y: 11, variant: 'pine'},
  {delay: 2750, x: 44, y: 15, variant: 'frost'},
  {delay: 3600, x: 60, y: 12, variant: 'cranberry'},
  {delay: 4450, x: 76, y: 14, variant: 'pine'},
];

export default function SleighFlight() {
  const [flight, setFlight] = useState(null);
  const [step, setStep] = useState(0);
  const [presents, setPresents] = useState([]);
  const nextPresentId = useRef(0);

  useEffect(() => {
    let pass = 0;
    const begin = () => {
      pass += 1;
      setFlight({id: pass, direction: pass % 2 === 1 ? 1 : -1});
    };
    const first = window.setTimeout(begin, FIRST_PASS_DELAY_MS);
    const repeat = window.setInterval(begin, PASS_INTERVAL_MS);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(repeat);
    };
  }, []);

  useEffect(() => {
    if (!flight) return undefined;
    setStep(0);
    setPresents([]);
    const timers = [];
    const gallop = window.setInterval(() => setStep((current) => (current === 0 ? 1 : 0)), 160);

    for (const [index, drop] of DROPS.entries()) {
      timers.push(
        window.setTimeout(() => {
          const id = ++nextPresentId.current;
          const x = flight.direction === 1 ? drop.x : 100 - drop.x;
          const sway = (index + flight.id) % 2 === 0 ? 1 : -1;
          setPresents((current) => [...current, {id, x, y: drop.y, variant: drop.variant, sway}]);
          timers.push(
            window.setTimeout(
              () => setPresents((current) => current.filter((item) => item.id !== id)),
              PRESENT_FALL_MS
            )
          );
        }, drop.delay)
      );
    }

    const done = window.setTimeout(() => {
      setFlight(null);
      setPresents([]);
    }, PASS_DURATION_MS);
    timers.push(done);

    return () => {
      window.clearInterval(gallop);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [flight]);

  if (!flight) return null;

  return (
    <>
      <div
        key={flight.id}
        className={`christmas-sleigh-track${flight.direction === -1 ? ' reverse' : ''}`}
        aria-hidden="true">
        <div className="christmas-sleigh-wave">
          <div className="christmas-sleigh-body">
            <SleighSprite step={step} />
            <span className="christmas-sparkle s1" />
            <span className="christmas-sparkle s2" />
            <span className="christmas-sparkle s3" />
          </div>
        </div>
      </div>

      {presents.map((present) => (
        <div
          key={present.id}
          className={`christmas-gift${present.sway === -1 ? ' sway-left' : ''}`}
          style={{left: `${present.x}vw`, top: `${present.y}vh`}}
          aria-hidden="true">
          <GiftSprite variant={present.variant} />
        </div>
      ))}
    </>
  );
}
