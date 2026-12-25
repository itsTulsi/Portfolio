import React, { useEffect, useRef, useState } from 'react';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  disabled?: boolean;
  magnetStrength?: number;
  maxMove?: number;
  className?: string;
}

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 48,
  disabled = false,
  magnetStrength = 6,
  maxMove = 6,
  className = '',
}) => {
  const [isActive, setIsActive] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const magnetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (disabled || reducedMq.matches) {
      setPosition({ x: 0, y: 0 });
      setIsActive(false);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!magnetRef.current || reducedMq.matches) return;

      const { left, top, width, height } = magnetRef.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;

      const distX = Math.abs(centerX - e.clientX);
      const distY = Math.abs(centerY - e.clientY);

      if (distX < width / 2 + padding && distY < height / 2 + padding) {
        setIsActive(true);
        const offsetX = clamp((e.clientX - centerX) / magnetStrength, maxMove);
        const offsetY = clamp((e.clientY - centerY) / magnetStrength, maxMove);
        setPosition({ x: offsetX, y: offsetY });
      } else {
        setIsActive(false);
        setPosition({ x: 0, y: 0 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [padding, disabled, magnetStrength, maxMove]);

  return (
    <div ref={magnetRef} className={`inline-block ${className}`}>
      <div
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          transition: isActive ? 'transform 160ms ease-out' : 'transform 160ms ease-out',
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
};
