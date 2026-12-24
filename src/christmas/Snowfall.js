import React, {useEffect, useRef} from 'react';

const FLAKE_COLOR = '238, 245, 240';

export default function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes = [];
    let frame = 0;
    let last = 0;
    let time = 0;

    const random = (min, max) => min + Math.random() * (max - min);

    function makeFlake(randomY) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12,
        radius: random(1.2, 3.1),
        speed: random(0.35, 1.1),
        drift: random(-0.18, 0.18),
        wobble: random(0.3, 0.9),
        phase: Math.random() * Math.PI * 2,
        alpha: random(0.25, 0.6),
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(95, Math.max(32, Math.round(width / 20)));
      flakes = Array.from({length: count}, () => makeFlake(true));
    }

    function draw(now) {
      const delta = last ? Math.min(40, now - last) / 16.67 : 1;
      last = now;
      time += delta;
      context.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.speed * delta;
        flake.x +=
          (flake.drift + Math.sin(flake.phase + time * 0.015 * flake.wobble) * 0.45) * delta;
        if (flake.y > height + 12) {
          Object.assign(flake, makeFlake(false), {x: Math.random() * width});
        }
        if (flake.x < -12) flake.x = width + 12;
        if (flake.x > width + 12) flake.x = -12;

        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${FLAKE_COLOR}, ${flake.alpha})`;
        context.fill();
      }

      frame = window.requestAnimationFrame(draw);
    }

    resize();
    frame = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="christmas-snow" aria-hidden="true" />;
}
