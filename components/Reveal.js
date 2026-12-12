// components/Reveal.js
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
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const dirClass = 
    direction === 'left' ? 'reveal-left' : 
    direction === 'right' ? 'reveal-right' : 
    direction === 'down' ? 'reveal-down' :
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