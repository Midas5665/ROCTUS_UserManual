import React, {useEffect, useState} from 'react';
import {createPortal} from 'react-dom';

const GIF_DURATION_MS = 680;

const overlayStyle = {
  position: 'fixed',
  inset: 0,
  zIndex: 1000,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 0,
  overflow: 'hidden',
  background: '#000',
};

const imageStyle = {
  display: 'block',
  width: '100vw',
  height: '100vh',
  maxWidth: 'none',
  maxHeight: 'none',
  objectFit: 'cover',
  objectPosition: 'center',
  background: '#000',
};

export default function FoxyOverlay() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onClick = (event) => {
      if (!event.target.closest?.('.foxy-trigger')) return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setLoaded(false);
      return undefined;
    }
    if (!loaded) return undefined;

    const timer = window.setTimeout(() => {
      setOpen(false);
      const brand = document.querySelector('.navbar__brand');
      const target = new window.URL(
        'getting-started',
        brand ? brand.href : '/ROCTUS_UserManual/'
      );
      if (window.location.pathname !== target.pathname) {
        window.location.href = target.href;
      }
    }, GIF_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [open, loaded]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="foxy-overlay"
      style={overlayStyle}
      role="dialog"
      aria-modal="true"
      aria-label="Feeling Foxy">
      <img
        src="/ROCTUS_UserManual/img/feelingFoxy.gif"
        alt="Feeling Foxy"
        width="498"
        height="373"
        draggable="false"
        style={imageStyle}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </div>,
    document.body
  );
}
