import { useMotionValue } from 'motion/react';
import { useEffect, useState } from 'react';

function isTextField(target: EventTarget | null) {
  return target instanceof Element && target.closest('input, textarea') !== null;
}

export function useCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const controller = new AbortController();
    const options = { signal: controller.signal };

    function move(event: PointerEvent) {
      const isMouse = event.pointerType === 'mouse';

      root.toggleAttribute('data-square-cursor', isMouse);
      x.set(event.clientX);
      y.set(event.clientY);
      setIsVisible(isMouse && !isTextField(event.target));
    }

    window.addEventListener('pointermove', move, options);
    window.addEventListener('pointerdown', () => setIsPressed(true), options);
    window.addEventListener('pointerup', () => setIsPressed(false), options);
    window.addEventListener('pointercancel', () => setIsPressed(false), options);
    root.addEventListener('pointerleave', () => setIsVisible(false), options);

    return () => {
      controller.abort();
      root.removeAttribute('data-square-cursor');
    };
  }, [x, y]);

  return { x, y, isVisible, isPressed };
}
