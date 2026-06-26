import { useEffect, useRef } from 'react';

/**
 * A React hook that observes child elements with the 'reveal-on-scroll' class
 * and triggers their entry animations when they enter the viewport.
 * @returns {import('react').RefObject<HTMLElement>} The ref to attach to the parent container.
 */
export function useScrollReveal() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // Once revealed, we can unobserve if we want them to animate only once
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before it reaches the view
      }
    );

    const elements = container.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return containerRef;
}
