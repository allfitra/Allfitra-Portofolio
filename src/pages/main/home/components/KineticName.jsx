import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const REST = 74;
const STRETCH = 76;
const RADIUS = 0.16; // lebar pengaruh kursor, relatif terhadap lebar layar

/** Huruf melebar di dekat kursor. Tanpa kursor (layar sentuh), gelombang berjalan pelan. */
export const KineticName = ({ children, className = '', phase = 0 }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const letters = [...ref.current.children];
    const widths = letters.map(() => REST);
    let pointer = null;
    let frame = 0;
    let visible = true;

    const onMove = (event) => {
      if (event.pointerType === 'mouse') pointer = event.clientX / window.innerWidth;
    };
    const onLeave = () => {
      pointer = null;
    };

    const tick = (time) => {
      frame = visible ? requestAnimationFrame(tick) : 0;
      const focus = pointer ?? 0.5 + Math.sin(time / 1800 + phase) * 0.42;
      // Posisi istirahat dipakai, bukan posisi asli, supaya huruf tidak saling mengejar.
      letters.forEach((letter, index) => {
        const distance = (index + 0.5) / letters.length - focus;
        const target = REST + STRETCH * Math.exp(-(distance * distance) / (2 * RADIUS * RADIUS));
        widths[index] += (target - widths[index]) * 0.09;
        letter.style.fontStretch = `${widths[index].toFixed(1)}%`;
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [phase, reduceMotion]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`flex select-none justify-center whitespace-nowrap ${className}`}
      style={{ fontStretch: `${REST + 30}%` }}
    >
      {[...children].map((letter, index) => (
        <span key={`${letter}${index}`}>{letter}</span>
      ))}
    </span>
  );
};
