import { type MouseEvent, type PointerEvent, useEffect, useRef } from 'react';

const hoverDelay = 70;

export function useTileSelection(onSelect: () => void) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function onPointerEnter({ pointerType }: PointerEvent) {
    if (pointerType === 'mouse') {
      timer.current = setTimeout(onSelect, hoverDelay);
    }
  }

  function onPointerLeave() {
    clearTimeout(timer.current);
  }

  function onClick(event: MouseEvent) {
    if (window.matchMedia('(hover: none)').matches) {
      event.preventDefault();
      onSelect();
    }
  }

  return { onPointerEnter, onPointerLeave, onClick, onFocus: onSelect };
}
