import { useEffect, useState } from 'react';

export function useActiveSection<Id extends string>(ids: Id[]) {
  const [activeId, setActiveId] = useState<Id | undefined>(ids[0]);
  const key = ids.join(',');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);

        if (visible) {
          setActiveId(visible.target.id as Id);
        }
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );

    for (const id of key.split(',')) {
      const element = document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, [key]);

  return activeId;
}
