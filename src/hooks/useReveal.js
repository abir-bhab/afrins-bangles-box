import { useEffect, useRef } from 'react';

export default function useReveal(threshold = 0.05) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Reveal the observed element itself
          entry.target.classList.add('reveal--visible');

          // Also reveal all child elements that have the 'reveal' class
          const children = entry.target.querySelectorAll('.reveal');
          children.forEach(child => child.classList.add('reveal--visible'));

          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: '50px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
