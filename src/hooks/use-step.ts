import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function useStep(count: number, interval: number) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStep(count - 1);
      return;
    }

    if (!isInView) {
      return;
    }

    const timer = setInterval(() => setStep((value) => (value + 1) % count), interval);
    return () => clearInterval(timer);
  }, [count, interval, isInView, prefersReducedMotion]);

  return { ref, step };
}
