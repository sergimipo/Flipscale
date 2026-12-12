'use client';

import { useEffect, useRef, useState, Children } from 'react';

export default function HorizontalScroll({ children, className = '' }) {
  const containerRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const currentSlideRef = useRef(0);
  const isAnimating = useRef(false);
  const scrollAccumulator = useRef(0);

  const slideCount = Children.count(children);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (isAnimating.current) return;

      const scrollY = window.scrollY;
      const containerTop = container.offsetTop;
      const containerHeight = container.offsetHeight;
      const viewportHeight = window.innerHeight;

      const scrollableHeight = containerHeight - viewportHeight;
      let progress = (scrollY - containerTop) / scrollableHeight;
      progress = Math.max(0, Math.min(1, progress));

      const rawIndex = progress * (slideCount - 1);
      
      // Zona muerta más grande: requiere 25% de scroll para cambiar
      const buffer = 0.25;
      const midpoint = Math.floor(rawIndex) + 0.5;
      
      let targetSlide = Math.round(rawIndex);
      
      // Si está cerca del punto medio, no cambia
      if (Math.abs(rawIndex - midpoint) < buffer) {
        targetSlide = currentSlideRef.current;
      }

      if (targetSlide !== currentSlideRef.current) {
        isAnimating.current = true;
        currentSlideRef.current = targetSlide;
        setCurrentSlide(targetSlide);

        setTimeout(() => {
          isAnimating.current = false;
        }, 700);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [slideCount]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{ height: `${slideCount * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div
          className="flex h-full"
          style={{
            width: `${slideCount * 100}%`,
            transform: `translateX(-${currentSlide * (100 / slideCount)}%)`,
            transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}