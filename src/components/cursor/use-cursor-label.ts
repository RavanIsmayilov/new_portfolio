import { useEffect, useState } from 'react';

const attribute = 'data-cursor-label';
const edgeWidth = 240;

function findLabelled(target: EventTarget | null) {
  return target instanceof Element ? target.closest(`[${attribute}]`) : null;
}

export function useCursorLabel() {
  const [label, setLabel] = useState<string | null>(null);

  const [isNearEdge, setIsNearEdge] = useState(false);

  useEffect(() => {
    let element: Element | null = null;
    const controller = new AbortController();
    const update = () =>
      setLabel(element?.isConnected ? element.getAttribute(attribute) : null);
    const observer = new MutationObserver(update);

    function track(event: PointerEvent) {
      element = findLabelled(event.target);
      setIsNearEdge(event.clientX > window.innerWidth - edgeWidth);
      update();
    }

    window.addEventListener('pointermove', track, { signal: controller.signal });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributeFilter: [attribute],
    });

    return () => {
      controller.abort();
      observer.disconnect();
    };
  }, []);

  return { label, isNearEdge };
}
