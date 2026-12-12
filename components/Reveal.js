// app/components/Reveal.js
'use client';

import { useEffect, useRef } from 'react';

export default function Reveal({ children, direction = 'up', delay = 0, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' } // Se activa un poco antes de llegar al fondo
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const dirClass = 
    direction === 'left' ? 'reveal-left' : 
    direction === 'right' ? 'reveal-right' : 
    'reveal-up';

  return (
    <div 
      ref={ref} 
      className={`reveal ${dirClass} ${className}`} 
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}