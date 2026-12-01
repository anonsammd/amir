'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function subscribeSpotlightDisable(callback: () => void) {
  const touchQuery = window.matchMedia('(pointer: coarse)');
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  touchQuery.addEventListener('change', callback);
  motionQuery.addEventListener('change', callback);
  return () => {
    touchQuery.removeEventListener('change', callback);
    motionQuery.removeEventListener('change', callback);
  };
}

function getSpotlightDisableSnapshot(): boolean {
  if (typeof window === 'undefined') return true;
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function CursorSpotlight() {
  const isDisabled = useSyncExternalStore(
    subscribeSpotlightDisable,
    getSpotlightDisableSnapshot,
    () => true
  );
  const cursorX = useMotionValue(-500);
  const cursorY = useMotionValue(-500);

  const springConfig = { damping: 30, stiffness: 200, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (isDisabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isDisabled, cursorX, cursorY]);

  if (isDisabled) return null;

  return (
    <motion.div
      className="fixed pointer-events-none z-30 rounded-full blur-[110px] w-[480px] h-[480px] bg-[#FF3030]/[0.06] dark:bg-[#FF3030]/10 -translate-x-1/2 -translate-y-1/2"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
      }}
    />
  );
}
