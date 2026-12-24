import {useEffect, useSyncExternalStore} from 'react';

const STORAGE_KEY = 'roctus-manual-christmas';

let enabled = false;
let hydrated = false;
const listeners = new Set();

function emit() {
  listeners.forEach((listener) => listener());
}

function apply(on) {
  if (typeof document === 'undefined') return;
  if (on) document.documentElement.dataset.christmas = 'true';
  else delete document.documentElement.dataset.christmas;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getChristmasMode() {
  return enabled;
}

export function hydrateChristmasMode() {
  if (hydrated || typeof window === 'undefined') return;
  hydrated = true;
  try {
    enabled = window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    enabled = false;
  }
  apply(enabled);
  emit();
}

export function setChristmasMode(on) {
  enabled = on;
  hydrated = true;
  apply(on);
  try {
    window.localStorage.setItem(STORAGE_KEY, on ? 'true' : 'false');
  } catch {
  }
  emit();
}

export function toggleChristmasMode() {
  setChristmasMode(!enabled);
  return enabled;
}

export function useChristmasMode() {
  const on = useSyncExternalStore(subscribe, getChristmasMode, () => false);
  useEffect(() => {
    hydrateChristmasMode();
  }, []);
  return on;
}
