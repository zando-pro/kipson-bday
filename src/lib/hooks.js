import { useEffect } from 'react';

let lockCount = 0;

/** Stops the page behind a modal/drawer from scrolling while it is open. */
export function useLockBodyScroll() {
  useEffect(() => {
    lockCount += 1;
    document.body.style.overflow = 'hidden';
    return () => {
      lockCount -= 1;
      if (lockCount === 0) document.body.style.overflow = '';
    };
  }, []);
}

/** Calls `onEscape` when the Escape key is pressed. */
export function useEscape(onEscape) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onEscape();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onEscape]);
}

/** Smoothly scrolls to a section by id (e.g. 'shop'). */
export function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
